import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {readFileSync} from "node:fs";
const {JSDOM}=createRequire(import.meta.url)("jsdom");
const dom=new JSDOM("<!DOCTYPE html><body></body>");
globalThis.document=dom.window.document;
const read=path=>readFileSync(new URL("../"+path,import.meta.url),"utf8");
const manifest=JSON.parse(read("module.json")),md=read("README.md"),menus=new Map();
const modules=new Map([
  ["3ds-atlas",{version:"1.8.0",active:true}],
  ["calendaria",{version:"1.4.14",active:true}],
  [manifest.id,{...manifest,active:true}]
]);
const opened=[];
globalThis.game={modules,user:{isGM:true},settings:{menus,register:()=>{},
  registerMenu:(namespace,key,def)=>menus.set(namespace+"."+key,def)}};
globalThis.Hooks={on:()=>{},once:(name,f)=>{if(name==="init")f();}};
globalThis.foundry={utils:{isNewerVersion:(left,right)=>left.localeCompare(right,"en",{numeric:true})>0},
  applications:{api:{ApplicationV2:class{async render(){opened.push(this.constructor.name);}},DialogV2:class {
    constructor(opts){
      assert.equal(opts.content.tagName,"DIV");assert.equal(opts.content.attributes.length,0);
      this.element=document.createElement("form");
      this.element.innerHTML=opts.content.innerHTML;document.body.append(this.element);
    }
    async _onRender(){}
    async render(){opened.push(this.constructor.name);}
  }}}};
await import("../polaris.mjs");
const {manifestURL}=await import("../guide.mjs");
assert.equal(manifestURL,manifest.manifest);
assert(md.includes(manifestURL)&&md.startsWith("# "+manifest.title+" "+manifest.version));
assert.equal(md.split("https://github.com/sponsors/lbuisson").length-1,2);
if(manifest.version.startsWith("2.99.")||["3.8.90","3.8.91"].includes(manifest.version))assert(!("changelog" in manifest));
else assert.equal(manifest.changelog,manifest.url+"/releases/tag/v"+manifest.version);
const launch=async key=>{
  const menu=menus.get(manifest.id+"."+key);
  assert(menu.restricted&&md.includes(menu.label));
  const app=new menu.type();
  await app._onRender();
  return selector=>app.element.querySelector(selector);
};
const $=await launch("installation");
const press=async key=>$('[data-pc="'+key+'"]').onclick();
const state=()=>$(".pc-state").textContent;
assert($(".pc-steps").textContent.includes("Ajouter le calendrier"));
assert.equal($(".pc-url").value,manifestURL);
$(".pc-url").click();assert.equal($(".pc-url").selectionEnd,manifestURL.length);
assert.match(state(),/ne répond pas/);
assert($('[data-pc="calendar"]').disabled);
const calendar={metadata:{id:"custom-polaris"}};
let created=false,active=false;
globalThis.CALENDARIA={api:{getCalendar:id=>created&&id===calendar.metadata.id?calendar:null,
  getActiveCalendar:()=>active?calendar:null,getCurrentDateTime:()=>({year:567,month:6,day:23})}};
menus.set("calendaria.settingsPanel",{type:class{render(){opened.push("Calendaria");}}});
await press("refresh");assert.match(state(),/Calendrier absent/);
created=true;await press("refresh");assert.match(state(),/déjà créé/);
active=true;await press("refresh");assert.match(state(),/Alliance Azure actif · 23 juin 567/);
assert.equal(opened.length,0);
await press("timeline");await press("calendar");assert.deepEqual(opened,["Timeline","Calendaria"]);
modules.get("calendaria").version="1.4.12";await press("refresh");assert.match(state(),/minimale/);
modules.get("3ds-atlas").active=false;await press("refresh");assert.match(state(),/inactif/);
await press("update");
const update=await launch("updateGuide");
assert.equal($(".pc-steps").textContent,update(".pc-steps").textContent);
assert.equal(update('[data-pc="update"]').getAttribute("aria-pressed"),"true");
for(const phrase of ["Échéances → Carnet de bord","Créer une sauvegarde","2.0.0","Compléter les périodes 1.0.x","flèches circulaires"]){
  assert(update(".pc-steps").textContent.includes(phrase)&&md.includes(phrase));
}
assert.match(update(".pc-steps").textContent,/observations restent lisibles/);
await press("setup");assert.equal($(".pc-steps ol").children.length,8);
for(const label of ["Consulter une date","Chronique du jour","Voir ce jour dans Calendaria","Polaris · Ouvrir le tableau de bord"]){
  assert($(".pc-steps").textContent.includes(label)&&md.includes(label));
}
assert.equal(opened.length,2);
dom.window.close();
console.log("OK · guides MJ, dépendances, calendrier, liens, accès directs et mise à jour sans import");
