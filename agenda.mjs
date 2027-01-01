import {mountVoyages} from "./voyages.mjs";
import {cycleForm,bindCycles} from "./cycles.mjs";
import {links,info,destinationForm} from "./liaisons.mjs";
import {api,active,check,consult,MODULE,fmt,key,esc,btn,options,months,config,confirm,pad,inventory,notePrivacy} from "./core.mjs";
export const kinds=["Anniversaire","Commémoration","Voyage","Réparation","Hospitalisation","Traitement","Formation","Construction","Contrat","Mission","Ressources","Quart de service","Autre"];
export const time=d=>pad(d.hour??0)+":"+pad(d.minute??0);
export const age=(birth,d)=>d.year-birth.year-Number(d.month*100+d.day<birth.month*100+birth.day);
export function valid(d,a=api()){
  if(![d.year,d.month,d.day,d.hour,d.minute].every(Number.isInteger)||d.year<0||d.month<1||d.month>12||d.day<1||d.hour<0||d.hour>23||d.minute<0||d.minute>59)return false;
  const round=a.timestampToDate(a.dateToTimestamp(d));
  return !!round&&key(d)===key(round)&&time(d)===time(round);
}
export function annualNext(birth,d,a=api()){
  for(let year=Math.max(birth.year,d.year);year<=d.year+8;year++){
    const target={...birth,year};
    if(valid(target,a)&&a.dateToTimestamp(target)>=a.dateToTimestamp(d))return target;
  }
  throw Error("Aucune occurrence dans les huit prochaines années.");
}
// Une occurrence Calendaria est un jour civil. L’heure de départ de la
// note s’applique à chaque occurrence. La plage officielle est limitée à
// 366 jours inclusifs par appel. Ne jamais modifier les règles du MJ.
function nextDate(n,a,now){
  const data=n.flagData,start=data.startDate;
  if(!data.conditionTree?.type)return {target:start};
  const clock=data.allDay?{hour:0,minute:0,second:0}:
    {hour:start.hour??0,minute:start.minute??0,second:start.second??0};
  const civil=({year,month,day})=>({year,month,day});
  const day=t=>civil(a.timestampToDate(t));
  let from=day(now);
  if(a.dateToTimestamp({...from,...clock})<now)from=day(now+86400);
  if(key(start)>key(from))from=civil(start);
  const end=data.repeatEndDate;
  if(end&&key(from)>key(end))return {status:"Série terminée"};
  if(typeof a.getNoteOccurrencesInRange!=="function")return {status:"Vérifier la récurrence dans Calendaria"};
  // Commencer par une courte fenêtre pour les rappels quotidiens et mensuels.
  for(const days of [32,...Array(8).fill(366)]){
    let until=day(a.dateToTimestamp(from)+(days-1)*86400);
    if(end&&key(end)<key(until))until=civil(end);
    const hits=a.getNoteOccurrencesInRange(n.id,from,until,days);
    for(const hit of hits){
      if(key(hit)<key(from)||key(hit)>key(until))continue;
      const target={...civil(hit),...clock};
      if(a.dateToTimestamp(target)>=now)return {target};
    }
    if(end&&key(end)<=key(until))return {status:"Série terminée"};
    from=day(a.dateToTimestamp(until)+86400);
  }
  return {status:"Aucune occurrence trouvée sur la période examinée · vérifier dans Calendaria"};
}
// Une liste vide signifie que le MJ a retiré tous les liens dans Calendaria.
function currentLinks(data,mark){
  const subjects=[...new Set((Array.isArray(data.subjects)?data.subjects:[mark.subject,mark.port])
    .filter(id=>typeof id==="string"&&id))];
  const unique=ids=>ids.length===1?ids[0]:"";
  return {subjects,subject:unique(subjects.filter(id=>!id.startsWith("Scene."))),
    port:unique(subjects.filter(id=>id.startsWith("Scene.")))};
}
export function upcoming(a=api(),after=null){
  if(!active()||!game.user.isGM)return [];
  const d=a.getCurrentDateTime(),now=after??a.dateToTimestamp(d);
  return inventory(a).flatMap(({n,page})=>{
    const mark=page?.getFlag?.(MODULE,"plan");
    if(!mark||!n.flagData?.startDate)return [];
    let occurrence;
    try{occurrence=nextDate(n,a,now);}
    catch{occurrence={status:"Récurrence indisponible · vérifier dans Calendaria"};}
    const {target,status}=occurrence,at=target?a.dateToTimestamp(target):null;
    return [{title:n.name,id:n.id,...currentLinks(n.flagData,mark),target,status,at,delta:target?at-now:null,
      age:mark.birth?age(mark.birth,d):null,annual:mark.annual,kind:mark.kind}];
  }).sort((x,y)=>(x.at??Infinity)-(y.at??Infinity));
}
export function remaining(delta){
  if(delta<0)return "Passée";
  const mins=Math.ceil(delta/60);
  const values=[Math.floor(mins/1440),Math.floor(mins%1440/60),mins%60];
  return values.map((value,i)=>value?value+" "+["j","h","min"][i]:"").filter(Boolean).join(" ")||"Maintenant";
}
export function agenda({panel,run}){
  if(!active()){panel.textContent="Sélectionnez le calendrier Polaris pour gérer les échéances.";return;}
  const $=s=>panel.querySelector(s), a=api(),now=a.getCurrentDateTime(), docs=links();
  panel.innerHTML=`<div class="pc-row pc-subject-bar">Sujet
   <select class="subject pc-grow" aria-label="Sujet">${options([["","Sans lien"],...docs])}</select>
   ${btn("sheet","Ouvrir la fiche")}</div>
   <div class="pc-row pc-shared"><input class="title pc-grow" placeholder="Intitulé" aria-label="Intitulé" maxlength="100">
   <span class="caption"></span>
   <input class="day" type="number" aria-label="Jour" min="1" max="31" value="${now.day}">
   <select class="month" aria-label="Mois">${options(months.map((t,i)=>[i+1,t]),now.month)}</select>
   <input class="year" type="number" aria-label="Année" min="0" value="${now.year}">
   <input class="hour" type="time" aria-label="Heure" value="${time(now)}"></div>
   <details class="pc-compose"><summary>Nouvelle échéance</summary>
   <div class="pc-row">Type <select class="type" aria-label="Type">${options(kinds.map(t=>[t,t]),"Mission")}</select>
   <label><input class="remind" type="checkbox"> Rappel MJ</label></div>
   ${destinationForm(docs)}
   <div class="pc-row"><span class="offset">Depuis maintenant
    <input type="number" class="duration" aria-label="Durée" min="1" placeholder="Durée">
    <select class="unit" aria-label="Unité">${options([[60,"min"],[3600,"heures"],[86400,"jours"]],3600)}</select>
    ${btn("compute","Calculer")}</span>
    ${btn("save","Ajouter à Calendaria","pc-main")}</div>
   <small class="info"></small></details>
   ${cycleForm()}<div class="pc-row"><strong class="pc-grow">Échéances enregistrées</strong><label><input type="checkbox" class="filter"> Échéances du sujet</label></div><div class="pc-scroll"></div>`;
  const composer=$(".pc-compose");
  composer.open=!upcoming().length;
  const kind=()=>$(".type").value,annual=()=>["Anniversaire","Commémoration"].includes(kind());
  const read=()=>{const [hour,minute]=$(".hour").value.split(":").map(Number);
    return {year:$(".year").valueAsNumber,month:Number($(".month").value),day:$(".day").valueAsNumber,hour,minute};};
  const subject=()=>docs.find(d=>d[0]===$(".subject").value);
  function updateCaption(){
    // Un événement toggle peut arriver après le remplacement du formulaire.
    if(panel.contains(composer))$(".caption").textContent=!composer.open?"Date":kind()==="Anniversaire"?"Naissance":annual()?"Date d’origine":"Échéance";
  }
  function refresh(){
    updateCaption();
    $(".offset").hidden=annual();
    const doc=subject()?.[2];
    $(".destination").hidden=kind()!=="Voyage";
    $('[data-pc="sheet"]').disabled=!doc;
    draw();
    $(".info").textContent=info(doc)+" "+
      (annual()?"Récurrence annuelle à partir de la prochaine occurrence. ":"Durée fournie par le MJ. ")+
      "Fiche inchangée. Utilisez un intitulé sans secret.";
  }
  function draw(){
    const items=upcoming().filter(e=>!$(".filter").checked||($(".subject").value?e.subjects.includes($(".subject").value):!e.subjects.length)),list=$(".pc-scroll");
    items.sort((x,y)=>!x.target||!y.target?Number(!x.target)-Number(!y.target):Number(x.delta<0)-Number(y.delta<0)||(x.delta<0?y.at-x.at:x.at-y.at));
    list.innerHTML=items.map((e,i)=>`<div class="pc-line ${e.delta<0?"pc-past":e.delta<3600?"pc-soon":""}"><span class="pc-grow"><small>${e.status??[fmt(e.target),time(e.target),remaining(e.delta)].join(" · ")}</small>
      <strong>${esc(e.title)}</strong>
      ${e.subjects.length?"<small>"+e.subjects.map(id=>esc(docs.find(d=>d[0]===id)?.[1]??"Autre lien · "+id)).join(" / ")+"</small>":""}${e.age==null?"":"Âge actuel · "+e.age+" ans"} </span>${btn("open"+i,"Note")}</div>`).join("")||"Aucune échéance enregistrée par le module.";
    items.forEach((e,i)=>{
      const button=list.querySelector(`[data-pc="open${i}"]`);
      button.disabled=typeof api()?.openNote!=="function";
      if(button.disabled)button.title="Ouvrez cette note dans Calendaria.";
      button.onclick=()=>run(async()=>{
        const calendar=consult();
        if(typeof calendar.openNote!=="function")return "Ouvrez cette note dans Calendaria.";
        await calendar.openNote(e.id);
        return "Note ouverte.";
      });
    });
  }
  $(".filter").onchange=draw;
  $('[data-pc="sheet"]').onclick=()=>run(async()=>{
    const d=subject()?.[2];
    if(!d)return "Aucun sujet.";
    await d.sheet.render(true);
    return "Fiche ouverte.";
  });
  composer.ontoggle=updateCaption;
  $(".type").onchange=$(".subject").onchange=refresh;
  $('[data-pc="compute"]').onclick=()=>run(calculate);
  function calculate(){
    const a=consult(),delta=$(".duration").valueAsNumber*Number($(".unit").value);
    if(!Number.isSafeInteger(delta)||delta<=0||delta>315576000)throw Error("Précisez une durée positive de dix ans au plus ou saisissez la date.");
    const d=a.timestampToDate(a.dateToTimestamp(a.getCurrentDateTime())+delta);
    for(const f of ["day","month","year"]) $("."+f).value=d[f];
    $(".hour").value=time(d);
    return "Échéance calculée · "+fmt(d)+" à "+time(d);
  }
  $('[data-pc="save"]').onclick=()=>run(async()=>{
    const a=check(),d=read(),now=a.getCurrentDateTime(),subjectId=subject()?.[0]??"";
    if(!valid(d,a))throw Error("Date inexistante. Vérifiez le jour et l’année.");
    if(annual()&&key(d)>key(now))throw Error("La date d’origine est dans le futur.");
    const start=annual()?annualNext(d,now,a):d;
    const port=kind()==="Voyage"?docs.find(([id])=>id===$(".port").value):null;
    const name=[$(".title").value.trim(),subject()?.[1],port?.[1]].filter(Boolean).join(" · ");
    if(!name)throw Error("Indiquez un intitulé ou liez une fiche.");
    const title=kind()+" · "+name;
    if(!annual()&&a.dateToTimestamp(start)<a.dateToTimestamp(now))throw Error("Choisissez une échéance à venir.");
    const subjects=[...new Set([subjectId,port?.[0]].filter(Boolean))];
    const similar=()=>inventory(a).find(({n,native})=>{
      const data=n.flagData;
      return !native&&n.name===title&&data?.startDate&&a.dateToTimestamp(data.startDate)===a.dateToTimestamp(start);
    });
    const inspectExisting=async row=>{
      if(!row.page?.getFlag?.(MODULE,"plan")&&a.openNote)await a.openNote(row.n.id);
      return "Note déjà présente à cette heure. Vérifiez ses liens dans Calendaria avant tout nouvel ajout.";
    };
    const prior=similar();
    if(prior)return inspectExisting(prior);
    if(!await confirm("Ajouter une note à Calendaria",title+" · "+fmt(start)+" à "+time(start)+(annual()?" · chaque année":"")+"\n\n"+notePrivacy+" Vérifiez aussi les noms des fiches liées."))return "Annulé.";
    if(check()!==a)throw Error("Calendrier modifié. Recommencez.");
    const concurrent=similar();
    if(concurrent)return inspectExisting(concurrent);
    const rule=annual()?config({annual:{month:d.month,day:d.day},title},start.year).conditionTree:null;
    const page=await check().createNote({name:title,content:`<p>${esc(title)}</p>`+(annual()?"<p>Origine · "+fmt(d)+"</p>":""),startDate:start,
      subjects,conditionTree:rule,allDay:false,openSheet:false,visibility:"secret",
      reminderType:$(".remind").checked?"toast":"none",reminderTargets:"gm",icon:"fas fa-clock",color:"#2698a8"});
    if(!page)throw Error("Échéance non créée.");
    try{
      await page.setFlag(MODULE,"plan",{subject:subjectId,port:port?.[0]??"",kind:kind(),annual:annual(),birth:kind()==="Anniversaire"?d:null});
      if(!page.getFlag?.(MODULE,"plan"))throw Error("Lien absent");
    }catch{
      try{await a.openNote?.(page.id);}catch{}
      return "Note créée dans Calendaria, association Polaris non confirmée. Vérifiez la note avant de réessayer.";
    }
    draw();composer.open=false;
    return "Note créée. Les modifications se font dans Calendaria.";
  });
  const cycles=bindCycles({panel,run,read,valid,subject});
  mountVoyages({panel,run,transfer:p=>{
    const d=a.timestampToDate(Math.ceil(p.arrival/60)*60);
    composer.open=true;
    $(".type").value="Voyage";
    const linked=docs.some(([id,,doc])=>id===p.ship&&doc.type==="vehicle");
    $(".subject").value=linked?p.ship:"";$(".port").value="";
    $(".title").value=p.origin+" → "+p.rows.at(-1).port+(linked||!p.name?"":" · "+p.name);
    for(const f of ["day","month","year"])$("."+f).value=d[f];
    $(".hour").value=time(d);
    $(".duration").value="";
    $(".remind").checked=false;
    $(".filter").checked=false;
    refresh();
  }});
  refresh();
  return ()=>{draw();cycles();};
}
