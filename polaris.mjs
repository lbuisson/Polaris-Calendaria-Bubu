import {registerPrivate} from "./prive.mjs";
import {registerConsultation} from "./jour.mjs";
import {currentReview,reviewLabel,reviewTime,discardReview} from "./temps.mjs";
import {legacy,loadLedger,migrateLedger,watchLedger} from "./coffre.mjs";
import {primary,notePrivacy} from "./core.mjs";
import {mountFrise} from "./frise.mjs";
import { registerNews, showNews } from "./nouveautes.mjs";
import { registerGuides } from "./guide.mjs";
import { gazette,initWatch,hooks,processDue,ambience } from "./vigie.mjs";
import { agenda,time } from "./agenda.mjs";
import { localEvents } from "./milieu.mjs";
import { news,privateByDefault } from "./reseau.mjs";
import {key,MODULE,CALENDAR,api,active,readJSON,esc,fmt,btn,options,confirm,areas,selectEvents,inventory,inspect,planImports,manage,addNotes} from "./core.mjs";
import {regions,readLedger,groupLabel} from "./registre.mjs";
import {advance,dashboard} from "./seance.mjs";
const {ApplicationV2}=foundry.applications.api;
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

function timeline({panel,events,run,status,zone,getPlace}){
  const kinds=[["history","Histoire"],["day","Dates précises"],["range","Périodes datées"],["annual","Fêtes annuelles"],["other","Autres repères"],["optional","Scénario et campagne"],["all","Tout consulter"]];
  const nations=[...new Set(events.filter(e=>e.annual).map(e=>e.nation))];
  panel.innerHTML=`<div class="pc-row">
    <input type="search" aria-label="Recherche" placeholder="Nom, lieu, ouvrage…" class="pc-grow">
    <select aria-label="Type" class="kind">${options(kinds,"all")}</select>
    <select class="area" aria-label="Zone">${options([["","Toutes les zones"],...Object.keys(areas).map(n=>[n,n])])}</select>
    <select class="nation" aria-label="Nation des fêtes" hidden>${options([["","Toutes les nations"],...nations.map(n=>[n,n])])}</select>
    ${btn("resetSearch","Réinitialiser")}</div>
    <div class="pc-row pc-years"><label>Années <input type="number" class="from" placeholder="De" aria-label="Année de début"></label>
    <input type="number" class="to" placeholder="À" aria-label="Année de fin"><span role="status" class="pc-count pc-grow"></span>${btn("calendar","Ajouter le calendrier")}</div>
    <div class="pc-row pc-pick">${btn("all","Tout cocher")}${btn("none","Décocher")}<small>Seules les lignes cochées seront examinées.</small></div>
    <div class="pc-catalog"><div class="pc-scroll"></div><article class="pc-detail pc-tile"></article></div>
    <div class="pc-import"><div class="pc-row"><select aria-label="Opération" class="mode">${options([["add","Importer les nouvelles notes"],["extend","Compléter les périodes 1.0.x"],["sync","Actualiser les notes gérées"],["remove","Retirer les notes gérées"]])}</select>
      ${btn("preview","Prévisualiser","pc-main")}</div>
    <small>Les notes sont masquées dans l’interface des joueurs. Évitez les secrets de campagne.</small></div>`;
  const $=s=>panel.querySelector(s), list=$(".pc-scroll");
  let shown=[],rows=[],selectedId="",editable=false;
  const mayEdit=()=>active()&&primary()&&!legacy();
  function inspectRow(e){
    selectedId=e?.id;
    const detail=$(".pc-detail");
    detail.innerHTML=e?`<small>${e.annual?"Fête annuelle":e.endDate?"Période inclusive":e.date?"Date précise":"Repère sans jour précis"}</small>
      <h2>${esc(e.title)}</h2><strong>${esc(e.when)}${e.endDate?" → "+fmt(e.endDate):""}</strong>
      <p>${esc(e.summary)}</p><small>${esc(e.source)}</small>
      ${e.review?`<p>${esc(e.review)}</p>`:""}
      ${e.annual&&e.nation==="Amazonia"?"<p>Fête réservée au MJ · vérifiez la confidentialité avant tout partage.</p>":""}${e.annual&&e.since?"<p>Première année retenue · "+e.since+"</p>":""}`:"";
    detail.hidden=!e;
    for(const b of list.querySelectorAll("button"))b.setAttribute("aria-pressed",String(b.dataset.fact===selectedId));
  }
  list.onclick=event=>{
    const row=event.target.closest("[data-fact]");
    if(row)inspectRow(shown.find(e=>e.id===row.dataset.fact));
  };
  const selected=()=>{
    const ids=new Set(Array.from(list.querySelectorAll("input:checked"),el=>el.value));
    return shown.filter(e=>ids.has(e.id));
  };
  function count(){
    const n=selected().length;
    const selectable=!!list.querySelector("input");
    $(".pc-pick").hidden=!selectable;
    $(".pc-import").hidden=!n;
    if(!n)$(".mode").value="add";
    $(".pc-count").textContent=`${shown.length} résultat${shown.length>1?"s":""} · ${selectable?n+" coché"+(n>1?"s":""):"Lecture seule"}`;
    $('[data-pc="preview"]').disabled=!n;
  }
  function refresh(){
    const kind=$(".kind").value, annual=kind==="annual";
    $(".area").hidden=annual; $(".nation").hidden=!annual;
    const year=k=>$(k).value===""?null:Number($(k).value);
    const lo=year(".from"),hi=year(".to");
    editable=mayEdit();
    const canPick=editable&&["history","day","range","annual"].includes(kind);
    rows=canPick?inventory():[];
    $('[data-pc="calendar"]').hidden=active()||!!api()?.getCalendar?.(CALENDAR);
    shown=lo!=null&&hi!=null&&lo>hi?[]:selectEvents(events,$("input").value,kind,$(".nation").value,lo,hi,annual?"":$(".area").value);
    list.innerHTML=shown.map(e=>{
      const pick=canPick&&(e.date||e.annual), state=pick?inspect(e,rows).state:"consultation";
      return `<div class="pc-line">${pick?`<input type="checkbox" aria-label="Sélectionner ${esc(e.title)}" value="${e.id}">`:""}
        <button type="button" class="pc-brief pc-grow" data-fact="${e.id}"><small>${esc(e.when)} · ${state}</small>${esc(e.title)}</button></div>`;
    }).join("")||"Aucun résultat. Vérifiez la période et les filtres.";
    inspectRow(shown.find(e=>e.id===selectedId)??shown[0]);list.scrollTop=0;count();
  }
  for(const el of panel.querySelectorAll("input:not([type=checkbox]),select:not(.mode)"))el.oninput=refresh;
  $('[data-pc="resetSearch"]').onclick=()=>{
    for(const s of ['input[type="search"]',".from",".to"])$(s).value="";
    $(".kind").value="all";filterZone(currentZone);
  };
  const selectionChanged=()=>{
    $(".mode").value="add";
    count();
  };
  list.onchange=selectionChanged;
  for(const key of ["all","none"]) $(`[data-pc="${key}"]`).onclick=()=>{for(const el of list.querySelectorAll("input"))el.checked=key==="all";selectionChanged();};
  $('[data-pc="calendar"]').onclick=()=>run(installCalendar);
  $('[data-pc="preview"]').onclick=()=>run(async()=>{
    const mode=$(".mode").value, chosen=selected(), action=$(".mode").selectedOptions[0].textContent;
    if(!mayEdit()||!chosen.length){
      refresh();
      throw Error("Vérifiez la sélection, le calendrier actif et les droits du MJ principal.");
    }
    rows=inventory();
    const plan=planImports(chosen,mode,rows,api().getCurrentDateTime().year);
    const title=plan.todo.length?action:"Aucune note éligible";
    const warning=mode==="remove"&&plan.todo.length?"Suppression définitive des notes gérées et de leurs journaux dédiés.\n":notePrivacy+" Pour garder une information privée, consultez-la sans l’importer.\n\n";
    if(!plan.todo.length){
      const detail=$(".pc-detail");
      detail.hidden=false;
      detail.innerHTML=`<h2>${title}</h2><p style="white-space:pre-line">${esc(plan.text)}</p>`;
      detail.scrollTop=0;
      return title+" · "+plan.summary;
    }
    if(!await confirm(title,warning+plan.text))return "Annulé.";
    try{return await manage(plan.todo,status,()=>!panel.isConnected,mode,plan.proof);}
    finally{refresh();}
  });
  const catalog=panel.ownerDocument.createElement("section");
  catalog.append(...panel.childNodes);
  panel.innerHTML=`<div class="pc-row pc-switch">${btn("catalog","Catalogue et imports")}${btn("frise","Frise et dossiers")}${btn("consultDate","Consulter une date","pc-main")}</div>`;
  const frise=panel.ownerDocument.createElement("section");
  panel.append(catalog,frise);
  const drawFrise=mountFrise(frise,events,active()?api().getCurrentDateTime():null,getPlace);
  const switchTo=on=>{
    $(".mode").value="add";
    catalog.hidden=on;frise.hidden=!on;
    for(const id of ["catalog","frise"])$(`[data-pc="${id}"]`).setAttribute("aria-pressed",String(on===(id==="frise")));
    if(on)drawFrise();
  };
  $('[data-pc="catalog"]').onclick=()=>switchTo(false);
  $('[data-pc="frise"]').onclick=()=>switchTo(true);
  filterZone.consult=d=>{
    switchTo(true);
    drawFrise.consult(d??(active()?api().getCurrentDateTime():{year:567,month:1,day:1}));
  };
  filterZone.refreshDay=()=>{
    if(editable!==mayEdit())refresh();
    if(!frise.hidden)drawFrise();
  };
  filterZone.resetOperation=()=>{$(".mode").value="add";};
  $('[data-pc="consultDate"]').onclick=()=>filterZone.consult();
  switchTo(false);
  let currentZone=zone;
  function filterZone(area){
    currentZone=area;
    drawFrise(area);
    $(".area").value=Object.hasOwn(areas,area)?area:"";
    $(".nation").value=nations.includes(area)?area:"";
    refresh();
  }
  filterZone(zone);
  return filterZone;
}
const tabs=[["Séance",dashboard],["Chronologie",timeline],["Dépêches",news],["Échéances",agenda],["Atlas",localEvents],["Gazette",gazette]];
let opened;
class Timeline extends ApplicationV2 {
  constructor(){
    if(opened?.board?.isConnected&&game.user.isGM)return opened;
    super({id:"polaris-calendaria-tableau",classes:["pc-window"],window:{title:"Polaris-Calendaria-Bubu · Alliance Azure",resizable:true,icon:"fa-solid fa-compass"},
      position:{width:Math.min(1040,globalThis.innerWidth||1040),height:Math.min(790,(globalThis.innerHeight||860)-55)}});
  }
  async _renderHTML(){
    if(!game.user.isGM)throw Error("Tableau réservé au MJ.");
    if(this.board)return this.board;
    const root=document.createElement("section");
    root.className="pc-app pc-board";
    root.innerHTML=`<div class="pc-row pc-legacy" hidden><span>Ancien registre lisible par les clients joueurs. Écritures suspendues.</span>${btn("migrate","Reprendre le registre")}</div>
      <div class="pc-row pc-review" hidden><span class="pc-review-label pc-grow"></span> ${btn("review","Traiter le bilan")}${btn("dismiss","Ignorer")}</div>
      <div class="pc-rail"><div class="pc-date"></div>
      <select class="pc-port" aria-label="Zone ou escale"></select>
      ${btn("clock","Avancer…")}${btn("move","Détacher")}</div>
      <div class="pc-row pc-clock-actions" id="pc-clock-actions" hidden>
        <span class="pc-grow">Heure du monde · aperçu avant confirmation</span>
        ${btn("hour","+1 h")}${btn("day","+1 j")}${btn("cancelClock","Fermer")}</div>
      <nav class="pc-tabs" aria-label="Tableau du MJ">${tabs.slice(0,5).map(([t],i)=>btn(i,t)).join("")}</nav>
      <div class="pc-sub" hidden>${btn("wireTab","Dépêches")}${btn("paper","Gazette")}</div>
      <div class="pc-host"></div><output role="status">Chargement…</output>`;
    this.board=root;
    return root;
  }
  _replaceHTML(root,content){if(root.parentElement!==content)content.replaceChildren(root);}
  _onDetach(from,to){super._onDetach(from,to);this.board.querySelector('[data-pc="move"]').textContent="Rattacher";}
  _onAttach(from,to){super._onAttach(from,to);this.board.querySelector('[data-pc="move"]').textContent="Détacher";}
  _onClose(opts){
    if(opened===this)opened=null;
    this.board=null;
    this.home=null;this.refresh=null;this.consult=null;
    return super._onClose(opts);
  }
  async _onRender(context,opts){
    await super._onRender(context,opts);
    if(!game.user.isGM||this.refresh)return;
    const root=this.board,$=s=>root.querySelector(s),host=$(".pc-host"),status=$("output"),port=$(".pc-port");
    const button=id=>$(`[data-pc="${id}"]`);
    const cache=new Map(),drafts=new Map();
    const clock=$(".pc-clock-actions");
    const toggleClock=visible=>{
      clock.hidden=!visible;
      button("clock").setAttribute("aria-expanded",String(visible));
    };
    button("clock").setAttribute("aria-controls",clock.id);
    button("clock").onclick=()=>toggleClock(clock.hidden);
    button("cancelClock").onclick=()=>{toggleClock(false);button("clock").focus();};
    toggleClock(false);
    let index=0,events=[],zone="",place="",last="",tickPending=false,lastMinute="";
    const run=async task=>{
      if(busy||!game.user.isGM)return;
      busy=true;root.inert=true;status.textContent="En cours…";
      try{
        status.textContent=(await task())||"Prêt.";
      }catch(e){status.textContent=e.message;ui.notifications.error(e.message);}
      finally{
        busy=false;root.inert=false;
        if(tickPending){tickPending=false;this.refresh?.();}
      }
    };
    button("migrate").onclick=()=>run(async()=>{
      const result=await migrateLedger();
      cache.get(1)?.refresh?.refreshDay?.();
      $(".pc-legacy").hidden=!legacy();
      header();
      return result;
    });
    const showReview=()=>{
      const r=currentReview(),box=$(".pc-review");
      box.hidden=!r;
      if(!r)return;
      const owner=primary(),verify=r.state==="verify";
      $(".pc-review-label").textContent=reviewLabel(r)+(owner?"":" · Décision du MJ principal");
      button("review").hidden=!owner||verify;
      button("dismiss").hidden=!owner;
      button("dismiss").textContent=verify?"Vérification terminée":"Ignorer";
    };
    button("review").onclick=()=>run(()=>reviewTime(processDue).finally(()=>{showReview();tickPending=true;}));
    button("dismiss").onclick=()=>run(()=>discardReview().finally(header));
    let knownGroups=[];
    const zones=()=>{
      const groups=readLedger("groups");
      knownGroups=JSON.parse(JSON.stringify(groups));
      port.innerHTML=options([["","Toutes les zones"],...groups.map(g=>["g:"+g.name,groupLabel(g)]),
        ...regions.map(r=>["z:"+r,r])],place?"g:"+place:zone?"z:"+zone:"");
    };
    const header=()=>{
      const d=active()?api().getCurrentDateTime():null;
      showReview();
      lastMinute=d?time(d):"";
      $(".pc-date").innerHTML=d?`<strong>${time(d)}</strong> ${fmt(d)}`:"Calendrier inactif";
      const locked=!d||!primary()||legacy()||!!currentReview();
      button("clock").disabled=button("hour").disabled=button("day").disabled=locked;
      button("clock").title=!d?"Activer le calendrier Polaris":legacy()?"Reprendre le registre":!primary()?"Réservé au MJ principal":currentReview()?"Traiter le bilan en attente":"Prévisualiser une avance de l’heure de jeu";
      if(locked)toggleClock(false);
      return d?String(key(d)):"";
    };
    const setPlace=(name,area)=>{
      place=name;zone=area;zones();
      cache.get(1)?.refresh?.(area);
      for(const i of [0,2,4,5])cache.delete(i);
    };
    const open=(i,wireId)=>{
      const previous=index;
      if(previous!==i){
        toggleClock(false);
        if(host.firstChild)privateByDefault(host.firstChild);
        if(previous===1)cache.get(1)?.refresh?.resetOperation?.();
      }
      index=i;
      const day=header();
      const sameDay=last===day;
      if(!sameDay){
        for(const k of [2,4,5])cache.delete(k);
        if(Boolean(day)!==Boolean(last)){cache.delete(1);cache.delete(3);}
        last=day;
      }
      for(const b of root.querySelectorAll("nav button"))b.setAttribute("aria-pressed",String(Number(b.dataset.pc)===(i===5?2:i)));
      $(".pc-sub").hidden=i!==2&&i!==5;
      button("wireTab").setAttribute("aria-pressed",String(i===2));
      button("paper").setAttribute("aria-pressed",String(i===5));
      let entry=cache.get(i);
      if(!entry||i===0){
        const panel=root.ownerDocument.createElement("div");
        panel.className="pc-panel";panel.dataset.area=zone;panel.dataset.place=place;
        entry={panel};
        const setting=k=>game.settings.get(MODULE,k);
        const rhythm=i===0&&active()?ambience(api().getCurrentDateTime(),setting("profile"),setting("day"),setting("night")):"";
        const refresh=tabs[i][1]({panel,events,run,status,zone,place,drafts,rhythm,getPlace:()=>place,
          changed:(name,area)=>{setPlace(name,area);cache.set(i,entry);},
          open:(to,id)=>run(()=>open(to,id))});
        entry.refresh=refresh;
        cache.set(i,entry);
      }else if(i!==1)entry.refresh?.();
      else entry.refresh?.refreshDay?.();
      if(wireId)privateByDefault(entry.panel);
      if(host.firstChild!==entry.panel){
        const old=host.firstChild;
        if(i===0&&old?.querySelector(".pc-received")&&sameDay&&old.dataset.area===zone&&old.dataset.place===place){
          const viewer=old.querySelector(".pc-received select");
          const next=entry.panel.querySelector(".pc-received select");
          if(next&&viewer){
            next.value=viewer.value;
            next.onchange();
            for(const box of entry.panel.querySelectorAll("details")){
              const title=box.querySelector("summary")?.textContent;
              const section=box.dataset.section;
              box.open=Array.from(old.querySelectorAll("details[open]")).some(x=>section?x.dataset.section===section:x.querySelector("summary")?.textContent===title);
            }
          }
        }
        const scroll=previous===i&&old?.scrollTop;
        host.replaceChildren(entry.panel);
        if(i===0&&scroll)entry.panel.scrollTop=scroll;
      }
      entry.panel.querySelector(".history")?.onpaint?.();
      if(wireId){
        const wire=entry.panel.querySelector(".wire");
        wire.value=wireId;wire.onchange();
      }
      return active()?"Alliance Azure · Espace privé du MJ":"Calendrier inactif. Consultez Première installation.";
    };
    button("move").hidden=typeof this.detachWindow!=="function"||typeof this.attachWindow!=="function";
    button("move").onclick=async()=>{
      try{await (this.window.windowId?this.attachWindow():this.detachWindow());}
      catch{status.textContent="Fenêtre indisponible. Autorisez les fenêtres contextuelles de Foundry puis réessayez.";}
    };
    for(const [id,n] of [["hour",3600],["day",86400]])button(id).onclick=()=>{
      toggleClock(false);
      return run(()=>advance(events,zone,n));
    };
    port.onchange=()=>run(()=>{
      const val=port.value.slice(2),group=port.value.startsWith("g:")&&readLedger("groups").find(g=>g.name===val);
      setPlace(group?.name||"",group?.zone||(port.value.startsWith("z:")?val:""));
      return open(index);
    });
    const navigation=Array.from(root.querySelectorAll("nav button"));
    for(const [i,b] of navigation.entries()){
      b.onclick=()=>run(()=>open(i));
      b.onkeydown=ev=>{
        const target={ArrowLeft:(i+navigation.length-1)%navigation.length,ArrowRight:(i+1)%navigation.length,Home:0,End:navigation.length-1}[ev.key];
        if(!Number.isInteger(target)||ev.altKey||ev.ctrlKey||ev.metaKey)return;
        ev.preventDefault();ev.stopPropagation();
        navigation[target].focus();navigation[target].click();
      };
    }
    button("wireTab").onclick=()=>run(()=>open(2));
    button("paper").onclick=()=>run(()=>open(5));
    await run(async()=>{
      await loadLedger(true);
      $(".pc-legacy").hidden=!legacy();
      button("migrate").disabled=!primary();
      events=await readJSON("chronologie.json");
      if(!root.isConnected)return;
      zones();
      this.refresh=(timeOnly=false)=>{
        if(!root.isConnected||!game.user.isGM)return;
        if(busy){tickPending=true;return;}
        try{
          showReview();
          $(".pc-legacy").hidden=!legacy();
          button("migrate").disabled=!primary();
          if(timeOnly&&active()){
            const now=api().getCurrentDateTime();
            if(String(key(now))===last&&time(now)===lastMinute)return;
          }
          // Après relecture du registre par un autre MJ, suivre l'identité
          // et non l'ancien libellé. Ne jamais associer un nom réutilisé.
          let changedPlace=false;
          if(!timeOnly){
            const groups=readLedger("groups");
            if(JSON.stringify(groups)!==JSON.stringify(knownGroups)){
              const prev=knownGroups.find(g=>g.name===place);
              const next=prev&&groups.find(g=>prev.id?g.id===prev.id:(g.id?g.legacyName:g.name)===prev.name);
              changedPlace=!!prev&&JSON.stringify(prev)!==JSON.stringify(next);
              if(changedPlace)setPlace(next?.name??"",next?.zone??"");
              else zones();
            }
          }
          const day=header();
          if(day!==last||index===0||changedPlace&&[2,4,5].includes(index))open(index);
          else if(index===1&&!timeOnly)cache.get(1)?.refresh?.refreshDay?.();
          else if(index===3)cache.get(3)?.refresh?.();
        }catch(e){status.textContent=e.message;}
      };
      this.consult=d=>run(()=>{
        open(1);
        cache.get(1).refresh.consult(d);
        return "Consultation privée · L’heure de la partie reste inchangée.";
      });
      this.home=()=>run(()=>open(0));
      opened=this;
      return open(active()?0:1);
    });
  }
}
function refreshBoard(timeOnly){opened?.refresh?.(timeOnly);}
function showBoard(){
  if(!game.user.isGM)return;
  if(opened){opened.home?.();opened.bringToFront();return opened.maximize();}
  return new Timeline().render({force:true});
}
export {Timeline};
Hooks.once("init",()=>{
  registerPrivate();
  initWatch(refreshBoard);
  game.keybindings?.register(MODULE,"openBoard",{
    name:"Polaris · Ouvrir le tableau de bord",restricted:true,editable:[],
    onDown:()=>{
      if(!game.user?.isGM)return false;
      Promise.resolve(showBoard()).catch(e=>ui.notifications.error(e.message));
      return true;
    }
  });
  registerGuides();
  registerNews();
  game.settings.registerMenu(MODULE,"timeline",{name:"Calendrier et chronologie de Polaris",label:"Ouvrir le tableau de bord",
    hint:"Après activation du calendrier, importez les dates précises et les fêtes annuelles séparément. Vérifiez la sélection avant de confirmer.",icon:"fas fa-anchor",type:Timeline,restricted:true});
});
Hooks.once("ready",showNews);
watchLedger(refreshBoard);
hooks(refreshBoard);
export { installCalendar,addNotes,selectEvents };


// Le bouton officiel fournit un clic, sans date sélectionnée garantie.
const registerDay=()=>registerConsultation(async date=>{
  const board=opened??new Timeline();
  if(!opened)await board.render({force:true});
  if(!board.consult||busy)throw Error("Tableau occupé. Relancez la consultation dans Chronologie.");
  await board.maximize?.();board.bringToFront?.();
  await board.consult(date);
});
Hooks.once("ready",registerDay);
Hooks.once("calendaria.ready",registerDay);
