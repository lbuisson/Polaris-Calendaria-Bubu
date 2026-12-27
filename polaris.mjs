import { registerNews, showNews } from "./nouveautes.mjs";
import { registerGuides } from "./guide.mjs";
import { gazette,initWatch,hooks } from "./vigie.mjs";
import { agenda } from "./agenda.mjs";
import { localEvents } from "./milieu.mjs";
import { news } from "./reseau.mjs";
import {MODULE,CALENDAR,api,active,readJSON,esc,fmt,btn,options,confirm,areas,selectEvents,inventory,inspect,manage,addNotes} from "./core.mjs";
const { DialogV2 }=foundry.applications.api;
let busy=false;
async function installCalendar() {
  if(!game.user.isGM || !api()) throw Error("Calendaria indisponible ou accès refusé.");
  if(api().getCalendar(CALENDAR))return "Calendrier déjà présent. Aucune modification.";
  const manager=globalThis.CALENDARIA.managers?.CalendarManager;
  if(!manager?.createCustomCalendar)throw Error("Vérifiez la version de Calendaria.");
  const calendar=await manager.createCustomCalendar(CALENDAR,await readJSON("calendars/polaris.json"));
  if(calendar?.metadata?.id!==CALENDAR)throw Error("Vérifiez les calendriers personnalisés dans Calendaria.");
  return "Dans Paramètres Calendaria → Accueil → Calendrier Actif, choisissez Polaris — Alliance Azure, puis cliquez sur Recharger Maintenant.";
}

