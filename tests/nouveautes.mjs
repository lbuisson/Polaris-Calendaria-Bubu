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
class DialogMock {
  constructor(opts){
    assert.equal(opts.content.tagName,"DIV");
    assert.equal(opts.content.attributes.length,0);
    this.options=opts;
  }
  async render({force}){
    assert(force);
    if(fail)return;
    this.rendered=true;
    windows.push(this.options.content);
  }
}
globalThis.foundry={applications:{api:{DialogV2:DialogMock}},utils:{
  isNewerVersion:(a,b)=>a.localeCompare(b,"en",{numeric:true})>0
}};
globalThis.game={user:{id:"mj1",isGM:true},modules:new Map([[m.id,installed]]),settings:{
  register:(ns,k,def)=>settings.set(k,def),
  registerMenu:(ns,k,def)=>menus.set(k,def),
  get:(ns,k)=>values.get(game.user.id+"."+k)??settings.get(k).default,
  set:async(ns,k,v)=>values.set(game.user.id+"."+k,v)
}};
globalThis.Hooks={on:()=>{},once:(name,cb)=>handlers.set(name,[...(handlers.get(name)??[]),cb])};
globalThis.ui={notifications:{warn:message=>assert.fail(message)}};
await import("../polaris.mjs");
const fire=async key=>{for(const cb of handlers.get(key))await cb()};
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
assert([...page.querySelectorAll("details[open]")].some(d=>d.textContent.includes("Douze modèles")));
assert.equal(page.querySelector("a").href,m.changelog);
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
