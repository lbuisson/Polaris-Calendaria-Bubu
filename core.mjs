export const MODULE = "polaris-calendaria", CALENDAR = "custom-polaris";
export const api = () => globalThis.CALENDARIA?.api;
export const esc = s => String(s ?? "").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
export const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
export const months="janvier février mars avril mai juin juillet août septembre octobre novembre décembre".split(" ");
export const fmt = d => d ? `${d.day===1?"1er":d.day} ${months[d.month-1]} ${d.year??""}`.trim() : "";
export const key = d => (d.year*100+d.month)*100+d.day;
export const pad = n => String(n).padStart(2,"0");
export const active = () => api()?.getActiveCalendar()?.metadata?.id===CALENDAR;
export function primary(){
  if(!game.user?.isGM)return false;
  const a=api();
  if(typeof a?.isPrimaryGM==="function")return a.isPrimaryGM()===true;
  return !game.users?.activeGM||game.users.activeGM.id===game.user.id;
}
export function consult() {
  if(!game.user.isGM || !active()) throw Error("Sélectionnez Polaris — Alliance Azure dans Calendaria avec un compte MJ.");
  return api();
}
export function check() {
  consult();
  if(!primary())throw Error("Utilisez le MJ principal de Calendaria (à défaut, le MJ actif de Foundry).");
  return api();
}
export async function readJSON(path) {
  const r=await fetch(new URL(path,import.meta.url),{cache:"no-cache"});
  if(!r.ok) throw Error("Lecture impossible de "+path);
  return r.json();
}
export const options = (pairs,sel) => pairs.map(([v,t])=>`<option value="${esc(v)}" ${v===sel?'selected':''}>${esc(t)}</option>`).join("");
export const btn = (id,name,cls="") => `<button type="button" class="${cls}" data-pc="${id}">${esc(name)}</button>`;
export const confirm = (title,msg) => foundry.applications.api.DialogV2.confirm({renderOptions:dialogOptions(),window:{title},content:`<div style="max-height:46vh;overflow:auto;white-space:pre-line"><p>${esc(msg)}</p></div>`,yes:{label:"Confirmer"},no:{label:"Annuler",default:true},rejectClose:false});
export function interval(e) {
  if(e.annual)return [e.since??0,Infinity];
  if(e.date)return [e.date.year,(e.endDate??e.date).year];
  if(e.when.startsWith("Avant"))return [-Infinity,-1];
  if(e.when.includes("IIe siècle"))return [101,200];
  const y=e.when.match(/\d+/g)?.map(Number);
  return y?[y[0],y.at(-1)]:null;
}
export const areas = {
  "Hégémonie":/hegemon|keryss|hatteras|patriarches|viramis/,
  "Ligue Rouge":/ligue|nazca|pacifia|parasema|leis\b|falklands/,
  "République du Corail":/corail|corallien|azuria/,
  "Alliance Polaire":/alliance polaire|polaire|primarque/,
  "Union Méditerranéenne":/mediterran|maisons marchandes/,
  "Amazonia":/amazoni|rodhia|rodhe/,
  "Équinoxe":/equinoxe|rockhall|trident/,
  "Stations indépendantes":/independant|phaleone|fuego liberdad/,
  "Pirates":/pirate|raljik/, "Foreurs":/foreur/,
  "Organisations et factions":/culte|trident|prisme|soleil noir|fraternite|o\.e\.s\.m|enclave de fer|cortex|secnet/
};
// Compléments éditoriaux par identifiant. Le titre d’un ouvrage ne localise pas un fait.
const localities={
 "Hégémonie":[155,173,187,191,202,206,212,214,261,274,294,311],
 "Ligue Rouge":[156,184,185,213,218,231,237,244,249,254,255,262,263,310,314,331,332],
 "République du Corail":[10,13,27,144,203,252,297,315],
 "Alliance Polaire":[75,80,83,130,233,268,269,274,275,281,283,284,316,392,393],
 "Union Méditerranéenne":[93,114,201,217,221,225,228,242,259,270,277,285],
 "Amazonia":[229,253,278],
 "Équinoxe":[297,301,303,304]
};
export function matchesArea(e,area){
  if(!area)return true;
  if(e.annual)return e.nation===area;
  const id=Number(e.id.slice(2));
  if(area==="République du Corail"&&id===279)return false;
  return localities[area]?.includes(id)||!!areas[area]?.test(norm(e.title+" "+e.summary));
}
export function contextMonth(e,d){
  if(!d||e.date||e.annual||e.optional)return "";
  const related=e.also?.find(x=>x.month===d.month&&x.year===d.year);
  return related?.text??(norm(e.when)===norm(months[d.month-1]+" "+d.year)?e.summary:"");
}
export const restrictedFeast=e=>!!e.annual&&e.nation==="Amazonia";
export function selectEvents(events,query="",kind="history",nation="",from=null,to=null,area="") {
  const q=norm(query.trim());
  return events.filter(e=>{
    if(kind==="day"&&!e.date || kind==="other"&&(e.date||e.annual) ||
      kind==="annual"&&(!e.annual||(nation&&e.nation!==nation)) ||
      kind==="optional"&&!e.optional || !["optional","all"].includes(kind)&&e.optional ||
      kind==="history"&&e.annual || kind==="range"&&!e.endDate) return false;
    if(from!=null || to!=null){
      const span=interval(e);
      if(!span || span[1]<(from??-Infinity) || span[0]>(to??Infinity))return false;
    }
    const text=norm([e.when,e.title,e.summary,e.source,fmt(e.endDate)].join(" "));
    return text.includes(q)&&matchesArea(e,area);
  });
}
// Calendaria 1.4.14 checks only the start day in isRecurringMatch without a tree.
// Restrict every branch to its historical year so ranges never repeat.
export function spanRule(start,end){
  const children=[], rule=(field,op,value)=>({type:"condition",field,op,value});
  for(let i=start.year*12+start.month-1;i<=end.year*12+end.month-1;i++){
    const year=Math.floor(i/12),month=i%12+1;
    const tests=[rule("year","==",year),rule("month","==",month)];
    if(year===start.year&&month===start.month)tests.push(rule("day",">=",start.day));
    if(year===end.year&&month===end.month)tests.push(rule("day","<=",end.day));
    children.push({type:"group",mode:"and",children:tests});
  }
  return {type:"group",mode:"or",children};
}
export function config(e,year) {
  const d=e.annual, startDate=d?{...d,year:Math.max(year,e.since??year)}:e.date;
  return {name:e.title,startDate,...(e.endDate?{endDate:e.endDate}:{}),
    conditionTree:d?{type:"group",mode:"and",children:["month","day"].map(field=>({type:"condition",field,op:"==",value:d[field]}))}:e.endDate?spanRule(e.date,e.endDate):null,
    allDay:true,visibility:"secret",reminderType:"none",openSheet:false,
    color:d?"#ba8732":"#138796",icon:d?"fas fa-calendar-days":"fas fa-anchor",
    content:"<p>"+esc(e.summary)+"</p><p><em>Polaris 3.1 · "+esc(e.source)+"</em></p>"};
}
function same(note,e) {
  const d=note.flagData?.startDate, date=e.date??e.annual;
  return note.name===e.title&&d?.month===date.month&&d.day===date.day&&
    (e.annual?!!note.flagData.conditionTree:d.year===date.year);
}
// Compare the stored page, rather than the input HTML which Foundry can normalise.
function stamp(page) {
  const j=page.parent;
  return JSON.stringify([page.name,page.text?.content,page.system?.toObject?.()??page.system,j?.name,j?.ownership]);
}
export function inventory(a=api()) {
  return (a?.getAllNotes?.()??[]).filter(n=>n.calendarId===CALENDAR).map(n=>{
    const page=a.getNoteDocument?.(n.id);
    return {n,page,mark:page?.getFlag?.(MODULE,"origin")};
  });
}
// Lors du retrait d’une note dédiée, Calendaria supprime aussi son journal.
function plain(page){
  const journal=page?.parent;
  if(!journal||journal.pages?.size!==1||journal.getFlag?.("calendaria","isCalendarNote")!==true)return false;
  if(journal.name&&journal.name!==page.name)return false;
  for(const doc of [page,journal]){
    for(const [scope,data] of Object.entries(doc.flags??{})){
      if(scope==="calendaria")continue;
      if(doc===page&&scope===MODULE&&Object.keys(data??{}).every(k=>k==="origin"))continue;
      return false;
    }
  }
  return !page.categories?.size&&!page.categories?.length&&!journal.categories?.size;
}
function extra(page){
  return JSON.stringify([page.ownership,page.sort,page.parent.folder?.id??page.parent.folder,page.parent.sort,
    page.flags?.calendaria,page.parent.flags?.calendaria,page.title,page.image,page.src]);
}
export function extendible(e,r){
  const row=r.legacy;
  if(!e.endDate||!row||row.mark||!plain(row.page))return false;
  const d=row.n.flagData;
  return !d.endDate&&!d.hasDuration&&!d.conditionTree&&d.allDay&&d.visibility==="secret"&&
    row.page.text?.content===config(e,e.date.year).content;
}
export function inspect(e,rows) {
  const owned=rows.filter(r=>r.mark?.id===e.id);
  const old=rows.filter(r=>same(r.n,e));
  if(!owned.length)return {state:old.length?"existante":"nouvelle",legacy:old.length===1?old[0]:null};
  const {n,page,mark}=owned[0];
  const safe=owned.length===1&&!old.some(r=>r.n.id!==n.id)&&mark.page===page.uuid&&mark.stamp===stamp(page)
    &&plain(page)&&(!mark.extra||mark.extra===extra(page));
  return {state:safe?"gérée":"protégée",page,n,safe};
}
async function track(page,e) {
  check();
  if(page?.setFlag && page.uuid) await page.setFlag(MODULE,"origin",{id:e.id,page:page.uuid,stamp:stamp(page),extra:extra(page)});
}
let imports=Promise.resolve();
export function manage(events,status,stopped=()=>false,mode="add"){
  const task=imports.then(()=>applyBatch(events,status,stopped,mode));
  imports=task.catch(()=>{});
  return task;
}
async function applyBatch(events,status,stopped,mode) {
  const a=check(), year=a.getCurrentDateTime().year, rows=inventory(a);
  let done=0,skip=0;
  const conflicts=[];
  for(const e of events) {
    if(stopped())break;
    if(check()!==a)throw Error("Calendaria a changé. Reprenez la prévisualisation.");
    if(!e.annual&&!e.date){skip++;continue;}
    const r=inspect(e,rows);
    status.textContent=`${done+skip+1}/${events.length} · ${e.title}`;
    if(mode==="add"&&r.state==="nouvelle"&&inspect(e,inventory(a)).state==="nouvelle"){
      const page=await a.createNote(config(e,year));
      if(!page)throw Error("Création interrompue sur "+e.title);
      await track(page,e);
    }else if(mode==="extend"&&extendible(e,r)){
      const fresh=inspect(e,inventory(a));
      if(!extendible(e,fresh)||fresh.legacy.page.uuid!==r.legacy.page.uuid){conflicts.push(e.title);skip++;continue;}
      const {n}=fresh.legacy;
      if(!await a.updateNote(n.id,{endDate:{...e.endDate,hour:23,minute:59},conditionTree:spanRule(e.date,e.endDate)}))throw Error("Période non appliquée.");
    }else if(r.safe&&["remove","sync"].includes(mode)){
      const fresh=inspect(e,inventory(a));
      if(!fresh.safe||fresh.page.uuid!==r.page.uuid){conflicts.push(e.title);skip++;continue;}
      if(mode==="remove"){
        if(!await a.deleteNote(r.n.id))throw Error("Suppression non confirmée.");
      }else{
        const {name,content,endDate}=config(e,year);
        const page=await a.updateNote(r.n.id,{name,content,...(endDate?{endDate:{...endDate,hour:23,minute:59}}:{})});
        if(!page)throw Error("Mise à jour interrompue.");
        await track(page,e);
      }
    }else{if(r.state==="protégée"||mode==="add"&&r.state==="nouvelle"||mode==="extend"&&r.legacy)conflicts.push(e.title);skip++;continue;}
    done++;
  }
  return `${done} opération(s) réalisée(s) · ${skip} ignorée(s) · ${events.length-done-skip} restante(s).`+(conflicts.length?" Conflits ou notes protégées · "+conflicts.join(" · "):"");
}
export const addNotes=(events,status,stopped)=>manage(events,status,stopped,"add");

export function dialogOptions(){
  const app=globalThis.foundry?.applications?.instances?.get("polaris-calendaria-tableau");
  const windowId=app?.window?.windowId;
  return windowId?{window:{windowId}}:{};
}
