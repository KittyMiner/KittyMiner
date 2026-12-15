"use strict";
const {plan}=require("./retros-plan.cjs");
const cfg={"start_date":"2026-09-17","windows":[30,50,90]};
const fixture=[{"horizon":"H1","items":[{"title":"A","domain":"Ops","owner":"Unassigned","due":"2026-10-17"}]},{"horizon":"H2","items":[{"title":"B","domain":"QA","owner":"Owner","due":"2026-11-06"}]},{"horizon":"H3","items":[{"title":"C","domain":"R&D","owner":"Unassigned","due":"2026-12-16"}]}];
function tests(plan, cfg, fixture){
 const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("assertion: "+JSON.stringify(a)+" != "+JSON.stringify(b))};
 const rejects=fn=>{let failed=false;try{fn()}catch{failed=true}if(!failed)throw Error("expected rejection")};
 eq(plan(cfg,fixture,"2026-09-17").checkpoints.map(x=>x.due),["2026-10-17","2026-11-06","2026-12-16"]);
 eq(plan(cfg,fixture,"2026-12-14").checkpoints.map(x=>x.review_due),[true,true,false]);
 eq(plan(cfg,fixture,"2026-12-17").checkpoints.map(x=>x.review_due),[true,true,true]);
 eq(plan(cfg,fixture,"2026-12-16").counts,{total:3,unassigned:2,past_due:2,due_today:1,future:0,completion_unknown:3});
 rejects(()=>plan({...cfg,start_date:"2026-02-30"},fixture,"2026-12-16"));
 rejects(()=>plan({...cfg,windows:[30,30,90]},fixture,"2026-12-16"));
 rejects(()=>plan(cfg,[fixture[0],fixture[0],fixture[2]],"2026-12-16"));
 rejects(()=>plan(cfg,[{...fixture[0],items:[fixture[0].items[0],fixture[0].items[0]]},fixture[1],fixture[2]],"2026-12-16"));
 rejects(()=>plan(cfg,fixture,"invalid"));
 eq(plan(cfg,fixture,"2026-12-16").production_authority,"NOT_GRANTED");
 return 10;
}
console.log(`${tests(plan,cfg,fixture)} checks passed`);
