import {areas,esc,fmt,interval,key,matchesArea,months,norm,options} from "./core.mjs";
import {wires,regional,period,editorial,reliability} from "./reseau.mjs";
import {holiday} from "./milieu.mjs";
import {readLedger} from "./registre.mjs";

// Index éditorial. Les noms et les qualifications restent réservés au MJ.
export {reliability} from "./reseau.mjs";
const links=[["pa0157","pa0159","pa0320"],["pa0158","pa0176","pa0200"],["pa0163","pa0168"],["pa0256","pa0347"]];
const rulings={
 pa0158:"Le Livre de base 1 (p. 93) et Hégémonie (PDF 30) placent le début au 23 juin. Univers (PDF 17) indique le 24 pour la négociation. La période conserve le 23.",
 pa0159:"Le récit de l’échouage prévaut sur la rumeur de naufrage. La date de circulation de celle-ci ne date pas le fait.",
 pa0200:editorial[2],
 pa0256:"Un seul incident. Aucune cause certaine et aucun jour établi. La date de la commémoration ne date pas l’explosion.",
 pa0347:"La commémoration ne suffit pas à dater la destruction de la ville.",
 pa0163:"Les deux mois de circulation se rapportent au même changement de commandement. Aucune date de diffusion au jour près."
};
const channels=["Hégémonie","Ligue Rouge","République du Corail","Alliance Polaire"];
const times=new Map(wires.map(w=>[w.id,channels.flatMap(zone=>{
  const r=regional(zone).find(x=>x.id===w.id);
  return r?[zone+" · "+period(r)]:[];
})]));
export const circuitsFor=id=>times.get(id)??[];
const publications=id=>wires.filter(w=>w.fact===id);
export function dossier(e,all,deliveries=[]){
  const reports=publications(e.id);
  const related=all.filter(x=>x!==e&&links.some(g=>g.includes(e.id)&&g.includes(x.id)));
  const summary=reports.map(w=>{
    const log=deliveries.filter(r=>!r.voided&&r.id===w.id);
    return `<section class="pc-report"><b>${esc(reliability(w.id))}</b>
      <p>${esc(w.text)}</p><small>${esc(circuitsFor(w.id).join(" • ")||period(w))}</small>
      <p>${esc(w.truth)}</p><small>${esc(w.source)}</small>
      ${log.length?`<details><summary>Envois enregistrés · ${log.length}</summary>${log.map(r=>`<p>${esc(fmt(r.date))} · ${esc(r.to)} — ${esc(r.text)}</p>`).join("")}</details>`:""}</section>`;
  }).join("");
  return `<small>Dossier privé · MJ</small><h2>${esc(e.title)}</h2>
   <strong>${esc(e.when)}${e.endDate?" → "+fmt(e.endDate):""}</strong>
   <p>${esc(e.summary)}</p><small>${esc(e.source)}</small>
   ${(e.also??[]).map(t=>`<p>${months[t.month-1]} ${t.year} · ${esc(t.text)}</p>`).join("")}
   ${summary}
   ${rulings[e.id]?`<p class="pc-choice"><b>Arbitrage</b> · ${esc(rulings[e.id])}</p>`:""}
   ${related.length?`<strong>Repères liés</strong>${related.map(x=>`<button type="button" class="pc-brief" data-link="${esc(x.id)}">${esc(x.when)} · ${esc(x.title)}</button>`).join("")}`:""}`;
}
const conflict=/guerre|offensive|bataille|attaque|conflit|assaut|treve|invasion|pirate|siege|revolte|blocus|combat|occupation/;
export function monthMatch(e,y,m){
  if(e.annual)return holiday(e,y)?.month===m;
  if(e.date)return key(e.date)<=y*10000+m*100+31&&key(e.endDate??e.date)>=y*10000+m*100+1;
  return norm(e.when)===norm(months[m-1]+" "+y)||e.also?.some(t=>t.year===y&&t.month===m)||false;
}
export function explore(events,{view,year,month,zone="",query="",topic="",book=""}){
  return events.filter(e=>{
    if(e.optional||!matchesArea(e,zone))return false;
    const span=interval(e);
    if(view==="month"&&!monthMatch(e,year,month))return false;
    if(view==="year"&&(!span||year<span[0]||year>span[1])&&!e.also?.some(x=>x.year===year))return false;
    const body=norm(e.title+" "+e.summary);
    if(topic==="report"&&!publications(e.id).length||topic==="choice"&&!rulings[e.id]||
       topic==="war"&&!conflict.test(body)||topic==="org"&&!matchesArea(e,"Organisations et factions"))return false;
    if(book&&!norm(e.source).includes(norm(book)))return false;
    return norm([body,e.when,e.source,...(e.also??[]).map(t=>t.text)].join(" ")).includes(norm(query.trim()));
  });
}
const books=["LDB1","Univers","Ligue Rouge","Hégémonie","République du Corail","Alliance Polaire","Union Méditerranéenne","Amazonia","Équinoxe","Livre noir","Guide technique","Créatures","Recueil"];
export function mountFrise(host,events,date){
  const $=s=>host.querySelector(s),year=date?.year??567;
  host.innerHTML=`<div class="pc-row">
   <select aria-label="Échelle" class="scale"><option value="all">Vue générale</option><option value="year">Année</option><option value="month">Mois</option></select>
   <input aria-label="Année de la frise" type="number" min="0" max="9999" class="fy" value="${year}">
   <select class="fm" aria-label="Mois de la frise">${options(months.map((m,i)=>[i+1,m]),date?.month??1)}</select>
   <input type="search" class="fq pc-grow" placeholder="Personnalité, organisation, lieu…" aria-label="Rechercher dans la frise">
   <select class="fz" aria-label="Nation de la frise">${options([["","Toutes les zones"],...Object.keys(areas).map(n=>[n,n])])}</select>
   </div><div class="pc-row"><select class="ft" aria-label="Sujet de la frise">
   ${options([["","Tous les sujets"],["report","Avec dépêches"],["choice","Arbitrages"],["war","Conflits"],["org","Organisations et factions"]])}</select>
   <select class="fb" aria-label="Ouvrage">${options([["","Tous les ouvrages"],...books.map(s=>[s,s])])}</select>
   <small class="pc-count-frise"></small></div>
   <div class="pc-catalog"><div class="pc-scroll pc-axis"></div><article class="pc-detail pc-tile"></article></div>
   <details><summary>Autres divergences à arbitrer par le MJ</summary>${editorial.map(x=>`<p>${esc(x)}</p>`).join("")}</details>`;
  const list=$(".pc-axis"),detail=$(".pc-detail");
  let selected="";
  function show(e){
    selected=e?.id;
    detail.innerHTML=e?dossier(e,events,readLedger("deliveries")):"";
    detail.hidden=!e;detail.scrollTop=0;
    for(const b of list.querySelectorAll("button"))b.setAttribute("aria-pressed",String(b.dataset.link===selected));
  }
  function draw(){
    const view=$(".scale").value,y=$(".fy").valueAsNumber,m=Number($(".fm").value);
    $(".fy").hidden=view==="all";$(".fm").hidden=view!=="month";
    const rows=view!=="all"&&(!Number.isInteger(y)||y<0||y>9999)?[]:explore(events,{view,year:y,month:m,
      zone:$(".fz").value,topic:$(".ft").value,book:$(".fb").value,query:$(".fq").value});
    const sortKey=e=>{
      if(e.annual)return e.annual.month*100+e.annual.day;
      if(e.date)return Math.max(0,key(e.date)-y*10000);
      return (months.findIndex(n=>norm(e.when)===norm(n+" "+y))+1)*100;
    };
    if(view!=="all")rows.sort((a,b)=>sortKey(a)-sortKey(b));
    $(".pc-count-frise").textContent=rows.length+" repère(s) · consultation privée";
    list.innerHTML=rows.map(e=>`<button type="button" class="pc-brief" data-link="${esc(e.id)}"><small>${esc(e.when)}${e.endDate?" → "+fmt(e.endDate):""}</small>${esc(e.title)}</button>`).join("")||"Aucun résultat. Élargissez la période ou la zone.";
    show(rows.find(e=>e.id===selected)??rows[0]);list.scrollTop=0;
  }
  host.onclick=ev=>{const b=ev.target.closest("[data-link]");if(b)show(events.find(e=>e.id===b.dataset.link));};
  host.oninput=draw;
  return zone=>{if(zone!==undefined)$(".fz").value=Object.hasOwn(areas,zone)?zone:"";draw();};
}
