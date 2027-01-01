import {loadLedger} from "./coffre.mjs";
import {playAdvance,pendingReview} from "./temps.mjs";
import {inventory,inspect,MODULE,active,api,btn,esc,fmt,key,contextMonth,matchesArea,restrictedFeast,primary,check,confirm,options} from "./core.mjs";
import {time,remaining,upcoming} from "./agenda.mjs";
import {crossings,upcomingCycles,advanceWarning,milestone} from "./cycles.mjs";
import {readLedger,belongs} from "./registre.mjs";
import {regional,period,card,resolveDispatch,findReceipt} from "./reseau.mjs";
import {holiday} from "./milieu.mjs";
const stamp=d=>`${fmt(d)} · ${time(d)}`;
function local(events,d,zone){
  return events.filter(e=>{
    if(e.optional||restrictedFeast(e)||!matchesArea(e,zone))return false;
    if(e.annual)return key(holiday(e,d.year)??{})===key(d);
    return e.date&&key(e.date)<=key(d)&&key(d)<=key(e.endDate??e.date);
  });
}
// Les commandes de Séance couvrent une heure ou un jour. L’instant de
// départ est exclu et celui d’arrivée inclus, même à minuit.
function changes(events,zone,t,delta,a){
  const end=t+delta,before=a.timestampToDate(t),after=a.timestampToDate(end);
  const old=local(events,before,zone),next=local(events,after,zone);
  const timeline=[],seen=new Set(),warnings=new Set();
  const add=(when,label,id,extra=null)=>{
    if(!Number.isFinite(when)||when<=t||when>end||seen.has(id))return;
    seen.add(id);
    timeline.push({when,label,id,extra});
  };
  if(key(before)!==key(after)){
    const midnight=a.dateToTimestamp({...after,hour:0,minute:0,second:0});
    for(const e of old.filter(x=>!next.includes(x)))add(midnight,"Fin de période · "+e.title,"end:"+e.id);
    for(const e of next.filter(x=>!old.includes(x)))add(midnight,"Début · "+e.title,"start:"+e.id);
    for(const w of regional(zone).filter(w=>w.day&&key(before)<key(w)&&key(w)<=key(after)))
      add(midnight,"Dépêche à relire · "+w.text,"wire:"+w.id);
  }
  const day=d=>({year:d.year,month:d.month,day:d.day});
  let rows=[];
  try{
    if(!a.getAllNotes)throw Error();
    rows=inventory(a);
  }catch{warnings.add("Notes indisponibles. Vérifiez la Chronique.");}
  for(const {n,page,mark} of rows){
    const data=n.flagData,start=data?.startDate,plan=page?.getFlag?.(MODULE,"plan");
    // Les faits importés intacts sont déjà traités par le filtre régional.
    if(mark&&events.some(e=>e.id===mark.id&&e.title===n.name)&&inspect(events.find(e=>e.id===mark.id),rows).safe)continue;
    if(!start||key(start)>key(after)||data.repeatEndDate&&key(data.repeatEndDate)<key(before))continue;
    const label=(plan?"Polaris":"Calendaria")+" · "+n.name;
    const recurring=data.conditionTree?.type;
    const clock=data.allDay?{hour:0,minute:0,second:0}:
      {hour:start.hour??0,minute:start.minute??0,second:start.second??0};
    try{
      const dates=recurring?a.getNoteOccurrencesInRange(n.id,day(before),day(after),3):[start];
      if(!Array.isArray(dates))throw Error();
      for(const d of dates){
        if(!Number.isFinite(key(d)))throw Error();
        const at=a.dateToTimestamp({...day(d),...clock});
        if(!Number.isFinite(at))throw Error();
        add(at,label,"note:"+n.id+":"+at,data.subjects??[plan?.subject,plan?.port]);
      }
    }catch{warnings.add("Occurrence à vérifier · "+n.name);}
  }
  for(const c of readLedger("cycles")){
    const hit=crossings(c,t,end,a),early=advanceWarning(c,t,end,a);
    if(early)add(early.target-c.lead,"Préavis · "+milestone(c,early.n)+" · échéance "+stamp(early.when),"warning:"+c.id,[c.groupId,c.anchor]);
    if(hit)add(a.dateToTimestamp(hit.when),"Suivi · "+milestone(c,hit.n)+(hit.count>1?" · "+hit.count+" occurrences":""),"cycle:"+(c.id??c.name),[c.groupId,c.anchor]);
  }
  timeline.sort((x,y)=>x.when-y.when||x.id.localeCompare(y.id));
  const caution=[...warnings].sort();
  const lines=timeline.map(x=>stamp(a.timestampToDate(x.when))+" · "+x.label);
  if(caution.length)lines.push("Lecture incomplète",...caution);
  return {after,lines,signature:JSON.stringify([timeline,caution])};
}
let advancing=false;
async function advance(events,zone,delta){
  if(advancing||![3600,86400].includes(delta))return "Avance déjà en cours ou durée invalide.";
  advancing=true;
  try{
    if(pendingReview())throw Error("Traitez ou ignorez le bilan du tableau avant une nouvelle avance.");
    const a=check(),now=()=>game.time?.worldTime??a.dateToTimestamp(a.getCurrentDateTime()),t=now();
    let preview=changes(events,zone,t,delta,a);
    for(let retry=false;;retry=true){
      const {after,lines}=preview;
      const message=[retry?"Le bilan a changé. Relisez-le avant de confirmer.":"",
        "Toute la table passera au "+stamp(after)+".","Événements · "+(zone||"Toutes les zones")+". Notes et suivis du monde entier.",
        ...(lines.length?lines:["Aucun changement détecté dans les éléments consultés."]),
        "Le système peut appliquer des traitements et des effets temporisés dès l’avance.",
        "Les nouvelles du mois restent à l’appréciation du MJ."].filter(Boolean).join("\n");
      if(!await confirm("Avancer de "+delta/3600+" h ?",message))return "Avance annulée.";
      await loadLedger(true);
      if(check()!==a||now()!==t)throw Error("L’heure a changé. Vérifiez à nouveau les échéances.");
      const fresh=changes(events,zone,t,delta,a);
      if(fresh.signature===preview.signature)break;
      preview=fresh;
    }
    const result=await playAdvance(a,t,delta);
    if(result===t&&now()===t)throw Error("Temps inchangé. Vérifiez les permissions de Calendaria.");
    return "Avance transmise à Calendaria.";
  }finally{advancing=false;}
}
// Une tentative peut provenir d'une autre escale. La présenter même
// lorsque la zone affichée ou la composition du groupe a changé.
function pendingPanel(panel,run){
  const area=panel.querySelector(".pc-dispatches");
  const pending=readLedger("pendingDeliveries");
  area.hidden=!pending.length;
  area.innerHTML=pending.map((p,i)=>{
    const row=p.rows[0],message=findReceipt(p);
    return `<article class="pc-tile"><h3>Envoi à vérifier · ${esc(fmt(row.date))}</h3>
      <p>${esc(row.to)}${row.place?" · "+esc(row.place):""}</p>
      <small>${message?"Message repéré dans le chat · "+esc(message.id):"Aucun message retrouvé. Vérifiez le chat avec le MJ précédent."}</small>
      <details><summary>${esc(p.title)} · Voir le texte</summary>${card(p.title,p.rows)}</details>
      ${primary()?`<div class="pc-row">${btn("confirmSend"+i,"Confirmer l’envoi")}${btn("dismissSend"+i,"Abandonner la tentative")}</div>`:"<small>Décision du MJ principal</small>"}
      <small>Ces actions ne renvoient et ne suppriment aucun message.</small></article>`;
  }).join("");
  for(const [i,p] of pending.entries()){
    for(const [action,confirmed] of [["confirmSend",true],["dismissSend",false]]){
      const button=area.querySelector(`[data-pc="${action}${i}"]`);
      if(button)button.onclick=()=>run(async()=>{
        const status=await resolveDispatch(p,confirmed);
        pendingPanel(panel,run);
        panel.querySelector(".pc-received select").onchange();
        return status;
      });
    }
  }
}
function dashboard({panel,events,zone,place,open,run,rhythm=""}){
  if(!active()){
    panel.innerHTML=`<div class="pc-tile"><h2>Configurer l’Alliance Azure</h2>Ouvrez Chronologie pour ajouter le calendrier, puis activez-le dans Calendaria. ${btn("setup","Chronologie","pc-main")}</div>`;
    panel.querySelector("button").onclick=()=>open(1);
    return;
  }
  const d={...api().getCurrentDateTime()},current=local(events,d,zone);
  const news=regional(zone).filter(w=>w.year===d.year&&w.month===d.month&&(!w.day||w.day<=d.day));
  const pending=[...upcoming(),...upcomingCycles()].filter(e=>e.target&&e.delta>=0).sort((a,b)=>a.at-b.at);
  const watch=pending.find(x=>x.kind==="Quart de service");
  const month=events.filter(x=>matchesArea(x,zone)&&contextMonth(x,d));
  const later=events.flatMap(x=>{
    if(x.optional||restrictedFeast(x)||!matchesArea(x,zone))return [];
    const date=x.annual?holiday(x,d.year):x.date;
    return date?.year===d.year&&date.month===d.month&&date.day>d.day?[{x,date}]:[];
  }).sort((a,b)=>a.date.day-b.date.day);
  const calendar=api();
  const e=current[0];
  const more=(list,render,empty)=>list.length?list.slice(0,3).map(render).join(""):`<p>${empty}</p>`;
  const notices=readLedger("notices").slice().reverse();
  const recent=notices[0];
  const entry=row=>`<section><b>${esc(stamp(calendar.timestampToDate(row.at)))}</b>${row.messages.map(m=>
    `<p><strong>${esc(m.label)}</strong><small>${esc(m.text)}</small></p>`).join("")}</section>`;
  panel.innerHTML=`<div class="pc-dispatches" hidden></div>${recent?`<details class="pc-received pc-notices"><summary>Alertes MJ · ${esc(stamp(calendar.timestampToDate(recent.at)))} · ${recent.messages.length} à consulter</summary>
    ${entry(recent)}${notices.length>1?`<details class="pc-older"><summary>Bilans précédents (${notices.length-1})</summary><div></div></details>`:""}</details>`:""}<div class="pc-grid">
    <article class="pc-tile pc-hero"><small class="pc-eyebrow">Aujourd’hui · ${esc(zone||"Toutes les zones")}</small>
      ${rhythm?`<small>${esc(rhythm)}</small>`:""}
      <h2>${esc(e?.title||"Aucun événement daté en cours")}</h2>
      ${e?`<p>${esc(e.summary)}</p><small>${esc(e.source)}${e.endDate?" · Jusqu’au "+fmt(e.endDate):""}</small>`:"<p>Consultez les repères du mois et les usages locaux dans l’Atlas.</p>"}
      ${current.slice(1).map(x=>`<details><summary>${esc(x.title)}</summary>${esc(x.summary)}<small>${esc(x.source)}</small></details>`).join("")}
      <div class="pc-row pc-links">${btn("facts","Consulter la chronologie","pc-main")}
      ${typeof calendar.navigateToDate==="function"?btn("today","Voir ce jour dans Calendaria"):""}
      ${typeof calendar.showChronicle==="function"?btn("period","Aujourd’hui et demain dans Calendaria"):""}</div></article>
    <article class="pc-tile pc-next"><h3>Prochains rappels · MJ</h3>${more(pending,x=>`<p><b>${esc(x.title)}</b><small>${stamp(x.target)} · ${remaining(x.delta)}</small></p>`,"Aucun rappel à venir.")}
      ${watch&&!pending.slice(0,3).includes(watch)?`<small>Relève · ${esc(watch.title)} · ${stamp(watch.target)}</small>`:""}
      ${btn("plans","Gérer les échéances")}</article>
    <details class="pc-tile pc-briefing" data-section="news"><summary>Dépêches du mois <b>${news.length}</b></summary>
      ${news.length>3?"<small>Trois dépêches affichées · ouvrez la liste pour voir la suite.</small>":""}
      ${more(news,w=>`<button type="button" class="pc-brief" data-wire="${esc(w.id)}">${esc(w.text)}<small>${esc(period(w))}${w.day?"":" · Diffusion à confirmer"}</small></button>`,"Aucune nouvelle documentée pour cette sélection.")}
      ${btn("wires","Toutes les dépêches")}</details>
    <details class="pc-tile pc-briefing" data-section="month"><summary>Repères du mois <b>${later.length+month.length}</b></summary>
      ${later.length>3?"<small>Trois prochaines dates · suite dans Chronologie</small>":""}
      ${more(later,({x,date})=>`<details><summary>${fmt(date)} · ${esc(x.title)}</summary>${esc(x.summary)}<small>${esc(x.source)}</small></details>`,"Aucun autre événement daté ce mois-ci.")}
      ${month.length?"<small>Jour inconnu · contexte du mois</small>":""}
      ${month.map(x=>`<details><summary>${esc(x.title)}</summary>${esc(contextMonth(x,d))}<small>${esc(x.source)}</small></details>`).join("")}
      ${btn("atlas","Ouvrir l’Atlas")}</details></div>
    <details class="pc-received pc-viewer"><summary>Vue joueur · textes transmis</summary>
      <select aria-label="Compte joueur">${options([["","Choisir un joueur"],...Array.from(game.users).filter(u=>!u.isGM).map(u=>[u.id,u.name])])}</select>
      <small>Reconstitution à partir des envois enregistrés${place?" pour ce groupe":""}. Le registre ne reflète pas les suppressions dans le chat.</small>
      <div class="pc-sent"></div></details>`;
  pendingPanel(panel,run);
  const older=panel.querySelector(".pc-older");
  if(older)older.ontoggle=()=>{
    if(older.open&&!older.querySelector("div").childElementCount)
      older.querySelector("div").innerHTML=notices.slice(1).map(entry).join("");
  };
  const periodButton=panel.querySelector('[data-pc="period"]');
  if(periodButton)periodButton.onclick=()=>run(async()=>{
    if(!game.user.isGM||!active()||calendar!==api())return "Calendrier modifié.";
    const start=calendar.getCurrentDateTime();
    const civil=x=>({year:x.year,month:x.month-1,dayOfMonth:x.day-1});
    await calendar.showChronicle({calendarId:calendar.getActiveCalendar().metadata.id,
      startDate:civil(start),endDate:civil(calendar.timestampToDate(calendar.dateToTimestamp(start)+86400)),
      subjectFilter:[],categoryFilter:[]});
    return "Chronique ouverte. Heure de jeu inchangée.";
  });
  const today=panel.querySelector('[data-pc="today"]');
  if(today)today.onclick=()=>run(async()=>{
    if(!game.user.isGM||!active()||calendar!==api()||typeof calendar.navigateToDate!=="function"||key(calendar.getCurrentDateTime())!==key(d))
      return "Date ou calendrier modifié. Rouvrez Séance.";
    await calendar.navigateToDate(d.year,d.month,d.day);
    return "Date demandée dans Calendaria · "+fmt(d);
  });
  const viewer=panel.querySelector(".pc-received select");
  viewer.onchange=()=>{
    const group=place&&readLedger("groups").find(g=>g.name===place);
    const rows=readLedger("deliveries").filter(r=>!r.voided&&r.ids.includes(viewer.value)&&(!place||belongs(r,group)));
    panel.querySelector(".pc-sent").innerHTML=viewer.value?(rows.map(r=>card([fmt(r.date),r.place].filter(Boolean).join(" · "),[r])).join("")||"Aucun texte transmis à ce joueur."):"";
  };
  for(const [id,index] of [["facts",1],["wires",2],["plans",3],["atlas",4]]){
    panel.querySelector(`[data-pc="${id}"]`).onclick=()=>open(index);
  }
  for(const el of panel.querySelectorAll("[data-wire]"))el.onclick=()=>open(2,el.dataset.wire);
}
export {changes,advance,dashboard};
