// Dépendance de développement facultative : jsdom 26, jamais installée dans Foundry.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {readFileSync} from "node:fs";
import {duration} from "../liaisons.mjs";
const {JSDOM}=createRequire(import.meta.url)("jsdom");
const dom=new JSDOM("<!DOCTYPE html><body></body>");
globalThis.document=dom.window.document;
globalThis.fetch=async url=>({ok:true,json:async()=>JSON.parse(readFileSync(url,"utf8"))});
const confirm=[],sent=[],notes=[],pages=new Map(),settings=new Map(),listeners={};
const gm={id:"gm",isGM:true,name:"MJ"},pj={uuid:"Actor.pj",name:"PJ",type:"character",system:{biography:{originNation:"Amazonia"}}};
const users=[gm,{id:"a",name:"A",character:pj},{id:"b",name:"B"}];users.activeGM=gm;
const scene={documentName:"Scene",name:"Pont",uuid:"Scene.station",getFlag:()=>({level:"N1"})};
globalThis.game={user:gm,actors:[pj,{uuid:"Actor.ship",type:"vehicle",name:"Navire",system:{vehicleInfo:{speed:"12"}}}],users,scenes:[scene],
 messages:[],settings:{register:(m,k,o)=>settings.set(k,o.default),registerMenu:()=>{},get:(m,k)=>settings.get(k),set:(m,k,v)=>settings.set(k,v)}};
