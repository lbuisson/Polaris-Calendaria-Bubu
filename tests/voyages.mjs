import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {readFileSync} from "node:fs";
import {logEvent,sectors} from "../voyages.mjs";
import {agenda} from "../agenda.mjs";
const {JSDOM}=createRequire(import.meta.url)("jsdom");
const events=JSON.parse(readFileSync("chronologie.json"));
for(const [id] of sectors.slice(1))assert(events.some(e=>e.id===id&&e.endDate));
const [archived,plan]=JSON.parse(readFileSync("tests/fixtures/carnet-330.json"));
assert.throws(()=>logEvent(archived,"note",archived.arrival,"Test"));
assert.throws(()=>logEvent(plan,"resume",plan.start,""));
const sailing=logEvent(plan,"depart",plan.start,"Essai");
assert.equal(sailing.log[0].note,"");
assert.throws(()=>logEvent(sailing,"note",plan.start,"Test"));
assert.deepEqual(archived.log.map(x=>x.note),["Départ","Archives du MJ"]);
assert.throws(()=>logEvent(sailing,"note",plan.start-1,"Retour"));
assert.deepEqual(plan.log,[]);
const dom=new JSDOM("<!DOCTYPE html><body></body>");
globalThis.document=dom.window.document;
const gm={isGM:true,id:"gm"},users=[gm];users.activeGM=gm;
const game=globalThis.game={user:gm,users,journal:[],actors:[],scenes:[]};
let now=plan.start;
const api={
 getActiveCalendar:()=>({metadata:{id:"custom-polaris"}}),
 getCurrentDateTime:()=>api.timestampToDate(now),
 dateToTimestamp:x=>Date.UTC(x.year,x.month-1,x.day,x.hour??0,x.minute??0)/1000,
 timestampToDate:t=>{const x=new Date(t*1000);return {year:x.getUTCFullYear(),month:x.getUTCMonth()+1,day:x.getUTCDate(),hour:x.getUTCHours(),minute:x.getUTCMinutes()};},
 getAllNotes:()=>[]
};
globalThis.CALENDARIA={api};
globalThis.foundry={applications:{api:{DialogV2:{confirm:async()=>true}}}};
const panel=document.body;
const errors=[];
panel.ownerDocument.defaultView.addEventListener("error",event=>errors.push(event.message));
const mount=()=>agenda({panel,run:fn=>fn()});
const get=s=>panel.querySelector(s),go=id=>get(`[data-pc="${id}"]`).onclick();
mount();
assert(!get('[data-pc="logTab"],[data-pc="notesTab"],[data-pc="routesTab"],.miles,.knots,.pc-leg,.speed'));
assert.equal(game.journal.length,0);
get(".type").value="Voyage";get(".type").onchange();
assert(get(".port").hidden);assert(!get(".destination").hidden);
const data=[plan];
game.journal.push({ownership:{default:0},getFlag:(module,k)=>({registre2:true,voyages:data})[k]});
const oldComposer=get(".pc-compose");
mount();go("logTab");
assert.doesNotThrow(()=>oldComposer.ontoggle());
await new Promise(resolve=>setTimeout(resolve,0));
assert.deepEqual(errors,[]);
assert.match(panel.textContent,/Horn/);
assert.match(panel.textContent,/13:30/);
assert.match(panel.textContent,/17:30/);
await go("toNotes0");assert.equal(get(".subject").value,"");
assert.match(get(".title").value,/Navire/);
go("logTab");now=plan.arrival+120;
await assert.rejects(go("toNotes0"),/passée/);
now=plan.start;
data[0]=sailing;
await assert.rejects(go("toNotes0"),/modifié/);
game.user={isGM:false,id:"p"};
await assert.rejects(go("toNotes0"),/compte MJ/);
dom.window.close();
console.log("OK · agenda sans calculateur, carnet 3.3.0, navire absent, dates, droits et conflits");
