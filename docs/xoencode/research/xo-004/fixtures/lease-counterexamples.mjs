function verifyContract(){
  const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
  const checks=[];
  // This is a falsification fixture for the consolidated contract, not native implementation.
  function fixture(){
    const active=new Map(),retired=new Map(),events=[]; let frozen=false,revision=0,peak=0;
    function emit(type,detail={}){peak=Math.max(peak,active.size);assert(active.size<=3,"cap");events.push({seq:++revision,type,...detail,count:active.size})}
    return {active,retired,events,get peak(){return peak},
      admit(id,g){if(frozen||active.size>=3||active.has(id)||g<=(retired.get(id)??0)){emit("denied",{id,g});return false}active.set(id,{g,terminal:false,idle:false,background:false,pending:false,ambiguous:false});emit("reserved",{id,g});return true},
      observe(id,g,facts){const t=active.get(id);if(!t||t.g!==g){emit("stale",{id,g});return false}Object.assign(t,facts);emit("observed",{id,g,...facts});if(t.terminal&&t.idle&&!t.background&&!t.pending&&!t.ambiguous){active.delete(id);retired.set(id,g);emit("released",{id,g});}return true},
      stop(){frozen=true;emit("frozen")},
      wake(id,g){const t=active.get(id);const yes=!frozen&&t?.g===g;emit(yes?"wake_allowed":"wake_blocked",{id,g});return yes}
    };
  }
  const run=(name,fn)=>{const f=fixture();fn(f);checks.push({name,peak:f.peak,events:f.events});};
  run("terminal report is not idle; late doorbell",f=>{
    for(const id of ["a","b","c"])assert(f.admit(id,1),"admit");
    f.observe("a",1,{terminal:true,pending:true});
    assert(!f.admit("d",1),"fourth blocked while successor pending");
    assert(f.wake("a",1),"same admitted attempt continuation");
    f.observe("a",1,{terminal:false,idle:false,pending:false});
    f.observe("a",1,{terminal:true,idle:true});
    assert(f.admit("d",1),"after quiescence");
  });
  run("cancel acknowledgement, background work and uncertainty",f=>{
    for(const id of ["a","b","c"])assert(f.admit(id,1),"admit");
    f.observe("a",1,{terminal:true,idle:true,background:true});
    assert(!f.admit("d",1),"background retains lease");
    f.observe("a",1,{background:false,ambiguous:true});
    assert(!f.admit("d",1),"ambiguous retains lease");
    f.observe("a",1,{ambiguous:false});
    assert(f.admit("d",1),"after reconciliation");
  });
  run("stale generation cannot settle reused child",f=>{
    assert(f.admit("a",1),"first");f.observe("a",1,{terminal:true,idle:true});
    assert(f.admit("a",2),"reuse");
    assert(!f.observe("a",1,{terminal:true,idle:true}),"old event");
    assert(f.active.has("a"),"new lease preserved");
    assert(!f.wake("a",1),"old wake fenced");
    f.observe("a",2,{terminal:true,idle:true});assert(!f.admit("a",2),"duplicate attempt rejected");
  });
  run("stop freezes successor, retains unresolved leases",f=>{
    assert(f.admit("a",1),"admit");f.stop();
    assert(!f.wake("a",1),"no successor");assert(!f.admit("b",1),"no new");
    f.observe("a",1,{terminal:true,idle:true,ambiguous:true});
    assert(f.active.has("a"),"unknown held");
    f.observe("a",1,{ambiguous:false});
    assert(f.active.size===0,"settled");
  });
  return {status:"PASS",cases:checks.length,checks};
}
console.log(JSON.stringify(verifyContract(), null, 2));
