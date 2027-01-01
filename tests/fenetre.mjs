// Code Foundry lu depuis une installation locale uniquement. L’hôte de rendu et les écrans sont simulés.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";
if(!process.env.FOUNDRY){
  console.log("Contrôle natif facultatif ignoré. Fournir FOUNDRY.");
  process.exit(0);
}
const {JSDOM}=createRequire(import.meta.url)("jsdom");
const dom=new JSDOM("<!DOCTYPE html><body></body>");
const document=globalThis.document=dom.window.document;
const read=p=>readFileSync(process.env.FOUNDRY+"/"+p,"utf8");
const native=read("client/applications/api/application.mjs").replace(/^import .*$/gm,"")
  .replace("export default class ApplicationV2","class ApplicationV2");
const plain=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
const copy=x=>Array.isArray(x)?x.map(copy):plain(x)?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,copy(v)])):x;
const foundry=globalThis.foundry={utils:{deepClone:copy,isPlainObject:plain},applications:{api:{DialogV2:class{}}}};
const ApplicationV2=foundry.applications.api.ApplicationV2=runInNewContext(native+"\nApplicationV2",{
  document,foundry,getComputedStyle:dom.window.getComputedStyle,EventEmitterMixin:()=>class{},Semaphore:class{}
},{timeout:2000});
globalThis.Hooks={once(){},on(){}};
globalThis.game={user:{isGM:true},journal:[]};
globalThis.fetch=async url=>({ok:true,json:async()=>JSON.parse(readFileSync(url,"utf8"))});
const {Timeline}=await import("../polaris.mjs");
const app=new Timeline(),container=document.body;
assert(app instanceof ApplicationV2);
assert(app.options.window.resizable);
assert(app.options.window.controls.some(c=>c.action==="detach"));
assert(app.options.window.controls.some(c=>c.action==="attach"));
app._replaceHTML(await app._renderHTML(),container);
await app._onRender();
const move=container.querySelector('[data-pc="move"]');
assert(!move.hidden);
assert(container.querySelector(".pc-catalog")); // Calendrier inactif, accès à l’installation
const moves=[];
app.render=async options=>{moves.push(options.window.detached);return app;};
await move.onclick();
app.window.windowId=app.id;
app._onDetach(document,document);
assert.equal(move.textContent,"Rattacher");
await move.onclick();
app._onAttach(document,document);
assert.equal(move.textContent,"Détacher");
assert.deepEqual(moves,[true,false]);
game.user.isGM=false;
await assert.rejects(new Timeline()._renderHTML(),/MJ/);
const helpers=read("common/utils/helpers.mjs");
const fn=helpers.slice(helpers.indexOf("export function isNewerVersion(")).split("\n}")[0].replace(/^export /,"")+"\n}";
const newer=runInNewContext("Number.isNumeric=x=>Number.isFinite(Number(x));\n"+fn+"\nisNewerVersion",{},{timeout:1000});
const version=JSON.parse(readFileSync("module.json")).version;
if(/^3\.[1234]\.0$/.test(version)){
  for(let minor=0;minor<Number(version[2]);minor++)assert(newer(version,"3."+minor+".0"));
}
if(version==="3.4.0")for(const prior of ["3.3.90","3.3.91","3.3.92"])assert(newer(version,prior)&&!newer(prior,version));
if(["3.8.90","3.8.91"].includes(version)){
  assert(newer(version,"3.8.2")&&newer("3.9.0",version)&&newer("4.0.0",version));
}
if(version==="3.8.91")assert(newer(version,"3.8.90"));
if(version==="3.9.0")for(const prior of ["3.8.2","3.8.90","3.8.91"])assert(newer(version,prior)&&!newer(prior,version));
if(version==="3.0.0"){
  for(const previous of ["2.99.5","2.3.1"])assert(newer(version,previous)&&!newer(previous,version));
}
if(version.startsWith("2.99.")){
  assert(newer(version,"2.3.1"));assert(newer("3.0.0",version));
  assert(!newer("3.0.0","3.0.0-beta.4"));
}
console.log("OK · Foundry",JSON.parse(read("package.json")).version,"· ApplicationV2, commandes de fenêtre, accès MJ, ordre des versions");
dom.window.close();
