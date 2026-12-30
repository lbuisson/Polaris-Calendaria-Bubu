import assert from "node:assert/strict";
import {mockPack} from "./fixtures/pack.mjs";
import {CALENDAR,MODULE} from "../core.mjs";
import {changes} from "../seance.mjs";
import {readLedger,record,loadLedger} from "../coffre.mjs";
import {processDue} from "../vigie.mjs";
import {consider,reviewTime,pendingReview,discardReview,rewind,currentReview} from "../temps.mjs";

const gm={isGM:true,id:"a"},other={isGM:true,id:"b"},pj={isGM:false,id:"p"};
const users=[gm,other,pj];users.activeGM=gm;
const initial={year:567,month:10,day:22,hour:18,minute:0};
const ts=d=>Date.UTC(d.year,d.month-1,d.day,d.hour??0,d.minute??0,d.second??0)/1000;
const date=t=>{const x=new Date(t*1000);return {year:x.getUTCFullYear(),month:x.getUTCMonth()+1,day:x.getUTCDate(),hour:x.getUTCHours(),minute:x.getUTCMinutes()};};
const t=ts(initial),day=86400;
const note=(id,hour)=>({id,name:id,calendarId:CALENDAR,flagData:{startDate:{...initial,hour}}});
const planned=note("Mission",20),native=note("Rendez-vous",21);
const a={getCurrentDateTime:()=>initial,dateToTimestamp:ts,timestampToDate:date,getActiveCalendar:()=>({metadata:{id:CALENDAR}}),
 getAllNotes:()=>[native,planned,planned,{...note("autre",19),calendarId:"other"}],
 getNoteDocument:id=>({getFlag:(m,k)=>k==="plan"&&id==="Mission"?{kind:"Mission"}:null})};
let ok=true,revision=0;
globalThis.game={users,user:gm,journal:[],time:{worldTime:t},settings:{get:()=>revision,set:async(m,k,v)=>{revision=v;}}};
globalThis.ui={notifications:{}};
globalThis.foundry={applications:{api:{DialogV2:{confirm:async()=>ok}}}};
globalThis.CALENDARIA={api:a};
const {docs}=mockPack();
const cycle={id:"1",name:"Privé",state:"active",model:"sejour",anchor:{...initial,day:8,hour:23},lead:day,last:-1,warned:-1};
await record("cycles",()=>[cycle]);
const horn={id:"pa0185",title:"Horn",date:{...initial,day:6},endDate:initial};
const {lines}=changes([horn],"",t,day,a);
assert.equal(lines.length,4);
for(const [i,s] of ["20:00 · Polaris","21:00 · Calendaria","23:00 · Préavis","00:00 · Fin de période"].entries())assert(lines[i].includes(s),lines[i]);
native.flagData.conditionTree={type:"group"};
assert.match(changes([],"",t,day,a).lines.join(" "),/Lecture incomplète/);
a.getNoteOccurrencesInRange=()=>[{...initial,day:23}];
assert(!changes([],"",t,day,a).lines.some(l=>l.includes("Rendez-vous")));
native.flagData.allDay=true;
assert(changes([],"",t,day,a).lines.some(l=>l.includes("00:00 · Calendaria")));
const noWires=()=>[];
game.time.worldTime=t+day;
await consider(t+day,day,noWires);
assert(pendingReview());const rev=revision;
for(let i=1;i<20;i++)await consider(t+day+i,1,noWires);
assert.equal(revision,rev,"Pas d’écriture répétée au fil de l’horloge");
assert(!JSON.stringify(readLedger("reviews")).includes("Privé"));
game.user=pj;assert(!pendingReview());
game.user=other;assert(pendingReview());await assert.rejects(reviewTime(assert.fail),/principal/);
users.activeGM=other;
const otherSession=await import("../temps.mjs?nouvelle-session");
await loadLedger(true);assert(otherSession.pendingReview());
ok=false;await otherSession.reviewTime(assert.fail);assert(pendingReview());ok=true;
let sent=0;
// En 3.7.2, une erreur avant écriture laisse le bilan en attente.
await assert.rejects(otherSession.reviewTime(()=>{throw Error("Interruption");}),/Interruption/);
assert.equal(currentReview().state,"pending");
// Reprendre une ancienne réservation importée de 3.7.0.
sent++;
await record("reviews",([r])=>[{...r,state:"verify",cycles:[{id:cycle.id,n:0,warning:true,at:t+day+5*3600}]}]);
assert.equal(currentReview().state,"verify");await rewind(t);
assert.match(await reviewTime(assert.fail),/vérifier/);
assert.equal(sent,1);
await discardReview();assert.equal(readLedger("cycles")[0].warned,0);assert(!pendingReview());
await consider(t+day,day,noWires);assert(!pendingReview(),"Aucun renvoi après retour arrière");
await consider(t+day,day,()=>["fil1"]);
ok=false;await discardReview();assert(pendingReview());ok=true;
await rewind(t);assert(!pendingReview());
await consider(t+day,day,()=>["fil2"]);
const settled=await Promise.allSettled([reviewTime(()=>{sent++;}),otherSession.reviewTime(()=>{sent++;})]);
assert.equal(sent,2);assert(!pendingReview());assert(settled.some(x=>x.status==="fulfilled"));
assert.deepEqual(docs[0].getFlag(MODULE,"reviews"),[]);
console.log("OK · ordre, doublons, notes natives, reprise MJ, interruption, correction et absence de renvoi");

