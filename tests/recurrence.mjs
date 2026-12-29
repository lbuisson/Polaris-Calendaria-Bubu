import assert from "node:assert/strict";
import {upcoming} from "../agenda.mjs";
import {changes} from "../seance.mjs";
import {belongs} from "../registre.mjs";
const ts=d=>Date.UTC(d.year,d.month-1,d.day,d.hour??0,d.minute??0,d.second??0)/1000;
const date=t=>{const x=new Date(t*1000);return {year:x.getUTCFullYear(),month:x.getUTCMonth()+1,day:x.getUTCDate(),hour:x.getUTCHours(),minute:x.getUTCMinutes(),second:x.getUTCSeconds()};};
let now={year:567,month:10,day:11,hour:15},calls=0;
const data={startDate:{year:567,month:9,day:12,hour:10,minute:0},conditionTree:{type:"group"}};
let match=x=>x.day===12;
const a={getCurrentDateTime:()=>now,getActiveCalendar:()=>({metadata:{id:"custom-polaris"}}),
 dateToTimestamp:ts,timestampToDate:date,getAllNotes:()=>[{id:"x",name:"Relève",calendarId:"custom-polaris",flagData:data}],
 getNoteDocument:()=>({getFlag:(m,k)=>k==="plan"?{annual:true,kind:"Commémoration"}:null}),
 getNoteOccurrencesInRange(id,start,end,max){
  assert.equal(id,"x");assert(ts(end)-ts(start)<=365*86400);calls++;
  const rows=[];for(let t=ts(start);t<=ts(end)&&rows.length<max;t+=86400)if(match(date(t)))rows.push(date(t));
  return rows;
 }};
globalThis.game={user:{isGM:true},journal:[]};globalThis.CALENDARIA={api:a};
const next=()=>upcoming()[0];
const before=structuredClone(data);
assert.equal(next().at,ts({...now,day:12,hour:10}));
assert(changes([],"",ts(now),86400,a).lines.some(l=>l.includes("12 octobre 567")&&l.includes("10:00")&&l.includes("Relève")));
assert.deepEqual(data,before);
now={...now,day:12,hour:10};assert.equal(next().delta,0);
match=()=>true;
assert(changes([],"",ts(now),86400,a).lines.some(l=>l.includes("13 octobre")));
now.second=1;assert.equal(next().target.day,13);
match=d=>d.day===12&&d.month!==11;assert.equal(next().target.month,12);
data.repeatEndDate={year:567,month:11,day:27};assert.equal(next().status,"Série terminée");
delete data.repeatEndDate;
now={year:568,month:3,day:2,hour:10};match=d=>d.day===29&&d.month===2;calls=0;
assert.equal(next().target.year,572);assert(calls>1);
data.allDay=true;assert.equal(next().target.hour,0);
match=()=>false;assert.match(next().status,/période examinée/);
data.conditionTree=null;assert.equal(next().at,ts(data.startDate));
assert(belongs({place:"A"},{name:"A"}));
assert(belongs({place:"A"},{name:"B",id:"1",legacyName:"A"}));
assert(!belongs({place:"A"},{name:"A",id:"2"}));
assert(!belongs({place:"A",groupId:"3"},{name:"A",id:"2",legacyName:"A"}));
console.log("OK · règle modifiée, jours exclus, heures, borne, 29 février, aperçu et identité des groupes");
