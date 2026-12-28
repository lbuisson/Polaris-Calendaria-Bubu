import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {itinerary,logEvent,sectors} from "../voyages.mjs";
const events=JSON.parse(readFileSync("chronologie.json"));
const at=(year,month,day,hour=0)=>Date.UTC(year,month-1,day,hour)/1000;
const a={timestampToDate:t=>{const d=new Date(t*1000);return {year:d.getUTCFullYear(),month:d.getUTCMonth()+1,day:d.getUTCDate(),hour:d.getUTCHours(),minute:d.getUTCMinutes()}}};
const leg={port:"Horn",miles:30,knots:12,depth:0,stop:2,sector:"pa0185"};
const start=at(567,10,19,8),p=itinerary(start,[leg,{...leg,port:"Orca",miles:12,stop:4,sector:""}],events,a);
assert.equal(p.arrival,start+330*60);assert.equal(p.sea,210);assert.equal(p.stops,360);
assert.equal(p.end-p.arrival,4*3600);
assert.match(p.rows[0].warning.title,/Horn/);assert(!p.rows[1].warning);
for(const [sector] of sectors.slice(1)){
 const e=events.find(e=>e.id===sector),ts=d=>at(d.year,d.month,d.day);
 const hit=t=>itinerary(t,[{...leg,sector}],events,a).rows[0].warning;
 assert(!hit(ts(e.date)-3*3600));assert(hit(ts(e.date)-3600));
 assert(hit(ts(e.endDate)+23*3600));assert(!hit(ts(e.endDate)+86400));
}
const leap=itinerary(at(568,2,28,23),[leg],events,a);assert.equal(a.timestampToDate(leap.arrival).day,29);
for(const bad of [{stop:-1},{depth:-1},{knots:0},{port:" "},{miles:Infinity},{sector:"?"}])assert.throws(()=>itinerary(start,[{...leg,...bad}],events,a));
let v={state:"planned",log:[]};
assert.throws(()=>logEvent(v,"resume",start,""));
for(const action of ["depart","pause","note","resume","arrive"])v=logEvent(v,action,start,"Essai");
assert.equal(v.state,"arrived");assert.equal(v.log.length,5);
assert.throws(()=>logEvent(v,"depart",start,""));
console.log("OK · 5 périodes inclusives, étapes, escales, calendrier bissextile et carnet");
