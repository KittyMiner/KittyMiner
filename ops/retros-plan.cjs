"use strict";
function isoDate(s){if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s))throw Error("invalid date");const d=new Date(s+"T00:00:00Z");if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==s)throw Error("invalid date");return +d}
function plan(cfg, horizons, asOf){
 const start=isoDate(cfg.start_date), now=isoDate(asOf);
 if(!Array.isArray(cfg.windows)||!cfg.windows.length||cfg.windows.some(x=>!Number.isSafeInteger(x)||x<1||x>3660)||new Set(cfg.windows).size!==cfg.windows.length)throw Error("invalid windows");
 if(!Array.isArray(horizons)||horizons.length!==cfg.windows.length)throw Error("invalid horizons");
 const seen=new Set(), rows=[];
 for(const h of horizons){if(typeof h.horizon!=="string"||seen.has(h.horizon)||!Array.isArray(h.items))throw Error("invalid horizon");seen.add(h.horizon);const titles=new Set();for(const t of h.items){if(typeof t.title!=="string"||!t.title.trim()||titles.has(t.title)||typeof t.domain!=="string"||!t.domain.trim()||typeof t.owner!=="string"||!t.owner.trim())throw Error("invalid item");titles.add(t.title);const due=isoDate(t.due);rows.push({horizon:h.horizon,domain:t.domain,owner_assigned:t.owner.trim().toLowerCase()!=="unassigned",date_state:due<now?"past_due":due===now?"due_today":"future",completion:"UNKNOWN"});}}
 const checkpoints=[...cfg.windows].sort((a,b)=>a-b).map(days=>{const due=new Date(start+days*86400000).toISOString().slice(0,10);return {days,due,review_due:isoDate(due)<=now,review_completion:"UNKNOWN",id:"retro-"+cfg.start_date+"-"+days}});
 const counts={total:rows.length,unassigned:rows.filter(r=>!r.owner_assigned).length,past_due:rows.filter(r=>r.date_state==="past_due").length,due_today:rows.filter(r=>r.date_state==="due_today").length,future:rows.filter(r=>r.date_state==="future").length,completion_unknown:rows.length};
 return {as_of:asOf,baseline:cfg.start_date,scope:"repository planning metadata only; no delivery or approval evidence",counts,checkpoints,by_horizon:[...seen].map(horizon=>({horizon,total:rows.filter(r=>r.horizon===horizon).length,unassigned:rows.filter(r=>r.horizon===horizon&&!r.owner_assigned).length})),decision:"HOLD_EXPANSION_PENDING_EVIDENCE",production_authority:"NOT_GRANTED"};
}
module.exports={plan};
