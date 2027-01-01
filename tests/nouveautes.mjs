import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";
import {versions} from "../historique.mjs";
const {JSDOM}=createRequire(import.meta.url)("jsdom");
const dom=new JSDOM("<!DOCTYPE html><body></body>");
globalThis.document=dom.window.document;
const m=JSON.parse(readFileSync("module.json","utf8")),installed={...m,active:true};
const handlers=new Map(),menus=new Map(),settings=new Map(),values=new Map(),windows=[];
let fail=false;
const queue=Symbol.for("polaris.bubu.journaux.v1");
class DialogMock extends EventTarget {
  constructor(opts){
    super();
    assert.equal(opts.content.tagName,"DIV");
    assert.equal(opts.content.attributes.length,0);
    this.options=opts;
  }
  async render({force}){
    assert(force);
    if(fail)return;
    this.rendered=true;
    windows.push(this.options.content);
    queueMicrotask(()=>this.dispatchEvent(new Event("close")));
  }
}
globalThis.foundry={applications:{api:{ApplicationV2:class{},DialogV2:DialogMock}},utils:{
  isNewerVersion:(a,b)=>a.localeCompare(b,"en",{numeric:true})>0
}};
globalThis.game={user:{id:"mj1",isGM:true},modules:new Map([[m.id,installed]]),settings:{
  register:(ns,k,def)=>settings.set(k,def),
  registerMenu:(ns,k,def)=>menus.set(k,def),
  get:(ns,k)=>values.get(game.user.id+"."+k)??settings.get(k).default,
  set:async(ns,k,v)=>values.set(game.user.id+"."+k,v)
}};
globalThis.Hooks={on:()=>{},once:(name,cb)=>handlers.set(name,[...(handlers.get(name)??[]),cb])};
const warnings=[];
globalThis.ui={notifications:{warn:message=>warnings.push(message)}};
await import("../polaris.mjs");
const fire=async key=>{for(const cb of handlers.get(key))await cb();await globalThis[queue]};
await fire("init");
assert.equal(windows.length,0);
assert.equal(settings.get("journalVu").scope,"user");
assert.equal(settings.get("journalVu").config,false);
assert.equal(menus.get("changelog").restricted,true);
assert.equal(versions[0].version,m.version);
await fire("ready");
assert.equal(windows.length,1);
const page=windows[0];
assert(page.querySelector("details[open]").textContent.includes(m.version));
assert.equal(page.querySelectorAll("details[open]").length,1);
assert(page.textContent.includes("Douze modèles"));
const verifyLink=element=>{
  if(["3.8.90","3.8.91"].includes(m.version)){
    assert.equal(element.querySelector("a"),null);
    assert.match(element.textContent,/journal local/);
  }else assert.equal(element.querySelector("a").href,m.changelog);
};
verifyLink(page);
assert.equal(values.get("mj1.journalVu"),m.version);
await fire("ready");
assert.equal(windows.length,1);
await new (menus.get("changelog").type)().render({force:true});
assert.equal(windows.length,2);
game.user={id:"player",isGM:false};
await fire("ready");
assert.equal(windows.length,2);assert(!values.has("player.journalVu"));
game.user={id:"mj2",isGM:true};
fail=true;await fire("ready");
assert(!values.has("mj2.journalVu"));fail=false;
await fire("ready");assert.equal(windows.length,3);
values.set("mj2.journalVu","2.1.0");await fire("ready");
assert(windows.at(-1).querySelectorAll("details[open]").length>=3);
values.set("mj2.journalVu","99.0.0");await fire("ready");
assert.equal(windows.length,4);
installed.active=false;values.clear();await fire("ready");assert.equal(windows.length,4);
installed.active=true;
assert.equal(warnings.length,1);
const {checkHistory,showNews}=await import("../nouveautes.mjs");
for(const invalid of [[],[versions[0],versions[0]],versions.slice(1)])assert.throws(()=>checkHistory(m.version,invalid));
assert.throws(()=>checkHistory("0.0.0"));
for(const previous of ["2.3.1","2.99.5","3.3.90","3.3.91","3.3.92",...versions.slice(1).map(x=>x.version).filter(x=>x.startsWith("3."))]){
  const before=windows.length;
  values.set("mj2.journalVu",previous);
  await fire("ready");await fire("ready");
  assert.equal(windows.length,before+1);
  assert.equal(values.get("mj2.journalVu"),m.version);
  assert.equal(windows.at(-1).querySelectorAll("details[open]").length,versions.filter(x=>foundry.utils.isNewerVersion(x.version,previous)).length);
  verifyLink(windows.at(-1));
}
let release;
globalThis[queue]=new Promise(resolve=>{release=resolve});
const shared=Symbol.for("bubu.foundry.changelog.queue");
let endStation;globalThis[shared]=new Promise(resolve=>{endStation=resolve});
const other=Object.assign(new EventTarget(),{rendered:true,title:"Polaris · Journal des modifications"});
foundry.applications.instances=new Map([["legacy",other]]);
values.set("mj2.journalVu","2.3.1");
const before=windows.length;
showNews();
await new Promise(r=>setImmediate(r));assert.equal(windows.length,before);
release();await new Promise(r=>setImmediate(r));assert.equal(windows.length,before);
assert.equal(globalThis[shared],globalThis[queue]);
endStation();await new Promise(r=>setImmediate(r));assert.equal(windows.length,before);
other.dispatchEvent(new Event("close"));
await globalThis[queue];
assert.equal(windows.length,before+1);
assert.equal(warnings.length,1);
console.log("OK · passage depuis la stable et la RC, historique, file partagée et ancien journal");
// Les Dés réservent la file commune à setup puis lisent leur file à la
// microtâche suivant ready. Le Bol et Station s'inscrivent sur la file commune.
foundry.applications.instances.clear();
game.modules.set("Polaris-Dices-Bubu",{active:true});
for(const companion of ["polaris-premier-quart","polaris-station"]){
  game.modules.set(companion,{active:true});
  for(const order of ["DCA","DAC","CDA","CAD","ADC","ACD"]){
    delete globalThis[queue];
    let unblock,closeDice,finished=false;
    const diceClosed=new Promise(resolve=>{closeDice=resolve});
    globalThis[shared]=new Promise(resolve=>{unblock=resolve});
    const count=windows.length;
    values.set("mj2.journalVu","3.7.2");
    for(const id of order){
      if(id==="D"){
        globalThis[queue]=Promise.resolve(globalThis[queue]).then(()=>diceClosed);
        queueMicrotask(()=>Promise.resolve(globalThis[queue]).then(unblock,unblock));
      }
      if(id==="C")showNews();
      if(id==="A")globalThis[shared]=globalThis[shared].then(()=>{
        assert.equal(windows.length,count+Number(order.indexOf("C")<order.indexOf("A")));
      });
    }
    const end=Promise.all([globalThis[queue],globalThis[shared]]).then(()=>{finished=true});
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(windows.length,count);
    assert.equal(values.get("mj2.journalVu"),"3.7.2");
    closeDice();
    await new Promise(resolve=>setImmediate(resolve));
    assert(finished,companion+" · attente circulaire "+order);
    await end;
    assert.equal(windows.length,count+1);
    assert.equal(values.get("mj2.journalVu"),m.version);
  }
  game.modules.delete(companion);
}
// Station 1.2.4 peut prendre la main entre le début et la fin de la
// fermeture des Dés. Son titre est indépendant du nom de la gamme.
game.modules.set("polaris-station",{active:true});
for(const rendered of [true,false]){
  const station=Object.assign(new EventTarget(),{id:"polaris-station-journal",
    title:"Station abyssale · Journal des modifications",rendered,element:{isConnected:true}});
  foundry.applications.instances.set(station.id,station);
  const count=windows.length;
  values.set("mj2.journalVu","3.8.0");
  showNews();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(windows.length,count,"Station doit rester seule pendant la transition");
  foundry.applications.instances.delete(station.id);
  station.dispatchEvent(new Event("close"));
  await globalThis[shared];
  assert.equal(windows.length,count+1);
}
game.modules.delete("polaris-station");
game.modules.delete("Polaris-Dices-Bubu");
assert.equal(warnings.length,1);
console.log("OK · Dés avec le Bol ou Station, 12 ordres de démarrage");
// Facultatif. Exécuter le rendu réel de DialogV2 avec les primitives de fenêtre simulées.
if(process.env.FOUNDRY){
  const source=readFileSync(process.env.FOUNDRY+"/client/applications/api/dialog.mjs","utf8")
    .replace(/^import .*$/gm,"").replace("export default class DialogV2","class DialogV2");
  const Base=class {
    _initializeApplicationOptions(opts){return {...opts,actions:{}}}
  };
  const Real=runInNewContext(source+"\nDialogV2",{ApplicationV2:Base,document,foundry:{
    utils:{getType:()=>"HTMLElement"}},_loc:s=>s,game:{i18n:{localize:s=>s}}},{timeout:2000});
  const real=new Real();
  real.options=real._initializeApplicationOptions(new (menus.get("changelog").type)().options);
  const form=await real._renderHTML();
  assert(form.querySelector(".dialog-content .pc-notes details[open]"));
  assert(form.querySelector("button[data-action=dismiss]"));
  console.log("OK · rendu DialogV2 de Foundry installé");
}
dom.window.close();
console.log("OK · première ouverture, versions sautées, relecture, rôles, deux MJ et retour arrière");
