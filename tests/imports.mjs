import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { manage,selectEvents,interval,config,CALENDAR,inspect,inventory } from "../core.mjs";
const data=JSON.parse(readFileSync(new URL("../chronologie.json",import.meta.url)));
assert.equal(new Set(data.map(e=>e.id)).size,391);
assert.equal(selectEvents(data,"","range").length,5);
assert.equal(selectEvents(data,"","day","",567,567,"Foreurs").length,2);
assert.deepEqual(interval(data[149]),[567,568]);
assert.equal(selectEvents(data,"","annual","Amazonia").length,4);
const rows=[],pages=new Map();
const a={
 getActiveCalendar:()=>({metadata:{id:CALENDAR}}),getAllNotes:()=>rows,getNoteDocument:id=>pages.get(id),
 getCurrentDateTime:()=>({year:567}),
 createNote:async c=>{
  const id=String(rows.length),p={id,uuid:"page."+id,name:c.name,text:{content:c.content},system:{...c},
  parent:{pages:{size:1},getFlag:()=>true},setFlag:async(m,k,v)=>{p.mark=v;},getFlag:()=>p.mark};
  pages.set(id,p);rows.push({id,name:c.name,flagData:p.system,calendarId:CALENDAR});return p;
 },
 deleteNote:async id=>{rows.splice(rows.findIndex(n=>n.id===id),1);return pages.delete(id);},
 updateNote:async (id,u)=>{const page=pages.get(id);Object.assign(page.system,u);return page;}
};
globalThis.CALENDARIA={api:a};globalThis.game={user:{isGM:true}};
const periods=data.filter(e=>e.endDate);
const legacy=await a.createNote(config({...periods[0],endDate:null},567));
await manage(periods,{});await manage(periods,{});
assert.equal(rows.length,5);
await manage(periods,{},undefined,"extend");assert.equal(legacy.system.endDate.day,30);
assert.equal(pages.get("1").system.endDate.month,8);
pages.get("1").text.content="Annotations du MJ";
pages.get("2").parent.pages.size=2;
await manage(periods,{},undefined,"sync");
assert.equal(inspect(periods[1],inventory()).state,"protégée");
await manage(periods,{},undefined,"remove");
assert.equal(rows.length,3);assert.equal(pages.get("1").text.content,"Annotations du MJ");
game.user.isGM=false;await assert.rejects(manage(periods,{}),/MJ/);
console.log("OK · périodes, filtres, migration, protection des notes et journaux");