game.journal=[];
globalThis.JournalEntry={create:async opts=>{
 const doc={...opts,getFlag(m,k){return this.flags[m]?.[k]},async setFlag(m,k,v){this.flags[m][k]=v;return this;}};
 game.journal.push(doc);return doc;
}};
const startup={};
globalThis.Hooks={once:(k,f)=>k==="init"?f():(startup[k]??=[]).push(f),on:(k,f)=>listeners[k]=f};
globalThis.ChatMessage={create:async r=>{sent.push(r);return r;}};
globalThis.ui={notifications:{error:t=>{throw Error(t);}}};
const detached=new JSDOM("<!DOCTYPE html><body></body>");
class ApplicationMock{
 constructor(options){
   this.options=options;this.window={};this.element=document.createElement("section");document.body.append(this.element);
 }
 async render(){this._replaceHTML(await this._renderHTML(),this.element);await this._onRender();}
 async _onRender(){} _onDetach(){} _onAttach(){} _onClose(){}
 async detachWindow(){this.window.windowId=this.options.id;detached.window.document.body.append(this.element);this._onDetach();}
 async attachWindow(){this.window.windowId=null;document.body.append(this.element);this._onAttach();}
}
let accept=true;
globalThis.foundry={applications:{instances:new Map(),api:{ApplicationV2:ApplicationMock,DialogV2:class{
 static async confirm(opts){confirm.push(opts);return accept;}
}}}};
const d={year:567,month:9,day:12,hour:15,minute:0};
const a={getCurrentDateTime:()=>d,getActiveCalendar:()=>({metadata:{id:"custom-polaris"}}),
 getAllNotes:()=>notes,getNoteDocument:id=>pages.get(id),
 dateToTimestamp:x=>Date.UTC(x.year,x.month-1,x.day,x.hour??0,x.minute??0)/1000,
 timestampToDate:t=>{const x=new Date(t*1000);return {year:x.getUTCFullYear(),month:x.getUTCMonth()+1,day:x.getUTCDate(),hour:x.getUTCHours(),minute:x.getUTCMinutes()};},
 addDays:(x,n)=>a.timestampToDate(a.dateToTimestamp(x)+86400*n),
 async createNote(c){const id=String(notes.length),flags={};const page={id,uuid:"page."+id,
  getFlag:(m,k)=>flags[k],setFlag:async(m,k,v)=>flags[k]=v,parent:{pages:{size:1},getFlag:()=>true}};
  pages.set(id,page);notes.push({id,calendarId:"custom-polaris",name:c.name,flagData:c});return page;}
};
globalThis.CALENDARIA={api:a};
const {Timeline}=await import("../polaris.mjs");
const dialog=new Timeline();foundry.applications.instances.set(dialog.options.id,dialog);await dialog.render();
const $=s=>dialog.element.querySelector(s),all=s=>[...dialog.element.querySelectorAll(s)];
const go=async id=>$(`[data-pc="${id}"]`).onclick();
const choose=(s,v)=>{const el=$(s);el.value=v;return (el.onchange??el.oninput)();};
assert.equal(all("nav button").length,5);
assert($(".pc-hero"));assert($(".pc-date").textContent.includes("12 septembre 567"));
await go("move");assert.equal(dialog.element.ownerDocument,detached.window.document);
assert.equal($('[data-pc="move"]').textContent,"Rattacher");
accept=false;await go("day");accept=true;
assert.equal(confirm.at(-1).renderOptions.window.windowId,dialog.options.id);
assert(confirm.at(-1).content.includes("13 septembre 567"));
await go("move");assert.equal(dialog.element.ownerDocument,document);
await go("1");choose(".kind","range");await go("all");await go("preview");
assert.equal(notes.length,5);assert(notes.every(n=>n.flagData.endDate));
assert($(".pc-detail").textContent.includes("PDF"));
choose(".kind","all");choose('input[type="search"]',"Oursa");
assert($(".pc-detail").textContent.includes("Oursa"));
await go("frise");$(".fq").value="Valastor";$(".fq").dispatchEvent(new dom.window.Event("input",{bubbles:true}));
assert($(".pc-axis+.pc-detail").textContent.includes("novembre 567"));
assert.equal($(".pc-axis button").getAttribute("aria-pressed"),"true");
await go("catalog");assert($(".pc-detail").textContent.includes("Oursa"));
await go("0");await go("1");
assert.equal($('input[type="search"]').value,"Oursa");
assert.equal($(".kind").value,"all");
await go("2");choose(".wire","fil10");choose(".audience","region");await go("send");
assert.deepEqual(sent[0].whisper,["gm","a"]);assert(!sent[0].content.includes("confirmées"));
await go("4");choose(".kind","sea");choose(".zone","Amazonia");await go("draw");
assert.equal(all(".pc-scroll input:checked").length,1);await go("share");assert.deepEqual(sent[1].whisper,["gm"]);
await go("3");choose(".subject","Actor.ship");choose(".type","Voyage");$(".port").value=scene.uuid;
$(".miles").value=30;$(".knots").value=12;await go("sail");
assert.equal($(".hour").value,"17:30");assert.equal(duration(30,12),150);
await go("save");assert.deepEqual(notes.at(-1).flagData.subjects,["Actor.ship","Scene.station"]);
assert.equal(notes.at(-1).flagData.visibility,"secret");
choose(".type","Anniversaire");choose(".subject",pj.uuid);$(".year").value=545;await go("save");
assert($(".pc-scroll").textContent.includes("22 ans"));
await go("paper");$(".pc-scroll input").checked=true;await go("issue");
assert.deepEqual(sent.at(-1).whisper,["gm"]);assert(!sent.at(-1).content.includes("PDF"));
settings.set("alerts",true);
const t=a.dateToTimestamp(d);
game.messages.some=fn=>sent.some(m=>fn({getFlag:(module,k)=>m.flags?.[module]?.[k]}));
const oldCount=sent.length;
await listeners.updateWorldTime(t,86400);
await new Promise(r=>setImmediate(r));
assert.equal(sent.length,oldCount+1);
assert.deepEqual(sent.at(-1).whisper,["gm"]);
game.messages.some=()=>false;
await listeners.updateWorldTime(t,86400);
await new Promise(r=>setImmediate(r));
assert.equal(sent.length,oldCount+1);
assert.equal(game.journal.length,1);assert.equal(game.journal[0].ownership.default,0);
Object.assign(d,{year:568,month:10,day:25});
await go("2");
$(".place").value="Groupe A · Nazca";$(".basin").value="Ligue Rouge";
$(".members input").checked=true;await go("saveGroup");choose(".wire","seyar");
assert($('[data-pc="send"]').disabled);
assert.equal($(".pc-port").value,"g:Groupe A · Nazca");
const original=$("textarea").value;
$("textarea").value="Seyar · essai <b> & @UUID[test]";$("textarea").oninput();
await go("1");await go("2");
assert($("textarea").value.includes("essai"));
await go("move");await go("paper");await go("wireTab");
assert($("textarea").value.includes("essai"));await go("move");
await choose(".pc-port","z:Ligue Rouge");choose(".wire","seyar");
assert.equal($("textarea").value,original);assert.equal($(".audience").value,"secret");
await choose(".pc-port","g:Groupe A · Nazca");choose(".wire","seyar");
assert($("textarea").value.includes("essai"));
$(".unlock").checked=true;$(".unlock").onchange();choose(".audience","group");
accept=false;const total=sent.length;await go("send");accept=true;
assert.equal(total,sent.length);assert(!confirm.at(-1).content.includes("septembre"));
assert(!confirm.at(-1).content.includes("@UUID"));assert(confirm.at(-1).content.includes("&lt;b&gt;"));
await go("send");assert.deepEqual(sent.at(-1).whisper,["gm","a"]);
assert(!sent.at(-1).content.includes("septembre"));
assert(confirm.at(-1).content.includes(sent.at(-1).content));
assert.equal($(".audience").value,"secret");
assert(!$(".targets input:checked"));
await go("paper");assert($(".history").textContent.includes("Seyar"));
assert($(".history").textContent.includes("Nazca"));
await go("0");
choose(".pc-received select","a");assert($(".pc-sent").textContent.includes("essai"));assert(!$(".pc-sent").textContent.includes("septembre"));
choose(".pc-received select","b");assert(!$(".pc-sent").textContent.includes("essai"));
await go("4");
assert($(".briefing").textContent.includes("Seyar"));
choose(".zone","Amazonia");choose(".kind","days");
assert.equal(all(".pc-scroll input").length,0);
$(".reveal").checked=true;$(".reveal").onchange();
assert.equal(all(".pc-scroll input").length,4);
$(".pc-scroll input").checked=true;
choose(".audience","public");
const priorConfirm=confirm.length;
await go("share");
assert.equal(confirm.length,priorConfirm+2);
assert(!sent.at(-1).content.includes("Secret MJ"));
Object.assign(d,{year:567,month:9,day:12});
await go("3");
choose(".pattern","quart");await go("begin");
assert($(".cycleList").textContent.includes("21:00"));
await go("pause0");assert($(".cycleList").textContent.includes("En pause"));
await go("pause0");
const initial=sent.length;
settings.set("alerts",false);
const jump=async (t,delta)=>{await listeners.updateWorldTime(t,delta);await new Promise(r=>setImmediate(r));};
await jump(t+86400,86400);
assert.equal(sent.length,initial+1);
assert(sent.at(-1).content.includes("4 occurrences"));
assert.deepEqual(sent.at(-1).whisper,["gm"]);
await jump(t,-86400);await jump(t+86400,86400);
assert.equal(sent.length,initial+1);
await go("end0");await jump(t+2*86400,86400);
assert.equal(sent.length,initial+1);
choose(".pattern","cerbere");await go("begin");
await jump(t+600,600);await jump(t+600,600);
assert.equal(sent.length,initial+2);
assert(sent.at(-1).content.includes("Cerbère"));
assert.equal(game.journal[0].getFlag("polaris-calendaria","cycles")[1].state,"done");
choose(".pattern","sejour");$(".lead").value=24;
$(".pc-group").value="Groupe A · Nazca";await go("begin");
assert($(".cycleList").textContent.includes("Groupe A"));
const saved=()=>game.journal[0].getFlag("polaris-calendaria","cycles").at(-1);
assert.equal(saved().days,15);assert.equal(saved().lead,86400);
const countEarly=sent.length;await jump(t+14*86400,86400);
assert.equal(sent.length,countEarly+1);assert.match(sent.at(-1).content,/Préavis/);
assert.deepEqual(sent.at(-1).whisper,["gm"]);
await jump(t+14*86400,86400);assert.equal(sent.length,countEarly+1);
await go("shift0");assert.equal(saved().anchor.day,13);await go("end0");
choose(".pattern","concession");await go("begin");
assert($(".cycleList").textContent.includes("Délai indicatif"));assert(!$('[data-pc="shift0"]'));
await go("end0");
const {clock}=await import("../vigie.mjs");
settings.set("clock",true);
const calendar=globalThis.CALENDARIA;
globalThis.CALENDARIA=undefined;
for(const f of startup.ready)await f();
assert(!document.getElementById("pc-clock"));
globalThis.CALENDARIA=calendar;
for(const f of startup["calendaria.ready"])await f();
assert.equal(document.querySelectorAll("#pc-clock").length,1);
assert(document.getElementById("pc-clock").textContent.includes("Navire"));
clock();assert.equal(document.querySelectorAll("#pc-clock").length,1);
settings.set("compact",true);clock();
assert(!document.querySelector("#pc-clock [data-pc=board]"));
assert(document.querySelector("#pc-clock .pc-grip").textContent.includes("567"));
settings.set("compact",false);
settings.set("clockFrame",{left:100,top:50,width:260});clock();
assert.equal(document.getElementById("pc-clock").style.width,"260px");
assert.equal(document.getElementById("pc-clock").style.left,"100px");
game.user=users[1];clock();assert(!document.getElementById("pc-clock").textContent.includes("Navire"));
assert(!document.querySelector("#pc-clock [data-pc=h]"));
console.log("OK · 5 onglets, voyage, station, anniversaire, gazette, horloge MJ/joueur et messages ciblés");
detached.window.close();dom.window.close();
