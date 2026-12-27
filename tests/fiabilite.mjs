import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {selectEvents,matchesArea,contextMonth,restrictedFeast} from "../core.mjs";
import {wires,available} from "../reseau.mjs";
import {edition} from "../vigie.mjs";
const cat=JSON.parse(readFileSync("chronologie.json")), get=id=>cat.find(e=>e.id===id);
for(const [y,n] of [[567,57],[568,58]])assert.equal(selectEvents(cat,"","annual","",y,y).length,n);
assert.equal(cat.filter(restrictedFeast).length,4);
assert(matchesArea(get("pa0191"),"Hégémonie"));
assert(!matchesArea(get("pa0191"),"République du Corail"));
assert(matchesArea(get("pa0171"),"Ligue Rouge"));
assert(contextMonth(get("pa0240"),{year:568,month:10}).includes("rouvre"));
for(const id of ["pa0392","pa0393"])assert.equal(get(id).date,null);
for(const id of ["fil1","fil4","fil14","fil27","fil28"]){
 const w=wires.find(x=>x.id===id),d={year:w.year,month:w.month,day:1};
 assert(!available(w,d,true));
 assert(!edition(cat,d,"month",{},true).some(x=>x.text===w.text));
 assert(!available(w,{...d,day:22}));
 assert(available(w,{...d,day:22},true));
}
console.log("OK · périodes de diffusion, lieux, fêtes et repères mensuels");
