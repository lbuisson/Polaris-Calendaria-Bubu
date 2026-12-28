import assert from "node:assert/strict";
import {at,through,nextCycle,crossings,models,postpone,advanceWarning} from "../cycles.mjs";
const api={
 dateToTimestamp:d=>Date.UTC(d.year,d.month-1,d.day,d.hour,d.minute,d.second??0)/1000,
 timestampToDate:t=>{const d=new Date(t*1000);return {year:d.getUTCFullYear(),month:d.getUTCMonth()+1,day:d.getUTCDate(),hour:d.getUTCHours(),minute:d.getUTCMinutes()};}
};
const c={model:"droits",state:"active",anchor:{year:568,month:1,day:31,hour:23,minute:58,second:12},offset:1,last:-1};
const base=api.dateToTimestamp(c.anchor);
assert.equal(models.length,14);
assert.equal(api.timestampToDate(at(c,0,api)).day,29);
assert.equal(api.timestampToDate(at(c,1,api)).day,31);
assert.equal(api.timestampToDate(at(c,12,api)).day,28);
assert.equal(api.timestampToDate(at({...c,model:"cyborg"},0,api)).month,7);
for(const m of models){
 const x={...c,model:m.id};
 const first=at(x,0,api);
 assert.equal(through(x,first-1,api),-1);
 assert.equal(through(x,first,api),0);
 assert.equal(nextCycle(x,base,api),first);
 assert.equal(crossings(x,base,first,api).count,1);
 assert.equal(crossings({...x,state:"paused"},base,first,api),null);
 assert.equal(crossings({...x,state:"done"},base,first,api),null);
 assert.equal(crossings({...x,last:0},base,first,api),null);
 assert.equal(crossings(x,first,base,api),null);
 if(!["sejour","concession","cerbere"].includes(m.id)){
   assert.equal(crossings(x,base,at(x,99,api),api).count,100);
   assert.equal(nextCycle(x,first+1,api),at(x,1,api));
 }
}
const timer={...c,model:"cerbere"};
assert.equal(at(timer,0,api)-base,600);
assert.equal(api.timestampToDate(at(timer,0,api)).day,1);
assert.equal(through(timer,base+86400,api),0);
const permit={...c,model:"sejour",lead:3600};
const end=at(permit,0,api);
assert.equal(end-base,15*86400);
assert.equal(advanceWarning(permit,base,end-3600,api).target,end);
assert(!advanceWarning({...permit,warned:0},base,end-3600,api));
assert(!advanceWarning(permit,base,end,api));
assert.equal(at(postpone(permit,3,api),0,api),end+3*86400);
assert.throws(()=>postpone(permit,-1,api));
const window={...c,model:"concession"};
assert.equal(at(window,0,api)-base,42*86400);
assert.equal(at(window,1,api)-base,168*86400);
assert.equal(crossings(window,base,base+200*86400,api).count,2);
assert.throws(()=>postpone(window,2,api));
console.log("OK · 14 modèles, minuit, 29 février, mois courts, pause, arrêt et sauts de temps");
