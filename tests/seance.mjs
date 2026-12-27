import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {changes,advance} from "../seance.mjs";
const events=JSON.parse(readFileSync("chronologie.json"));
const anchor={year:567,month:10,day:22,hour:18};
const cycles=[{state:"active",model:"quart",anchor,last:-1,offset:1,name:"Quart <A>"},
 {state:"paused",model:"quart",anchor,last:-1,offset:1,name:"Pause"}];
const gm={isGM:true,id:"mj"},users=[gm];users.activeGM=gm;
const calls=[];
const a={
  dateToTimestamp:x=>Date.UTC(x.year,x.month-1,x.day,x.hour||0,x.minute||0)/1000,
  timestampToDate:t=>{const x=new Date(t*1000);return {year:x.getUTCFullYear(),month:x.getUTCMonth()+1,day:x.getUTCDate(),hour:x.getUTCHours(),minute:x.getUTCMinutes()};},
  getActiveCalendar:()=>({metadata:{id:"custom-polaris"}}),
  getCurrentDateTime:()=>a.timestampToDate(game.time.worldTime),
  getAllNotes:()=>[{calendarId:"custom-polaris",name:"Ravitaillement",id:"1",flagData:{startDate:{...anchor,hour:20}}}],
  getNoteDocument:()=>({getFlag:(module,k)=>k==="plan"?{kind:"Mission"}:null}),
  advanceTime:async delta=>{calls.push(delta);return game.time.worldTime+=delta;}
};
const t=a.dateToTimestamp(anchor);
globalThis.CALENDARIA={api:a};
globalThis.game={user:gm,users,time:{worldTime:t},journal:[{ownership:{default:0},getFlag:(m,k)=>k==="registre2"||k==="cycles"&&cycles}]};
const preview=changes(events,"Ligue Rouge",t,86400,a);
assert(preview.lines.some(s=>s.includes("Fin de période")&&s.includes("Horn")));
assert(preview.lines.some(s=>s.includes("4 occurrences")));
assert(preview.lines.some(s=>s.includes("20:00")&&s.includes("Ravitaillement")));
assert(!preview.lines.some(s=>s.includes("Pause")));
assert.equal(preview.after.day,23);
assert.equal(changes(events,"Ligue Rouge",t,3600,a).lines.length,0);
assert(!changes(events,"Hégémonie",t,86400,a).lines.some(s=>s.includes("Horn")));
let answer=()=>false;
globalThis.foundry={applications:{api:{DialogV2:{confirm(opts){return answer(opts);}}}}};
await advance(events,"Ligue Rouge",86400);
answer=()=>{game.time.worldTime++;return true;};
await assert.rejects(advance(events,"",86400),/heure a changé/);
assert.equal(calls.length,0);
answer=opts=>{assert(opts.content.includes("&lt;A&gt;"));return true;};
await Promise.all([advance(events,"",86400),advance(events,"",86400)]);
assert.deepEqual(calls,[86400]);
game.user={id:"pj",isGM:false};
await assert.rejects(advance(events,"",3600),/MJ/);
game.user={id:"autre",isGM:true};
await assert.rejects(advance(events,"",3600),/actif/);
assert.deepEqual(calls,[86400]);
console.log("OK · Horn, échéances et cycles, refus, horloge concurrente, double clic, joueurs et MJ secondaire");
