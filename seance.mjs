import {loadLedger} from "./coffre.mjs";
import {playAdvance,pendingReview} from "./temps.mjs";
import {active,api,btn,esc,fmt,key,contextMonth,matchesArea,restrictedFeast,check,confirm,options} from "./core.mjs";
import {time,remaining,upcoming} from "./agenda.mjs";
import {crossings,upcomingCycles,advanceWarning,milestone} from "./cycles.mjs";
import {readLedger,belongs} from "./registre.mjs";
import {regional,period,card} from "./reseau.mjs";
import {holiday} from "./milieu.mjs";
const stamp=d=>`${fmt(d)} · ${time(d)}`;
function local(events,d,zone){
  return events.filter(e=>{
    if(e.optional||restrictedFeast(e)||!matchesArea(e,zone))return false;
    if(e.annual)return key(holiday(e,d.year)??{})===key(d);
    return e.date&&key(e.date)<=key(d)&&key(d)<=key(e.endDate??e.date);
  });
}
function changes(events,zone,t,delta,a){
  const before=a.timestampToDate(t),after=a.timestampToDate(t+delta);
  const old=local(events,before,zone),next=local(events,after,zone);
  const plans=upcoming(a,t+1).filter(x=>x.target?x.at>t&&x.at<=t+delta:x.status!=="Série terminée");
  const proof=plans.map(x=>[x.id,x.at,x.subjects,x.title,x.status]);
  const lines=[
    ...old.filter(x=>!next.includes(x)).map(e=>"Fin de période · "+e.title),
    ...next.filter(x=>!old.includes(x)).map(e=>"Début · "+e.title),
    ...regional(zone).filter(w=>w.day&&key(before)<key(w)&&key(w)<=key(after)).map(w=>"Dépêche à relire · "+w.text),
    ...plans
      .map(x=>(x.status??stamp(x.target))+" · "+x.title)
  ];
  for(const c of readLedger("cycles")){
    const hit=crossings(c,t,t+delta,a);
    const early=advanceWarning(c,t,t+delta,a);
    if(hit||early)proof.push([c.id,c.groupId,c.anchor,c.name,hit,early]);
    if(early)lines.push("Préavis · "+milestone(c,early.n)+" · échéance "+stamp(early.when));
    if(hit)lines.push(`${stamp(hit.when)} · ${milestone(c,hit.n)}${hit.count>1?" · "+hit.count+" occurrences":""}`);
  }
  return {after,lines,signature:JSON.stringify([lines,proof])};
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
        "Toute la table passera au "+stamp(after)+".","Événements · "+(zone||"Toutes les zones")+". Rappels Polaris du monde entier.",
        ...(lines.length?lines:["Aucun rappel Polaris détecté sur cette période."]),
        "Consultez les autres notes dans Calendaria. Le système peut appliquer des effets liés au temps.",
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
  panel.innerHTML=`<div class="pc-grid">
    <article class="pc-tile pc-hero"><small>${esc(zone||"Toutes les zones")} · ${fmt(d)}</small>
      ${rhythm?`<small>${esc(rhythm)}</small>`:""}
      <h2>${esc(e?.title||"Aucun événement daté en cours")}</h2>
      ${e?`<p>${esc(e.summary)}</p><small>${esc(e.source)}${e.endDate?" · Jusqu’au "+fmt(e.endDate):""}</small>`:"<p>Consultez les repères du mois et les usages locaux dans l’Atlas.</p>"}
      ${current.slice(1).map(x=>`<details><summary>${esc(x.title)}</summary>${esc(x.summary)}<small>${esc(x.source)}</small></details>`).join("")}
      ${btn("facts","Consulter la chronologie","pc-main")}
      ${typeof calendar.navigateToDate==="function"?btn("today","Voir ce jour dans Calendaria"):""}
      ${typeof calendar.showChronicle==="function"?btn("period","Aujourd’hui et demain dans Calendaria"):""}</article>
    <article class="pc-tile"><h3>Prochains rappels · MJ</h3>${more(pending,x=>`<p><b>${esc(x.title)}</b><small>${stamp(x.target)} · ${remaining(x.delta)}</small></p>`,"Aucun rappel à venir.")}
      ${watch&&!pending.slice(0,3).includes(watch)?`<small>Relève · ${esc(watch.title)} · ${stamp(watch.target)}</small>`:""}
      ${btn("plans","Gérer les échéances")}</article>
    <article class="pc-tile"><h3>Dépêches du mois · ${news.length}</h3>
      ${more(news,w=>`<button type="button" class="pc-brief" data-wire="${esc(w.id)}">${esc(w.text)}<small>${esc(period(w))}${w.day?"":" · Diffusion à confirmer"}</small></button>`,"Aucune nouvelle documentée pour cette sélection.")}
      ${btn("wires","Toutes les dépêches")}</article>
    <article class="pc-tile"><h3>Repères du mois</h3>
      ${more(later,({x,date})=>`<details><summary>${fmt(date)} · ${esc(x.title)}</summary>${esc(x.summary)}<small>${esc(x.source)}</small></details>`,"Aucun autre événement daté ce mois-ci.")}
      ${month.length?"<small>Jour inconnu · contexte du mois</small>":""}
      ${month.map(x=>`<details><summary>${esc(x.title)}</summary>${esc(contextMonth(x,d))}<small>${esc(x.source)}</small></details>`).join("")}
      ${btn("atlas","Ouvrir l’Atlas")}</article></div>
    <details class="pc-received"><summary>Vue joueur · textes transmis</summary>
      <select aria-label="Compte joueur">${options([["","Choisir un joueur"],...Array.from(game.users).filter(u=>!u.isGM).map(u=>[u.id,u.name])])}</select>
      <small>Reconstitution à partir des envois enregistrés${place?" pour ce groupe":""}. Le registre ne reflète pas les suppressions dans le chat.</small>
      <div class="pc-sent"></div></details>`;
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
