import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {CALENDAR,inventory,inspect,manage,planImports,config} from "../core.mjs";
import {cycleName} from "../cycles.mjs";
import {holiday} from "../milieu.mjs";
const events=JSON.parse(readFileSync("chronologie.json"));
const feasts=events.filter(e=>e.annual);
assert.equal(feasts.filter(e=>e.since).length,14);
for(const e of feasts.filter(e=>e.since)){
  assert(!holiday(e,e.since-1));
  assert.equal(holiday(e,e.since).year,e.since);
  assert.equal(config(e,e.since-1).startDate.year,e.since);
}
const e=feasts[0],calendarId=CALENDAR,year=567;
const native={id:"f",name:"JOUR DES MUTANTS",calendarId,
  flagData:{linkedFestival:{calendarId},startDate:{year,month:0,dayOfMonth:5}}};
const publicNote={...native,flagData:{...native.flagData,startDate:{year,month:1,day:6}}};
const ignored={...native,id:"other",flagData:{...native.flagData,linkedFestival:{calendarId:"other"}}};
let notes=[],festivals=[native],created=0;
const a={getCurrentDateTime:()=>({year}),getActiveCalendar:()=>({metadata:{id:CALENDAR}}),
 getAllNotes:()=>notes,getFestivals:id=>{assert.equal(id,calendarId);return festivals;},
 createNote:async input=>{created++;return {name:input.name};},
 deleteNote:()=>assert.fail("Retrait d’une fête native"),updateNote:()=>assert.fail("Modification d’une fête native")};
globalThis.CALENDARIA={api:a};globalThis.game={user:{isGM:true}};
const plan=()=>planImports([e],"add",inventory(),year);
assert.equal(inspect(e,inventory()).state,"fête native");
assert.equal(plan().todo.length,0);
notes=[publicNote,ignored];
assert.equal(inventory().length,1);
for(const mode of ["add","extend","sync","remove"])await manage([e],{},undefined,mode);
assert.equal(created,0);
assert.deepEqual(native.flagData.startDate,{year,month:0,dayOfMonth:5});
festivals=[]; // Sans getFestivals, les notes publiques suffisent.
delete a.getFestivals;
assert.equal(plan().todo.length,0);
notes=[{...publicNote,name:"Fête locale"}];
assert.equal(inspect(e,inventory()).state,"à comparer");
assert.match(plan().text,/Fête locale/);
await manage([e],{});assert.equal(created,0);
const {proof}=plan();
notes[0].name="Changement après aperçu";
assert.match(await manage([e],{},undefined,"add",proof),/Conflits/);
assert.equal(created,0);
await manage([e],{},undefined,"add",plan().proof);
assert.equal(created,1);
notes=[];
const initial=plan();
notes=[publicNote];
await manage(initial.todo,{},undefined,"add",initial.proof);
assert.equal(created,1);
notes=[1,2].map(id=>({id,calendarId,name:e.title,flagData:config(e,year)}));
assert.equal(inspect(e,inventory()).state,"conflit");
assert.equal(plan().todo.length,0);
const old={name:"Permis · A",group:"A"},groups=[{id:"g",name:"B",stop:"Horn"},{id:"x",name:"A"}];
assert.equal(cycleName(old,groups),old.name);
assert.equal(cycleName({...old,groupId:"g"},groups),"Permis · B · Horn");
assert.match(cycleName({...old,groupId:"absent"},groups),/introuvable/);
console.log("OK · 14 bornes, fêtes natives, concurrence, identité et homonymie");
const cassiopee=events.filter(e=>["pa0119","pa0120","pa0132"].includes(e.id));
assert.deepEqual(cassiopee.map(e=>e.when),["556","557–562","563"]);
assert(cassiopee.every(e=>e.optional&&!e.annual&&!e.date&&e.source==="Iter Horribilis II (PDF 5)"));
assert.equal(planImports(cassiopee,"add",[],year).todo.length,0);
notes=[];
assert.equal(planImports(events,"add",[],year).todo.length,170);
await manage(cassiopee,{});
assert.equal(created,1);
console.log("OK · 170 notes éligibles dans un monde vierge, Cassiopée en consultation");
