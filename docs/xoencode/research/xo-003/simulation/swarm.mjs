function run() {
  const A=(v,m)=>{if(!v)throw Error(m)};
  const hold=new Set(["running","waiting","cancelling","reconciling"]);
  const terminal=new Set(["completed","failed","cancelled","rejected"]);
  const traces=[];
  class Swarm {
    constructor({mode="automatic",localOnly=true,limit=30,queueCap=4}={}) {
      Object.assign(this,{mode,localOnly,limit,queueCap,spent:0,reserved:0,primary:"running",tasks:new Map(),agents:new Map(),events:[],seen:new Set(),peak:0,cloudOptIn:false,providers:{
        local:{local:true,up:true,tools:true,reasoning:false,capacity:3},
        basic:{local:true,up:true,tools:false,reasoning:false,capacity:3},
        cloud:{local:false,up:true,tools:true,reasoning:true,capacity:3},
        down:{local:true,up:false,tools:true,capacity:1}
      }});
    }
    emit(type,data={}) {
      this.events.push({seq:this.events.length+1,type,...data});
      const n=[...this.tasks.values()].filter(t=>hold.has(t.state)).length;
      this.peak=Math.max(this.peak,n);
      A(n<=3,"cap");A(this.reserved>=0&&this.spent+this.reserved<=this.limit,"budget");
      A([...this.tasks.values()].filter(t=>t.state==="queued").length<=this.queueCap,"queue cap");
    }
    change(t,state,why="") {t.state=state;this.emit("state",{id:t.id,state,why,agent:t.agent??null});}
    progress(id="primary"){if(id==="primary")A(this.primary==="running","parent stopped");else A(this.tasks.get(id)?.state==="running","worker stopped");this.emit("progress",{id});}
    spawn({id,provider="local",role="investigate",value=true,requested=false,depth=1,write=[],needsTools=false,reasoning=false,context="evidence",estimate=2,reuse=null}) {
      if(this.tasks.has(id))return this.tasks.get(id);
      if(this.primary!=="running"||depth!==1||this.mode==="off"||(this.mode==="on request"&&!requested)||(!requested&&!value)){
        this.emit("proposal_skipped",{id});return null;
      }
      const p=this.providers[provider];
      const t={id,provider,role,write:[...write],estimate,context,agent:null,state:"proposed",result:null};
      this.tasks.set(id,t);
      if(!p?.up||(!p.local&&(this.localOnly||!this.cloudOptIn))||needsTools&&!p.tools||context.length>128||!Number.isInteger(estimate)||estimate<0||write.some(w=>w!=="src/a"&&w!=="src/b")||role==="review"&&write.length){
        this.change(t,"rejected","provider/capability/context/permission/estimate");return t;
      }
      if(reasoning&&!p.reasoning)this.emit("degraded",{id,capability:"reasoning"});
      if(this.spent+this.reserved+estimate>this.limit){this.change(t,"rejected","budget");return t;}
      if([...this.tasks.values()].filter(x=>x.state==="queued").length>=this.queueCap){this.change(t,"rejected","queue_full");return t;}
      this.reserved+=estimate;t.reuse=reuse;this.change(t,"queued");this.pump();return t;
    }
    pump(){
      if(this.primary!=="running")return;
      for(const t of this.tasks.values()){
        if(t.state!=="queued")continue;
        const active=[...this.tasks.values()].filter(x=>hold.has(x.state));
        if(active.length>=3)return;
        const p=this.providers[t.provider];
        if(!p.up){this.finish(t,"failed","provider unavailable",0);continue;}
        if(active.filter(x=>x.provider===t.provider).length>=p.capacity||active.some(x=>x.write.some(w=>t.write.includes(w))))continue;
        const old=this.agents.get(t.reuse);
        t.agent=old&&!old.busy&&old.provider===t.provider&&old.role===t.role&&JSON.stringify(old.write)===JSON.stringify(t.write)?t.reuse:"agent:"+t.id;
        this.agents.set(t.agent,{busy:true,provider:t.provider,role:t.role,write:t.write});
        this.change(t,"running");
      }
    }
    message(id,body){const t=this.tasks.get(id);A(hold.has(t.state),"message state");A(body.length<=128,"message size");this.emit("message",{id,body});}
    wait(id){const t=this.tasks.get(id);A(t.state==="running","wait state");this.change(t,"waiting");}
    resume(id){const t=this.tasks.get(id);A(t.state==="waiting","resume state");this.change(t,"running");}
    ambiguous(id){const t=this.tasks.get(id);A(hold.has(t.state),"ambiguity state");this.change(t,"reconciling","unknown side effect; no retry");}
    finish(t,state,why,usage=null){
      A(!terminal.has(t.state),"terminal immutable");
      const n=usage===null?t.estimate:usage;
      A(n>=0&&n<=t.estimate,"mock usage within reservation");
      this.reserved-=t.estimate;this.spent+=n;
      if(t.agent)this.agents.get(t.agent).busy=false;
      this.change(t,state,why);
    }
    settle(id,eventID,state,usage=null,evidence=""){
      if(this.seen.has(eventID))return false;
      const t=this.tasks.get(id);
      if(!t||!hold.has(t.state)||!["completed","failed","cancelled"].includes(state))return false;
      if(t.state==="reconciling"&&!evidence)return false;
      if(t.state==="cancelling"&&state==="completed"&&!evidence)return false;
      this.finish(t,state,evidence,usage);this.seen.add(eventID);
      if(state==="completed"){t.result=evidence;this.emit("result",{id,evidence});}
      this.pump();return true;
    }
    cancel(id){const t=this.tasks.get(id);if(!t||terminal.has(t.state))return;if(t.state==="queued")this.finish(t,"cancelled","never started",0);else if(t.state!=="reconciling")this.change(t,"cancelling");this.pump();}
    interrupt(){this.primary="interrupted";this.emit("parent_interrupted");for(const t of this.tasks.values())this.cancel(t.id);}
    integrate(id){const t=this.tasks.get(id);A(t.state==="completed"&&t.result,"evidence required");this.emit("integrated",{id,evidence:t.result});}
    retire(agent){A(this.agents.has(agent)&&!this.agents.get(agent).busy,"retire busy");this.agents.delete(agent);this.emit("retired",{agent});}
    snapshot(cursor=0){return this.events.filter(e=>e.seq>cursor).map(e=>({...e}));}
  }
  function scenario(name,fn){const s=fn();traces.push({name,peak:s.peak,spent:s.spent,reserved:s.reserved,events:s.events});}
  scenario("01 trivial",()=>{const s=new Swarm();s.progress();A(s.spawn({id:"unneeded",value:false})===null,"idle slot is not demand");A(!s.tasks.size,"no child");return s;});
  scenario("02 cap and progress",()=>{const s=new Swarm();for(const id of ["a","b","c","d"])s.spawn({id});s.progress();for(const id of ["a","b","c"])s.progress(id);A(s.tasks.get("d").state==="queued","fourth queued");s.wait("a");A(s.tasks.get("d").state==="queued","waiting retains slot");s.resume("a");s.settle("b","done-b","completed",1,"test evidence");A(s.tasks.get("d").state==="running","queue drained");A(s.peak===3,"peak");return s;});
  scenario("03 reuse and review",()=>{const s=new Swarm();const a=s.spawn({id:"a",role:"review"});s.settle("a","e1","completed",1,"defect witness");s.integrate("a");const b=s.spawn({id:"b",role:"review",reuse:a.agent});A(b.agent===a.agent,"compatible reuse");s.spawn({id:"c",role:"investigate",reuse:a.agent});A(s.tasks.get("c").agent!==a.agent,"fresh");A(s.spawn({id:"bad",role:"review",write:["src/a"]}).state==="rejected","review read only");A(s.spawn({id:"oversize",context:"x".repeat(129)}).state==="rejected","bounded context");s.settle("b","e2","completed",1,"second review");s.retire(a.agent);return s;});
  scenario("04 capabilities",()=>{const s=new Swarm();s.spawn({id:"a",provider:"basic",reasoning:true});A(s.events.some(e=>e.type==="degraded"),"explicit degradation");A(s.spawn({id:"b",provider:"basic",needsTools:true}).state==="rejected","required tools");s.spawn({id:"c"});s.progress("a");s.progress("c");return s;});
  scenario("05 all local",()=>{const s=new Swarm();delete s.providers.cloud;s.spawn({id:"a"});s.spawn({id:"b",provider:"basic"});A(s.spawn({id:"c",provider:"openai"}).state==="rejected","no external dependency");s.progress();return s;});
  scenario("06 failure cancellation reconciliation",()=>{const s=new Swarm();s.spawn({id:"a",write:["src/a"]});s.spawn({id:"b"});s.spawn({id:"c"});s.spawn({id:"d"});s.ambiguous("a");A(!s.settle("a","e0","completed",1),"unknown held");s.settle("b","e1","failed",1);A(!s.settle("b","e1","failed",1),"duplicate");s.message("c","stop");s.interrupt();A(s.tasks.get("a").state==="reconciling","ambiguity held");A(s.spawn({id:"e"} )===null,"no new work");s.settle("a","e2","cancelled",1,"reconciled");s.settle("c","e3","cancelled",0);s.settle("d","e4","cancelled",0);A(s.reserved===0,"all reservations released");A([...s.tasks.values()].every(t=>terminal.has(t.state)),"no orphan");return s;});
  scenario("07 reconnect",()=>{const s=new Swarm();s.spawn({id:"a"});const before=s.snapshot();s.wait("a");s.progress();s.resume("a");s.settle("a","e1","completed",1,"done");const replay=[...before,...s.snapshot(before.at(-1).seq)];A(JSON.stringify(replay)===JSON.stringify(s.snapshot()),"event replay");const reduce=es=>Object.fromEntries(es.filter(e=>e.type==="state").map(e=>[e.id,e.state]));A(reduce(replay).a==="completed","observable restore");return s;});
  scenario("08 budget and provider",()=>{const s=new Swarm({limit:3});s.spawn({id:"a",estimate:3});A(s.spawn({id:"b",estimate:1}).state==="rejected","budget");A(s.spawn({id:"c",provider:"down"}).state==="rejected","provider down");A(s.spawn({id:"d",provider:"cloud"}).state==="rejected","cloud denied");s.settle("a","e1","completed",null,"usage unknown");A(s.spent===3,"conservative accounting");return s;});
  scenario("09 ownership and backpressure",()=>{const s=new Swarm({queueCap:1});s.spawn({id:"a",write:["src/a"]});s.spawn({id:"b",write:["src/a"]});A(s.tasks.get("b").state==="queued","write overlap");A(s.spawn({id:"c"}).state==="rejected","bounded queue");A(s.spawn({id:"d",write:["secrets"]}).state==="rejected","no escalation");s.settle("a","e1","completed",1,"patch");A(s.tasks.get("b").state==="running","ownership released");return s;});
  scenario("10 delegation policies",()=>{const s=new Swarm({mode:"on request"});A(s.spawn({id:"a"})===null,"not requested");s.spawn({id:"b",requested:true});A(s.spawn({id:"c",requested:true,depth:2})===null,"no recursion");s.mode="off";A(s.spawn({id:"d",requested:true})===null,"off");s.mode="sustained";s.spawn({id:"e",value:true});A(s.tasks.get("e").state==="running","sustained value");return s;});
  // Enumerate all 24 serializations of four simultaneous logical requests.
  let permutations=0;
  function perm(xs,acc=[]){if(!xs.length){const s=new Swarm();for(const id of acc)s.spawn({id});A(s.peak===3&&[...s.tasks.values()].filter(t=>t.state==="queued").length===1,"serialized admissions");permutations++;return;}for(const x of xs)perm(xs.filter(y=>y!==x),[...acc,x]);}
  perm(["a","b","c","d"]);
  return {status:"PASS",scenarios:traces.length,admissionOrderings:permutations,traces};
}

console.log(JSON.stringify(run(), null, 2));