// Une correction partielle conserve tous les éléments déjà franchis.
const hour=3600;
const reset=async rows=>{
  await record("reviews",()=>[]);await record("cycles",()=>rows);
  game.time.worldTime=t+day;
};
for(const [offset,expected] of [[5*hour-60,false],[5*hour,true],[6*hour,true]]){
  await reset([cycle]);
  await consider(t+day,day,noWires);
  await rewind(t+offset);
  assert.equal(pendingReview(),expected);
  if(expected)assert.equal(currentReview().end,t+offset);
  await consider(t+day,day-offset,noWires);
  assert.equal(readLedger("reviews").length,1);
}
await reset([]);
const start=ts({year:567,month:9,day:11}),mid=ts({year:567,month:10,day:1}),end=ts({year:568,month:1,day:4});
await consider(mid,mid-start,()=>["fil10"]);
await consider(end,end-mid,()=>["fil25"]);
await rewind(mid);
assert.deepEqual(currentReview().wires,["fil10"]);
await rewind(start+60);assert(!pendingReview());

await reset([cycle]);await consider(t+day,day,noWires);
const dialog=foundry.applications.api.DialogV2;
dialog.confirm=async()=>{await record("cycles",all=>all.map(c=>({...c,name:"Autre suivi"})));return true;};
await assert.rejects(reviewTime(assert.fail),/changé/);
assert.equal(currentReview().state,"pending");
dialog.confirm=async()=>true;
await discardReview();assert.equal(readLedger("cycles")[0].warned,-1);

const quart={...cycle,model:"quart",anchor:{...initial,day:23,hour:1},offset:0,lead:2*hour};
for(const changed of [false,true]){
  await reset([quart]);await consider(t+day,day,noWires);
  // Réservation de 3.7.1, avant écriture atomique.
  await record("reviews",([r])=>[{...r,state:"verify",cycles:[
    {id:quart.id,n:2,warning:false,at:t+19*hour},{id:quart.id,n:3,warning:true,at:t+25*hour,due:t+23*hour}]}]);
  assert.deepEqual(currentReview().cycles.map(h=>[h.n,h.warning]),[[2,false],[3,true]]);
  if(changed)await record("cycles",()=>[{...quart,lead:hour}]);
  await discardReview();
  assert.equal(readLedger("cycles")[0].last,2);
  assert.equal(readLedger("cycles")[0].warned,changed?-1:3);
  await rewind(t+21*hour);await consider(t+day,3*hour,noWires);
  assert.equal(pendingReview(),changed);
}
await reset([cycle]);
await record("reviews",()=>[{calendar:CALENDAR,state:"verify",start:t,end:t+day,wires:[],cycles:[{id:cycle.id,n:0,warning:true,at:t+day+5*hour}]}]);
await discardReview();assert.equal(readLedger("cycles")[0].warned,0);
console.log("OK · correction partielle, fusion, modification avant envoi, quarts, report et reprise 3.7.0");

await reset([quart]);await consider(t+day,day,noWires);
const doc=docs[0],update=doc.update;
doc.update=async()=>{throw Error("Indisponible");};
await assert.rejects(reviewTime(processDue),/Indisponible/);
assert.equal(currentReview().state,"pending");assert.equal(readLedger("cycles")[0].warned,-1);
assert.deepEqual(readLedger("notices"),[]);
let commits=0;
doc.update=async function(patch,opts){
  commits++;assert.equal(Object.keys(patch).length,4);assert.equal(opts.broadcast,false);
  return update.call(this,patch,opts);
};
await reviewTime(processDue);assert.equal(commits,1);assert(!pendingReview());
assert.equal(readLedger("notices")[0].messages.length,2);
assert.equal(readLedger("cycles")[0].last,2);assert.equal(readLedger("cycles")[0].warned,3);
await rewind(t+21*hour);await consider(t+day,3*hour,noWires);assert(!pendingReview());
console.log("OK · panne avant écriture, préavis et échéance enregistrés ensemble dans le registre MJ");
