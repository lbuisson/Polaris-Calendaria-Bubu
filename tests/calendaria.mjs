import {readFileSync} from "node:fs";

import {runInNewContext} from "node:vm";
import assert from "node:assert/strict";
import {config,key} from "../core.mjs";
// Facultatif. Utiliser uniquement sa copie locale de confiance de Calendaria.
if(!process.env.CALENDARIA_DIR){
  console.log("Test du moteur ignoré. Fournir CALENDARIA_DIR pour le lancer.");
  process.exit(0);
}
const path=process.env.CALENDARIA_DIR+"/";
const m=JSON.parse(readFileSync(path+"calendaria.mjs.map"));
const src=name=>m.sourcesContent[m.sources.indexOf("../scripts/"+name+".mjs")].replaceAll("\r","");
const clean=s=>s.replace(/^import [^;]+;/gm,"").replace(/^export /gm,"");
const c=src("constants"),api=src("api");
const definitions=["CONDITION_FIELDS","CONDITION_GROUP_MODES","CONDITION_OPERATORS","MAX_NESTING_DEPTH","NOTE_VISIBILITY","DISPLAY_STYLES"].map(name=>c.match(new RegExp("const "+name+" = [^;]+;"))[0]).join("\n");
const extract=(s,start,end)=>s.slice(s.indexOf(start),s.indexOf(end,s.indexOf(start))+end.length);
const selected=definitions+"\n"+clean(src("notes/condition-engine"))+"\n"+clean(src("notes/recurrence"))+"\n"+
clean(["compareDays","isSameDay"].map(n=>extract(src("notes/date-utils"),"export function "+n+"(","\n}")).join("\n"))+"\n"+
clean(["getDefaultNoteData","sanitizeNoteData"].map(n=>extract(src("notes/note-data"),"export function "+n+"(","\n}")).join("\n"))+"\n"+
extract(api,"function toPublic(date)","\n}")+"\n"+extract(api,"function toPublicStub(stub)","\n}")+"\n"+
"const NoteManager={createNote:({noteData})=>sanitizeNoteData(noteData)}; const adapter={"+extract(api,"async createNote({","\n  },")+"};({adapter,isRecurringMatch,toPublicStub})";
const {adapter,isRecurringMatch,toPublicStub}=runInNewContext(selected,{CalendarManager:{getActiveCalendar:()=>({})},game:{user:{isGM:true},time:{components:{}}},canAddNotes:()=>true},{timeout:2000});
const D=JSON.parse(readFileSync(new URL("../chronologie.json",import.meta.url)));
let checks=0,limits=0;
for(const e of D.filter(e=>e.annual||e.date)){
 const input=config(e,567), data=await adapter.createNote(input),stub=toPublicStub({flagData:data});
 assert.equal(data.visibility,"secret");
 assert.equal(key(stub.flagData.startDate),key(input.startDate));
 if(e.endDate)assert.equal(key(stub.flagData.endDate),key(e.endDate));
 if(e.since){
  const first=await adapter.createNote(config(e,e.since-1));
  for(const year of [e.since-1,e.since]){
   assert.equal(isRecurringMatch(first,{year,month:e.annual.month-1,dayOfMonth:e.annual.day-1}),year===e.since,e.title);
   limits++;
  }
 }
 for(const y of [input.startDate.year,input.startDate.year+1]){
  for(let month=1;month<=12;month++){
   for(let day=1;day<=new Date(Date.UTC(y,month,0)).getUTCDate();day++){
    const k=key({year:y,month,day});
    const expected=e.annual?e.annual.month===month&&e.annual.day===day:k>=key(e.date)&&k<=key(e.endDate??e.date);
    const match=isRecurringMatch(data,{year:y,month:month-1,dayOfMonth:day-1});
    assert.equal(match,expected,e.title+" "+k);
    checks++;
   }
  }
 }
}
assert.equal(limits,28);
console.log("Calendaria",JSON.parse(readFileSync(path+"module.json")).version,"·",checks,"dates contrôlées et",limits,"vérifications des bornes annuelles");

// Les échéances emploient l’API publique de conversion de la version fournie.
// L’adaptateur ci-dessous simule uniquement les primitives du calendrier Foundry.
const calendar={
  years:{yearZero:0},monthsArray:Array.from({length:12},()=>({})),
  componentsToTime:d=>Date.UTC(d.year,d.month,d.dayOfMonth+1,d.hour,d.minute,d.second)/1000,
  timeToComponents(t){
    const d=new Date(t*1000);
    return {year:d.getUTCFullYear(),month:d.getUTCMonth(),dayOfMonth:d.getUTCDate()-1,hour:d.getUTCHours(),minute:d.getUTCMinutes()};
  }
};
const conversions=runInNewContext("({"+["dateToTimestamp(date)","timestampToDate(timestamp)"].map(fn=>extract(api,fn+" {","\n  },")).join("\n")+"})",
 {CalendarManager:{getActiveCalendar:()=>calendar}},{timeout:2000});
const {at,crossings}=await import("../cycles.mjs");
const monthly={state:"active",model:"droits",anchor:{year:568,month:1,day:31,hour:15,minute:12},last:-1,offset:1};
const first=at(monthly,0,conversions),next=at(monthly,1,conversions);
assert.equal(key(conversions.timestampToDate(first)),5680229);
assert.equal(key(conversions.timestampToDate(next)),5680331);
assert.equal(crossings(monthly,first-1,next,conversions).count,2);
console.log("OK · conversions Calendaria et échéances mensuelles");

// Navigation native en lecture seule. Les fenêtres sont simulées, la conversion
// de la date et le choix de la vue sont ceux de l’API officielle installée.
if(api.includes("async navigateToDate(")){
  const navigate=extract(api,"async navigateToDate(","\n  },");
  for(const [pref,mini,big,expected] of [
    ["auto",false,false,"big"],["auto",true,false,"mini"],["auto",true,true,"big"],
    ["minical",false,true,"mini"],["bigcal",true,false,"big"]
  ]){
    const calls=[];
    const widget=(id,rendered)=>({instance:{rendered},show:()=>({
      selectDate:({year,month,dayOfMonth})=>calls.push([id,year,month,dayOfMonth]),
      render:async({force})=>assert(force)
    })});
    const {navigateToDate}=runInNewContext("({"+navigate+"})",{
      CalendarManager:{getActiveCalendar:()=>({years:{yearZero:0}})},
      game:{settings:{get:()=>pref}},MODULE:{},SETTINGS:{},
      MiniCal:widget("mini",mini),BigCal:widget("big",big)
    },{timeout:2000});
    await navigateToDate(567,10,22);
    await navigateToDate(0,1,1);
    assert.deepEqual(calls,[[expected,567,9,21],[expected,0,0,0]]);
  }
  console.log("OK · navigateToDate natif, 5 choix de vue, Horn et an 0");
}
