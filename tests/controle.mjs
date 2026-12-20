import { readFileSync } from "node:fs";
const files = Object.fromEntries(["module.json","polaris.mjs","calendars/polaris.json","chronologie.json"].map(path => [path,readFileSync(new URL("../"+path,import.meta.url),"utf8")]));
const data = JSON.parse(files["chronologie.json"]);
const cal = JSON.parse(files["calendars/polaris.json"]);
const check = (v, msg) => { if (!v) throw Error(msg); };
check(JSON.parse(files["module.json"]).esmodules[0] === "polaris.mjs", "Module");
check(cal.years.yearZero === 0 && Object.keys(cal.days.values).length === 7, "Origine ou semaine");
const months = Object.values(cal.months.values);
check(months.length === 12 && months.reduce((t,m)=>t+m.days,0) === 365 && months[1].leapDays === 29, "Année");
check(data.length === 102 && new Set(data.map(e=>e.title)).size === 102, "Entrées");
check(data.every(e=>e.summary && e.when && e.source.startsWith("LDB1, p.")), "Références");
const notes = [];
let active, added = 0, menu;
const mock = {
  api: {
    getCalendar: () => active, getActiveCalendar: () => active, getAllNotes: () => notes,
    createNote: async note => {
      check(note.allDay && !note.openSheet && note.visibility === "secret" && !note.conditionTree, "Note");
      notes.push({calendarId:active.metadata.id, name:note.name, flagData:note});
      return note;
    }
  },
  managers: {CalendarManager: {createCustomCalendar: async (id,def) => {
    check(id === def.metadata.id, "Identifiant"); added++; return def;
  }}}
};
const code = files["polaris.mjs"].replace("import.meta.url", '"file:///polaris.mjs"').replace("new URL(path, ", "(path || ");
const factory = new Function("foundry","Hooks","game","globalThis","fetch", code + "\nreturn {installCalendar,addNotes};");
const run = factory({applications:{api:{DialogV2:class{}}}}, {once:(name,cb)=>cb()},
  {settings:{registerMenu:(id,key,opts)=>menu=opts}}, {CALENDARIA:mock}, async path=>({ok:true,json:async()=>JSON.parse(files[path])}));
check(menu.restricted && new menu.type(), "Menu MJ");
await run.installCalendar();
check(added===1 && !active, "Ajout sans activation");
active = {metadata:{id:"gregorian"}};
let blocked=false;
try { await run.addNotes(data); } catch (e) { blocked=e.message.includes("Sélectionnez"); }
check(blocked && !notes.length,"Mauvais calendrier");
active=cal;
await run.installCalendar();
check(added===1, "Calendrier déjà présent");
await run.addNotes(data);
await run.addNotes(data);
check(notes.length===6, "Double import");
check(notes.map(n=>{const d=n.flagData.startDate;return [d.year,d.month,d.day].join("-")}).join(",")==="296-2-12,357-4-6,362-6-30,469-3-26,567-6-23,567-6-23","Dates");
notes.pop();
await run.addNotes(data);
check(notes.length===6,"Reprise");
console.log("OK · 102 repères · calendrier · six notes · blocage · doublons · reprise");
