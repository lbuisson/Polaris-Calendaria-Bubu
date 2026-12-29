import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { manage,selectEvents,interval,config,CALENDAR,inspect,inventory } from "../core.mjs";
const data=JSON.parse(readFileSync(new URL("../chronologie.json",import.meta.url)));
assert.equal(new Set(data.map(e=>e.id)).size,393);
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
const original=legacy.text.content;
legacy.text.content+="Annotations";
await manage(periods,{},undefined,"extend");assert(!legacy.system.endDate);
legacy.text.content=original;legacy.parent.pages.size=2;
await manage(periods,{},undefined,"extend");assert(!legacy.system.endDate);
legacy.parent.pages.size=1;
await manage(periods,{},undefined,"extend");assert.equal(legacy.system.endDate.day,30);
for(const target of [pages.get("1"),pages.get("1").parent]){
  target.flags={autre:{note:"Ne pas déplacer"}};
  assert.equal(inspect(periods[1],inventory()).state,"protégée");
  await manage([periods[1]],{},undefined,"remove");assert(pages.has("1"));
  delete target.flags;
}
assert.equal(pages.get("1").system.endDate.month,8);
pages.get("1").text.content="Annotations du MJ";
pages.get("2").parent.pages.size=2;
await manage(periods,{},undefined,"sync");
assert.equal(inspect(periods[1],inventory()).state,"protégée");
await manage(periods,{},undefined,"remove");
assert.equal(rows.length,3);assert.equal(pages.get("1").text.content,"Annotations du MJ");
rows.length=0;pages.clear();
const bermude=periods.find(e=>e.id==="pa0311");
const previous=await a.createNote(config({...bermude,endDate:null,source:"Hégémonie (PDF 250)"},567));
const html=previous.text.content;
previous.text.content+=" Texte du MJ";
await manage([bermude],{},undefined,"extend");assert(!previous.system.endDate);
previous.text.content=html;
await manage([bermude],{},undefined,"extend");assert.equal(previous.system.endDate.day,2);
assert.equal(previous.text.content,html);
rows.length=0;pages.clear();
const create=a.createNote;
a.createNote=async c=>{
 const p=await create(c);
 if(rows.length===1)await create(config(periods[1],567));
 return p;
};
const [result]=await Promise.all([manage(periods,{}),manage(periods,{})]);
assert.equal(rows.length,5);assert.match(result,/Conflits/);
assert.equal(inspect(periods[1],inventory()).state,"existante");
game.user.isGM=false;await assert.rejects(manage(periods,{}),/MJ/);
console.log("OK · périodes, filtres, migration, protection des notes et journaux");
