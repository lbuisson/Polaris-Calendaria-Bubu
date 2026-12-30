import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {consultRows} from "../frise.mjs";
import {chronicle,pickDay,registerConsultation,validDay,transmission} from "../jour.mjs";
import {CALENDAR} from "../core.mjs";
const events=JSON.parse(readFileSync("chronologie.json"));
const date={year:567,month:10,day:22};
const find=patch=>consultRows(events,{view:"day",...date,...patch});
for(const [year,ok] of [[0,true],[100,false],[400,true],[567,false],[568,true],[10000,false]]){
  assert.equal(validDay({year,month:2,day:29}),ok);
}
for(const day of [0,32,1.5,NaN])assert.deepEqual(find({day}),[]);
for(const [day,yes] of [[5,false],[6,true],[22,true],[23,false]]){
  assert.equal(find({day,zone:"Ligue Rouge"}).some(r=>r.id==="pa0185"),yes);
}
for(const view of ["month","day"]){
  const search=(month,zone,kind="both")=>find({query:"Valastor",view,month,zone,kind});
  assert.equal(search(10,"Hégémonie","facts").length,0);
  assert.equal(search(10,"Ligue Rouge").length,0);
  assert.equal(search(11,"Hégémonie").length,0);
  for(const [month,area] of [[10,"Hégémonie"],[11,"Ligue Rouge"]]){
    const rows=search(month,area,"wires");
    assert.equal(rows.length,1);assert.equal(rows[0].wire.id,"fil13");
    assert.equal(rows[0].fact.id,"pa0163");assert.match(rows[0].label,/jour inconnu/);
    assert.equal(search(month,"").length,1);
  }
}
assert.deepEqual(find({month:6,day:30,kind:"facts",query:"valastor"}).map(r=>r.id),["pa0163"]);
assert.equal(find({month:9,day:11,kind:"wires"}).some(r=>r.wire.id==="fil10"),false);
assert.equal(find({month:9,day:12,kind:"wires"}).some(r=>r.wire.id==="fil10"),true);
assert.equal(new Set(find({view:"all",kind:"wires"}).map(r=>r.wire.id)).size,45);
assert(!find({view:"all"}).some(r=>r.fact?.optional));
assert.match(transmission("x",[{id:"x",voided:true}]),/non vérifié/);
assert.match(transmission("x",[{id:"x",text:"<test>",to:"B"}]),/&lt;test&gt;/);
const actor={type:"vehicle",name:"Nacre",uuid:"Actor.01"};
globalThis.game={user:{isGM:true},actors:[actor],scenes:[],time:{worldTime:17}};
let calendarId=CALENDAR,called,widget,installed=0,n=0;
const a={getCurrentDateTime:()=>date,getActiveCalendar:()=>({metadata:{id:calendarId}}),
  showChronicle:opts=>{called=opts;},widgetPoints:{BIGCAL_ACTIONS:"bigcal.actions"},
  registerWidget:(id,c)=>{widget=c;installed++;return true;},showDatePicker:async()=>null};
globalThis.CALENDARIA={api:a};globalThis.ui={notifications:{warn:assert.fail}};
const open=d=>{assert.deepEqual(d,date);n++;};
game.user.isGM=false;registerConsultation(open);assert.equal(installed,0);
game.user.isGM=true;registerConsultation(open);registerConsultation(open);assert.equal(installed,1);
await widget.onClick();assert.equal(n,0);
a.showDatePicker=async opts=>opts.date;await widget.onClick();assert.equal(n,1);
assert.deepEqual(await pickDay(date),date);chronicle(date,actor.uuid);
assert.deepEqual(called.startDate,{year:567,month:9,dayOfMonth:21});
assert.deepEqual(called.endDate,called.startDate);assert.deepEqual(called.subjectFilter,[actor.uuid]);
actor.name="Renommé";chronicle(date,actor.uuid);
game.actors=[];assert.throws(()=>chronicle(date,actor.uuid),/indisponible/);
calendarId="other";assert.throws(()=>chronicle(date),/Sélectionnez/);
assert.equal(game.time.worldTime,17);
console.log("OK · 45 dépêches, Valastor, Horn, dates limites, sujets, droits, annulation et calendrier inactif");
const {deliveryScope}=await import("../jour.mjs");
const group={id:"g1",name:"Nacre"};
const data={registre2:true,groups:[group],deliveries:[{groupId:"g1",id:"fil13"},{groupId:"g2",id:"fil10"}]};
game.journal=[{ownership:{default:0},getFlag:(id,k)=>data[k]}];
assert.deepEqual(deliveryScope("Nacre").map(r=>r.id),["fil13"]);
assert.deepEqual(deliveryScope("Supprimé"),[]);
assert.equal(deliveryScope("").length,2);