function timeline({panel,events,run,status}){
  const kinds=[["history","Histoire"],["day","Dates précises"],["range","Périodes datées"],["annual","Fêtes annuelles"],["other","Autres repères"],["optional","Scénario et campagne"],["all","Tout consulter"]];
  const nations=[...new Set(events.filter(e=>e.annual).map(e=>e.nation))];
  panel.innerHTML=`<div class="pc-row">
    <input type="search" aria-label="Recherche" placeholder="Nom, lieu, ouvrage…" class="pc-grow">
    <select aria-label="Type" class="kind">${options(kinds)}</select>
    <select class="area" aria-label="Zone">${options([["","Toutes les zones"],...Object.keys(areas).map(n=>[n,n])])}</select>
    <select class="nation" aria-label="Nation des fêtes" hidden>${options([["","Toutes les nations"],...nations.map(n=>[n,n])])}</select>
    <input type="number" class="from" placeholder="De" aria-label="Année de début">
    <input type="number" class="to" placeholder="À" aria-label="Année de fin"></div>
    <div class="pc-row">${btn("all","Tout cocher")}${btn("none","Décocher")}<span class="pc-count pc-grow"></span>${btn("calendar","Ajouter le calendrier")}</div>
    <div class="pc-scroll"></div>
    <div class="pc-row"><select aria-label="Opération" class="mode">${options([["add","Importer les nouvelles notes"],["extend","Compléter les périodes 1.0.x"],["sync","Actualiser les notes gérées"],["remove","Retirer les notes gérées"]])}</select>
      ${btn("preview","Prévisualiser","pc-main")}</div>
    <small>Notes secrètes. Les fêtes respectent leur année d’instauration connue. Une note modifiée reste protégée.</small>`;
  const $=s=>panel.querySelector(s), list=$(".pc-scroll");
  let shown=[],rows=[];
  const selected=()=>shown.filter(e=>list.querySelector(`[value="${e.id}"]`)?.checked);
  function count(){
    $(".pc-count").textContent=`${shown.length} résultats · ${selected().length} cochés`;
    $('[data-pc="preview"]').disabled=!selected().length;
  }
  function refresh(){
    const kind=$(".kind").value, annual=kind==="annual";
    $(".area").hidden=annual; $(".nation").hidden=!annual;
    const year=k=>$(k).value===""?null:Number($(k).value);
    const lo=year(".from"),hi=year(".to");
    rows=active()?inventory():[];
    shown=lo!=null&&hi!=null&&lo>hi?[]:selectEvents(events,$("input").value,kind,$(".nation").value,lo,hi,annual?"":$(".area").value);
    list.innerHTML=shown.map(e=>{
      const pick=(e.date||e.annual)&&kind!=="all", state=pick?inspect(e,rows).state:"consultation";
      return `<label class="pc-line">${pick?`<input type="checkbox" value="${e.id}">`:""}<span><small>${esc(e.when)}${e.endDate?" → "+fmt(e.endDate):""} · ${state}</small><strong>${esc(e.title)}</strong>${esc(e.summary)}<small>${esc(e.source)}</small></span></label>`;
    }).join("")||"Aucun résultat. Vérifiez la période et les filtres.";
    list.scrollTop=0;count();
  }
  for(const el of panel.querySelectorAll(".pc-row:first-child input, .pc-row:first-child select"))el.oninput=refresh;
  list.onchange=count;
  for(const key of ["all","none"]) $(`[data-pc="${key}"]`).onclick=()=>{for(const el of list.querySelectorAll("input"))el.checked=key==="all";count();};
  $('[data-pc="calendar"]').onclick=()=>run(installCalendar);
  $('[data-pc="preview"]').onclick=()=>run(async()=>{
    const mode=$(".mode").value, chosen=selected(), action=$(".mode").selectedOptions[0].textContent;
    if(!active())throw Error("Sélectionnez Polaris — Alliance Azure dans Calendaria.");
    rows=inventory();
    const planned=chosen.filter(e=>{
      const r=inspect(e,rows);
      return mode==="add"?r.state==="nouvelle":mode==="extend"?e.endDate&&r.legacy&&!r.legacy.mark&&!r.legacy.n.flagData.endDate:r.safe;
    });
    if(!planned.length)return "Aucune note éligible. Les doublons et les notes protégées sont ignorés.";
    const preview=planned.map(e=>e.title).join(" · ");
    if(!await confirm(action,`${planned.length} sur ${chosen.length} sélectionnées. ${mode==="remove"?"Suppression définitive des notes gérées et de leurs journaux dédiés. ":""}${preview}`))return "Annulé.";
    try{return await manage(planned,status,()=>!panel.isConnected,mode);}
    finally{refresh();}
  });
  refresh();
}
const tabs=[["Chronologie",timeline]];
tabs.push(["Dépêches",news]);
tabs.push(["Fêtes et navigation",localEvents]);
tabs.push(["Échéances",agenda]);
tabs.push(["Gazette",gazette]);
export class Timeline extends DialogV2 {
  constructor(){
    const content=document.createElement("div");
    content.innerHTML=`<section class="pc-app"><nav class="pc-row">${tabs.map(([t],i)=>btn(i,t)).join("")}</nav><div class="pc-panel"></div><output role="status">Chargement…</output></section>`;
    super({window:{title:"Polaris-Calendaria-Bubu · Alliance Azure",resizable:true},position:{width:920},content,
      buttons:[{action:"close",label:"Fermer",default:true}]});
  }
  async _onRender(context,opts){
    await super._onRender(context,opts);
    if(!game.user.isGM)return;
    const root=this.element.querySelector(".pc-app"),panel=root.querySelector(".pc-panel"),status=root.querySelector("output");
    root.onkeydown=e=>{if(e.key==="Enter"&&e.target.matches("input"))e.preventDefault();};
    async function run(task){
      if(busy||!game.user.isGM)return;
      busy=true;root.inert=true;status.textContent="En cours…";
      try{status.textContent=(await task())||"Terminé.";}
      catch(e){status.textContent=e.message;ui.notifications.error(e.message);}
      finally{busy=false;root.inert=false;}
    }
    await run(async()=>{
      const events=await readJSON("chronologie.json");
      const open=async i=>{
        for(const b of root.querySelectorAll("nav button"))b.setAttribute("aria-pressed",String(Number(b.dataset.pc)===i));
        panel.replaceChildren();
        await tabs[i][1]({panel,events,run,status});
        return active()?"Polaris — Alliance Azure":"Calendrier inactif. Pour importer, suivez le guide Première installation dans les paramètres de Polaris-Calendaria-Bubu.";
      };
      for(const b of root.querySelectorAll("nav button"))b.onclick=()=>run(()=>open(Number(b.dataset.pc)));
      return open(0);
    });
  }
}
Hooks.once("init",()=>{
  initWatch();
  registerGuides();
  registerNews();
  game.settings.registerMenu(MODULE,"timeline",{name:"Calendrier et chronologie de Polaris",label:"Ouvrir la chronologie",
    hint:"Après activation du calendrier, importez les dates précises et les fêtes annuelles séparément. Vérifiez la sélection avant de confirmer.",icon:"fas fa-anchor",type:Timeline,restricted:true});
});
Hooks.once("ready",showNews);
hooks();
export { installCalendar,addNotes,selectEvents };
