export const MODULE = "polaris-calendaria", CALENDAR = "custom-polaris";
export const notePrivacy="Calendaria masque la note dans l’interface des joueurs. Leurs clients peuvent en recevoir le titre et le contenu.";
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
// getAllNotes fournit des dates publiques. Les stubs de getFestivals
// peuvent conserver les indices internes de Foundry, qui commencent à zéro.
export function inventory(a=api()) {
  const notes=a?.getAllNotes?.()??[];
  const linked=new Map();
  for(const n of a?.getFestivals?.(CALENDAR)??[]){
    if(n.flagData?.linkedFestival?.calendarId && n.flagData.linkedFestival.calendarId!==CALENDAR)continue;
    const d=n.flagData?.startDate;
    const startDate=d?.dayOfMonth!=null?{...d,month:d.month+1,day:d.dayOfMonth+1}:d;
    linked.set(n.id,{...n,flagData:{...n.flagData,startDate}});
  }
  const rows=[];
  for(const n of notes){
    const target=n.flagData?.linkedFestival?.calendarId;
    if(target&&target!==CALENDAR)continue;
    if(!target&&!linked.has(n.id)&&n.calendarId!==CALENDAR)continue;
    if(target||linked.has(n.id)){
      linked.delete(n.id);
      rows.push({n,native:true});
    }else{
      const page=a.getNoteDocument?.(n.id);
      rows.push({n,page,mark:page?.getFlag?.(MODULE,"origin")});
    }
  }
  for(const n of linked.values())rows.push({n,native:true});
  return rows;
}
const normalizedName=s=>norm(s).replace(/[^a-z0-9]+/g," ").trim();
function nativeMatches(e,rows){
  if(!e.annual)return [];
  const full=normalizedName(e.title), short=normalizedName(e.title.split(" — ").at(-1));
  return rows.filter(r=>r.native).flatMap(({n})=>{
    const d=n.flagData?.startDate, name=normalizedName(n.name);
    const sameName=name===full||name===short;
    const sameDay=d?.month===e.annual.month&&d.day===e.annual.day;
    if(!sameName&&!sameDay)return [];
    return [{id:n.id,label:n.name,date:d,exact:sameName&&sameDay}];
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
  // La référence de Bermude a été complétée en 3.6. Reconnaître uniquement
  // les deux contenus exacts, sans toucher à une annotation du meneur.
  const text=row.page.text?.content;
  const original=e.id==="pa0311"&&text===config({...e,source:"Hégémonie (PDF 250)"},e.date.year).content;
  return !d.endDate&&!d.hasDuration&&!d.conditionTree&&d.allDay&&d.visibility==="secret"&&
    (original||text===config(e,e.date.year).content);
}
export function inspect(e,rows) {
  const owned=rows.filter(r=>!r.native&&r.mark?.id===e.id);
  const old=rows.filter(r=>!r.native&&same(r.n,e));
  const matches=nativeMatches(e,rows);
  if(owned.length>1||old.length>1||owned.length&&old.some(r=>r.n.id!==owned[0].n.id))
    return {state:"conflit",matches};
  if(!owned.length){
    if(old.length)return {state:"existante",legacy:old[0],matches};
    return {state:matches.some(x=>x.exact)?"fête native":matches.length?"à comparer":"nouvelle",matches};
  }
  const {n,page,mark}=owned[0];
  const safe=!!page&&mark.page===page.uuid&&mark.stamp===stamp(page)
    &&plain(page)&&(!mark.extra||mark.extra===extra(page));
  return {state:safe?"gérée":"protégée",page,n,safe,matches};
}
export function planImports(events,mode,rows,year){
  const todo=[],groups=new Map(),proof=new Map(),warnings=[];
  const action={add:"À créer",extend:"À compléter",sync:"À actualiser",remove:"À retirer"}[mode];
  if(!action)throw Error("Opération inconnue.");
  for(const e of events){
    if(!e.annual&&!e.date)continue;
    const r=inspect(e,rows);
    const eligible=mode==="add"?["nouvelle","à comparer"].includes(r.state):mode==="extend"?extendible(e,r):r.safe;
    const ignored=mode==="extend"&&r.legacy&&!eligible?"protégée ou déjà complète":r.state;
    const category=eligible?action:"Ignorée · "+ignored;
    if(!groups.has(category))groups.set(category,[]);
    const day=e.annual?fmt(config(e,year).startDate):fmt(e.date);
    const line=e.title+" · "+day+(e.endDate?" → "+fmt(e.endDate):"");
    groups.get(category).push(line);
    if(r.matches.length)warnings.push(line+" ↔ "+r.matches.map(m=>m.label+" ("+(m.date?fmt(m.date):"date à vérifier")+")").join(", "));
    if(eligible){
      todo.push(e);
      proof.set(e.id,fingerprint(r,year));
    }
  }
  const summary=Array.from(groups,([title,lines])=>title+" · "+lines.length).join(" / ");
  const detail=Array.from(groups,([title,lines])=>title+" ("+lines.length+")\n"+lines.join("\n")).join("\n\n");
  const alert=warnings.length?"Fêtes Calendaria à vérifier · "+warnings.length+"\n"+warnings.join("\n")+
    "\nLes fêtes natives restent intactes. Un même nom au même jour est ignoré. Pour écarter un autre rapprochement, annulez et décochez sa ligne.\n\n":"";
  return {todo,proof,summary,text:summary+"\n\n"+alert+detail};
}
function fingerprint(r,year){
  return JSON.stringify([year,r.state,r.page?.uuid??r.legacy?.page?.uuid,r.matches]);
}
async function track(page,e) {
  check();
  if(page?.setFlag && page.uuid) await page.setFlag(MODULE,"origin",{id:e.id,page:page.uuid,stamp:stamp(page),extra:extra(page)});
}
let imports=Promise.resolve();
export function manage(events,status,stopped=()=>false,mode="add",proof=null){
  const task=imports.then(()=>applyBatch(events,status,stopped,mode,proof));
  imports=task.catch(()=>{});
  return task;
}
async function applyBatch(events,status,stopped,mode,proof) {
  const a=check(), year=a.getCurrentDateTime().year, rows=inventory(a);
  let done=0,skip=0;
  const conflicts=[];
  for(const e of events) {
    if(stopped())break;
    if(check()!==a)throw Error("Calendaria a changé. Reprenez la prévisualisation.");
    if(!e.annual&&!e.date){skip++;continue;}
    const r=inspect(e,rows);
    status.textContent=`${done+skip+1}/${events.length} · ${e.title}`;
    const current=inspect(e,inventory(a));
    const signature=fingerprint(current,a.getCurrentDateTime().year);
    if(signature!==(proof?proof.get(e.id):fingerprint(r,year))){
      conflicts.push(e.title);skip++;continue;
    }
    if(mode==="add"&&(current.state==="nouvelle"||proof&&current.state==="à comparer")){
      const page=await a.createNote(config(e,year));
      if(!page)throw Error("Création interrompue sur "+e.title);
      await track(page,e);
    }else if(mode==="extend"&&extendible(e,r)){
      const fresh=current;
      if(!extendible(e,fresh)||fresh.legacy.page.uuid!==r.legacy.page.uuid){conflicts.push(e.title);skip++;continue;}
      const {n}=fresh.legacy;
      if(!await a.updateNote(n.id,{endDate:{...e.endDate,hour:23,minute:59},conditionTree:spanRule(e.date,e.endDate)}))throw Error("Période non appliquée.");
    }else if(r.safe&&["remove","sync"].includes(mode)){
      const fresh=current;
      if(!fresh.safe||fresh.page.uuid!==r.page.uuid){conflicts.push(e.title);skip++;continue;}
      if(mode==="remove"){
        if(!await a.deleteNote(r.n.id))throw Error("Suppression non confirmée.");
      }else{
        const {name,content,endDate}=config(e,year);
        const page=await a.updateNote(r.n.id,{name,content,...(endDate?{endDate:{...endDate,hour:23,minute:59}}:{})});
        if(!page)throw Error("Mise à jour interrompue.");
        await track(page,e);
      }
    }else{if(["protégée","conflit","à comparer","fête native"].includes(r.state)||mode==="add"&&r.state==="nouvelle"||mode==="extend"&&r.legacy)conflicts.push(e.title);skip++;continue;}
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
