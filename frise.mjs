import {active,api,areas,esc,fmt,interval,key,matchesArea,months,norm,options} from "./core.mjs";
import {wires,regional,period,editorial,reliability} from "./reseau.mjs";
import {holiday} from "./milieu.mjs";
import {broadcasts,bulletin,chronicle,dayTools,deliveryScope,pickDay,subjectOptions,transmission,validDay} from "./jour.mjs";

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

    return `<section class="pc-report"><b>${esc(reliability(w.id))}</b>
      <p>${esc(w.text)}</p><small>${esc(circuitsFor(w.id).join(" • ")||period(w))}</small>
      <p>${esc(w.truth)}</p><small>${esc(w.source)}</small>
      ${transmission(w.id,deliveries)}</section>`;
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
export function consultRows(events,filter){
  const {view,year,month,day,kind="both"}=filter;
  if(view==="day"&&!validDay(filter))return [];
  const facts=kind==="wires"?[]:explore(events,{...filter,view:view==="day"?"month":view}).flatMap(e=>{
    const date=e.annual?holiday(e,year):e.date;
    const monthly=!date&&["month","day"].includes(view);
    if(view==="day"&&date&&(key(date)>key(filter)||key(e.endDate??date)<key(filter)))return [];
    const label=monthly?months[month-1]+" "+year+" · jour inconnu":
      (e.annual&&view!=="all"&&date?fmt(date):e.when)+(e.endDate?" → "+fmt(e.endDate):"");
    return [{id:e.id,title:e.title,fact:e,date:date??(monthly?{year,month,day:0}:null),label}];
  });
  const news=kind==="facts"?[]:broadcasts(events,filter,(e,topic)=>explore([e],{view:"all",topic}).length>0);
  const rows=facts.concat(news);
  if(view!=="all")rows.sort((a,b)=>{
    const rank=x=>x.date?key(x.date)+(x.date.day?0:32):Infinity;
    return rank(a)-rank(b);
  });
  return rows;
}
export function mountFrise(host,events,date,getPlace=()=>""){
  const $=s=>host.querySelector(s),year=date?.year??567;
  host.innerHTML=`${dayTools()}<div class="pc-row">
   <select aria-label="Échelle" class="scale"><option value="all">Vue générale</option><option value="year">Année</option><option value="month">Mois</option><option value="day">Jour</option></select>
   <input aria-label="Jour du mois" type="number" min="1" max="31" class="fd" value="${date?.day??1}">
   <select class="fm" aria-label="Mois de la frise">${options(months.map((m,i)=>[i+1,m]),date?.month??1)}</select>
   <input aria-label="Année de la frise" type="number" min="0" max="9999" class="fy" value="${year}">
   <select class="fk" aria-label="Contenu de la frise">${options([["both","Faits et diffusions"],["facts","Faits"],["wires","Diffusions"]],"both")}</select>
   <input type="search" class="fq pc-grow" placeholder="Personnalité, organisation, lieu…" aria-label="Rechercher dans la frise">
   <select class="fz" aria-label="Nation de la frise">${options([["","Toutes les zones"],...Object.keys(areas).map(n=>[n,n])])}</select>
   </div><details class="pc-more-filters"><summary>Filtrer par sujet ou ouvrage</summary>
   <div class="pc-row"><select class="ft" aria-label="Sujet de la frise">
   ${options([["","Tous les sujets"],["report","Avec dépêches"],["choice","Arbitrages"],["war","Conflits"],["org","Organisations et factions"]])}</select>
   <select class="fb" aria-label="Ouvrage">${options([["","Tous les ouvrages"],...books.map(s=>[s,s])])}</select>
   </div></details><div class="pc-row"><small role="status" class="pc-count-frise"></small>
   <button type="button" data-pc="clearFrise">Effacer les filtres</button></div>
   <div class="pc-catalog"><div class="pc-scroll pc-axis"></div><article class="pc-detail pc-tile"></article></div>
   <details><summary>Autres divergences à arbitrer par le MJ</summary>${editorial.map(x=>`<p>${esc(x)}</p>`).join("")}</details>`;
  const list=$(".pc-axis"),detail=$(".pc-detail");
  let selected="",rows=[];
  const point=()=>({year:$(".fy").valueAsNumber,month:Number($(".fm").value),day:$(".fd").valueAsNumber});
  function show(row){
    selected=row?.id;
    const place=getPlace(),log=deliveryScope(place);
    const scope=place?"Groupe · "+place:"Tous les groupes";
    detail.innerHTML=row?`<small>Envois · ${esc(scope)}</small>`+(row.wire?bulletin(row,log):dossier(row.fact,events,log)):"";
    detail.hidden=!row;detail.scrollTop=0;
    for(const b of list.querySelectorAll("button"))b.setAttribute("aria-pressed",String(b.dataset.row===selected));
  }
  function draw(){
    const view=$(".scale").value,isDay=view==="day",d=point(),live=active()?api():null;
    const valid=view==="all"||Number.isInteger(d.year)&&d.year>=0&&d.year<=9999&&(!isDay||validDay(d));
    $(".fy").hidden=view==="all";$(".fm").hidden=!(isDay||view==="month");$(".fd").hidden=!isDay;
    $(".pc-consult").hidden=!isDay;
    $(".pc-played").textContent=live?"Jour joué · "+fmt(live.getCurrentDateTime()):"Calendrier Polaris inactif";
    $(".pc-consulted").textContent=valid?"Jour consulté · "+fmt(d):"Date invalide";
    $('[data-pc="pickDay"]').hidden=!live?.showDatePicker;
    $('[data-pc="backToday"]').disabled=!live;
    $(".pc-chronicle").hidden=!isDay||!live?.showChronicle;
    $('[data-pc="readDay"]').disabled=!valid;
    const subject=$(".pc-subject");
    if(isDay)subject.innerHTML=subjectOptions(subject.value);
    rows=valid?consultRows(events,{view,...d,kind:$(".fk").value,zone:$(".fz").value,
      topic:$(".ft").value,book:$(".fb").value,query:$(".fq").value}):[];
    const extra=[$(".ft"),$(".fb")].filter(s=>s.value).map(s=>s.selectedOptions[0].textContent);
    $(".pc-more-filters summary").textContent=extra.length?"Filtres · "+extra.join(" / "):"Filtrer par sujet ou ouvrage";
    $(".pc-count-frise").textContent=rows.length+" résultat(s) · lecture seule";
    list.innerHTML=rows.map(row=>`<button type="button" class="pc-brief" data-row="${esc(row.id)}">
      <small><b>${row.wire?"Diffusion":row.fact.annual?"Fête":row.fact.endDate?"Période":"Fait"}</b> · ${esc(row.label)}</small>${esc(row.title)}</button>`).join("")||
      (valid?"Aucun résultat. Élargissez la période ou la zone.":"Vérifiez le jour, le mois et l’année.");
    show(rows.find(r=>r.id===selected)??rows[0]);list.scrollTop=0;
  }
  function consultDate(d){
    if(!d||!validDay(d))return;
    $(".scale").value="day";$(".fy").value=d.year;$(".fm").value=d.month;$(".fd").value=d.day;
    draw();
  }
  host.onclick=ev=>{
    const b=ev.target.closest("button");
    if(b?.dataset.row)show(rows.find(r=>r.id===b.dataset.row));
    if(b?.dataset.link){
      const e=events.find(e=>e.id===b.dataset.link);
      if(e)show({id:e.id,fact:e});
    }
  };
  host.oninput=ev=>{if(!ev.target.matches(".pc-subject"))draw();};
  const action=(id,fn)=>$('[data-pc="'+id+'"]').onclick=async()=>{
    try{await fn();}catch(e){ui.notifications.warn(e.message);}
  };
  let baseZone="";
  action("clearFrise",()=>{
    for(const s of [".ft",".fb",".fq",".pc-subject"])$(s).value="";
    $(".fk").value="both";$(".fz").value=baseZone;
    $(".pc-more-filters").open=false;
    draw();
  });
  action("pickDay",async()=>consultDate(await pickDay(validDay(point())?point():api().getCurrentDateTime())));
  action("backToday",()=>{if(active())consultDate(api().getCurrentDateTime());});
  action("readDay",()=>chronicle(point(),$(".pc-subject").value));
  const refresh=zone=>{if(zone!==undefined)$(".fz").value=baseZone=Object.hasOwn(areas,zone)?zone:"";draw();};
  refresh.consult=consultDate;
  return refresh;
}
