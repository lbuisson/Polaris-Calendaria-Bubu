import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const manifest = JSON.parse(read("module.json"));
const cal = JSON.parse(read("calendars/polaris.json"));
const data = JSON.parse(read("chronologie.json"));
assert.equal(manifest.id, "polaris-calendaria");
assert.equal(manifest.title, "Polaris-Calendaria-Bubu");
assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
assert.equal(manifest.url, "https://github.com/lbuisson/Polaris-Calendaria-Bubu");
assert.equal(cal.id, "custom-polaris");
assert.equal(cal.metadata.id, cal.id);
assert.equal(manifest.manifest, manifest.url + "/releases/latest/download/module.json");
if(manifest.version.startsWith("2.99.")||["3.8.90","3.8.91"].includes(manifest.version))assert(!("download" in manifest));
else assert.equal(manifest.download, manifest.url + "/releases/download/v" + manifest.version + "/" + manifest.id + "-" + manifest.version + ".zip");
assert.equal(cal.years.yearZero, 0);
assert.equal(Object.keys(cal.days.values).length, 7);
const months = Object.values(cal.months.values);
assert.equal(months.reduce((sum,m)=>sum+m.days,0),365);
assert.equal(months[1].leapDays,29);
assert.equal(data.length,393);
assert.equal(new Set(data.map(e=>e.title)).size,data.length);
const annual = data.filter(e=>e.annual);
const dated = data.filter(e=>e.date);
assert.equal(annual.length,58);
assert.equal(dated.length,112);
assert.equal(data.filter(e=>e.optional).length,4);
for (const e of data) {
  assert.ok(e.title && e.source && e.when && e.summary);
  const d=e.date??e.annual;
  if (!d) continue;
  assert.ok(d.month>=1 && d.month<=12 && d.day>=1 && d.day<=months[d.month-1].days);
  if(e.date) assert.ok(d.year>=250 && d.year<=570);
}
const notes=[];
let active, added=0, menu;
const mock={
  api:{
    getCalendar:()=>active, getActiveCalendar:()=>active, getAllNotes:()=>[...notes],
    getCurrentDateTime:()=>({year:568}),
    createNote:async n=>{
      assert.equal(n.visibility,"secret");
      assert.ok(n.allDay && !n.openSheet);
      notes.push({calendarId:active.metadata.id,name:n.name,flagData:n});
      return n;
    }
  },
  managers:{CalendarManager:{createCustomCalendar:async (id,def)=>{
    assert.equal(id,def.metadata.id); added++; return def;
  }}}
};
// Run only in a dedicated Node process. The Foundry globals below are test doubles.
const saved = Object.getOwnPropertyDescriptors(globalThis);
const mocks = {
 foundry:{applications:{api:{ApplicationV2:class{},DialogV2:class{}}}},
 Hooks:{once:(name,cb)=>{if(name==="init")cb();},on:()=>{}},
 game:{user:{isGM:true},settings:{register:()=>{},registerMenu:(id,k,opts)=>{assert.equal(id,manifest.id); menu=opts;}}},
 CALENDARIA:mock,
 fetch:async url=>({ok:true,json:async()=>JSON.parse(readFileSync(url,"utf8"))}),
 document:{createElement:()=>({})}
};
try {
 Object.assign(globalThis,mocks);
 const run=await import("../polaris.mjs");
 assert.ok(menu.restricted && new menu.type());
 await run.installCalendar();
 assert.equal(added,1);
 assert.ok(!active);
 active={metadata:{id:"gregorian"}};
 await assert.rejects(run.addNotes(data,{}), /Sélectionnez/);
 assert.equal(notes.length,0);
 active=cal;
 await run.installCalendar();
 assert.equal(added,1);
 const select=(kind,q="",nation="")=>run.selectEvents(data,q,kind,nation);
 assert.equal(select("history").length,331);
 assert.equal(select("day").length,112);
 assert.equal(select("other").length,219);
 assert.equal(select("all").length,393);
 assert.equal(select("optional").length,4);
 assert.equal(select("day","23 juin 567").length,2);
 assert.equal(select("annual","","Hégémonie").length,15);
 assert.ok(select("history","equinoxe").length>10);
 const legacy=dated.filter(e=>["12 février 296","6 avril 357","30 juin 362","26 mars 469","23 juin 567"].includes(e.when));
 assert.equal(legacy.length,6);
 await run.addNotes(legacy,{});
 await run.addNotes(select("history"),{},()=>notes.length===24);
 assert.equal(notes.length,24);
 await run.addNotes(select("history"),{});
 await run.addNotes(select("history"),{});
 assert.equal(notes.length,112);
 assert.equal(notes.filter(n=>n.flagData.conditionTree).length,5);
 assert(notes.every(n=>!n.flagData.conditionTree||n.flagData.endDate));
 await run.addNotes(select("annual","","Hégémonie"),{});
 assert.equal(notes.length,127);
 await run.addNotes(annual,{});
 await run.addNotes(annual,{});
 assert.equal(notes.length,170);
 for(const n of notes.slice(112)){
  const {startDate,conditionTree}=n.flagData;
  assert.equal(startDate.year,568);
  assert.equal(conditionTree.mode,"and");
  assert.deepEqual(conditionTree.children.map(c=>[c.field,c.value]),[["month",startDate.month],["day",startDate.day]]);
 }
 console.log("OK · 393 entrées · reprise, migration et import répété · 112 dates et 58 fêtes");
} finally {
 for(const k of Object.keys(mocks)){
   if(saved[k])Object.defineProperty(globalThis,k,saved[k]);
   else delete globalThis[k];
 }
}
