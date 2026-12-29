import assert from "node:assert/strict";
import {advance} from "../seance.mjs";
import {upcoming} from "../agenda.mjs";
import {CALENDAR} from "../core.mjs";

const gm={id:"mj",isGM:true},users=[gm];users.activeGM=gm;
const initial={year:569,month:6,day:1,hour:18,minute:0};
const ts=d=>Date.UTC(d.year,d.month-1,d.day,d.hour??0,d.minute??0)/1000;
const t=ts(initial);let notes=[],called=0;
globalThis.game={user:gm,users,journal:[],time:{worldTime:t}};
globalThis.ui={notifications:{}};
const mark={kind:"Voyage",subject:"Actor.old",port:"Scene.deck"};
const a={dateToTimestamp:ts,timestampToDate:v=>{const x=new Date(v*1000);return {year:x.getUTCFullYear(),month:x.getUTCMonth()+1,day:x.getUTCDate(),hour:x.getUTCHours(),minute:x.getUTCMinutes()};},getActiveCalendar:()=>({metadata:{id:CALENDAR}}),
 getCurrentDateTime:()=>initial,getAllNotes:()=>notes,getNoteDocument:()=>({getFlag:(m,k)=>k==="plan"?mark:null}),advanceTime:async d=>{called++;return game.time.worldTime+=d;}};
globalThis.CALENDARIA={api:a};
const row=id=>({calendarId:CALENDAR,name:"Relève",id,flagData:{startDate:{...initial,minute:30}}});
let dialogs=[];
globalThis.foundry={applications:{api:{DialogV2:{confirm(opts){dialogs.push(opts.content);return answer();}}}}};
let answer;
for(const mutate of [()=>notes.push(row("b")),()=>notes.pop(),()=>notes[0].id="remplacée",()=>notes[0].name="Autre",()=>notes[0].flagData.startDate.minute=45]){
 notes=[row("a")];dialogs=[];game.time.worldTime=t;
 answer=()=>{if(dialogs.length===1){mutate();return true;}return false;};
 await advance([],"",3600);
 assert.equal(called,0,"L’aperçu périmé doit être refusé");
 assert.equal(dialogs.length,2);
}
answer=()=>{notes.push({...row("loin"),flagData:{startDate:{...initial,day:8}}});return true;};
await advance([],"",3600);
assert.equal(called,1);
notes=[row("a")];
assert.equal(upcoming()[0].subject,"Actor.old");
notes[0].flagData.subjects=["Actor.new","Actor.second","Scene.new"];
assert.deepEqual(upcoming()[0].subjects,notes[0].flagData.subjects);
assert.equal(upcoming()[0].subject,"");
assert.equal(upcoming()[0].port,"Scene.new");
notes[0].flagData.subjects=[];
assert.deepEqual(upcoming()[0].subjects,[]);
assert.equal(upcoming()[0].subject,"");
assert.equal(upcoming()[0].port,"");
console.log("OK · nouveaux sujets, liens multiples et retirés, aperçu périmé et modification hors période");
