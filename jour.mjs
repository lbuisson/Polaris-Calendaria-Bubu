import {active,api,btn,CALENDAR,consult,esc,fmt,norm,options,MODULE} from "./core.mjs";
import {regional,period,reliability} from "./reseau.mjs";
import {links} from "./liaisons.mjs";
import {belongs,readLedger} from "./registre.mjs";

export function validDay({year:y,month:m,day:d}){
  if(![y,m,d].every(Number.isInteger)||y<0||y>9999||m<1||m>12)return false;
  const leap=y%4===0&&(y%100!==0||y%400===0);
  return d>=1&&d<=[31,leap?29:28,31,30,31,30,31,31,30,31,30,31][m-1];
}
// Un circuit contient la date de circulation dans sa région, indépendamment du fait.
const routes=["Hégémonie","Ligue Rouge","République du Corail","Alliance Polaire"]
  .flatMap(zone=>regional(zone).map(w=>({...w,zone})));
export function broadcasts(events,{view,year,month,day,zone="",query="",book="",topic=""},qualifies){
  const byId=new Map(events.map(e=>[e.id,e]));
  return routes.filter(w=>{
    if(zone&&zone!==w.zone||view!=="all"&&w.year!==year)return false;
    if(["month","day"].includes(view)&&w.month!==month||view==="day"&&w.day&&w.day!==day)return false;
    const e=byId.get(w.fact);
    if(e?.optional||topic&&topic!=="report"&&(!e||!qualifies(e,topic)))return false;
    if(book&&!norm(w.source).includes(norm(book)))return false;
    return norm([w.zone,w.text,w.source,e?.title,e?.summary].join(" ")).includes(norm(query.trim()));
  }).map(w=>({id:w.id+"@"+w.zone,wire:w,fact:byId.get(w.fact),date:w,
    label:period(w)+" · "+w.zone+(w.day?"":" · jour inconnu"),title:w.text}));
}
export function transmission(id,logs){
  const sent=logs.filter(r=>!r.voided&&r.id===id);
  if(!sent.length)return "<small>Envoi non vérifié</small>";
  return `<details><summary>Envois enregistrés · ${sent.length}</summary>${sent.map(r=>
    `<p>${esc(fmt(r.date))} · ${esc(r.to)}${r.place?" · "+esc(r.place):""}</p><small>${esc(r.text)}</small>`).join("")}
    <small>Un envoi ne confirme pas la lecture.</small></details>`;
}
export function bulletin({wire:w,fact:e},logs){
  return `<small>Diffusion · ${esc(w.zone)} · ${esc(period(w))}${w.day?"":" · jour inconnu"}</small>
    <h2>${esc(reliability(w.id))}</h2><p>${esc(w.text)}</p><small>${esc(w.source)}</small>
    <p>${esc(w.truth)}</p>${transmission(w.id,logs)}
    ${e?`<button type="button" class="pc-brief" data-link="${esc(e.id)}">Voir le fait · ${esc(e.when)} · ${esc(e.title)}</button>`:""}`;
}
export function deliveryScope(place){
  const group=readLedger("groups").find(g=>g.name===place);
  return readLedger("deliveries").filter(row=>!place||group&&belongs(row,group));
}
export function chronicle(date,uuid=""){
  const a=consult();
  if(!validDay(date)||!a.showChronicle)throw Error("Vérifiez la date et la disponibilité de la Chronique.");
  if(uuid&&!links().some(([id,,doc])=>id===uuid&&doc.visible!==false))
    throw Error("Sujet indisponible. Choisissez un autre document.");
  const day={year:date.year,month:date.month-1,dayOfMonth:date.day-1};
  return a.showChronicle({calendarId:CALENDAR,startDate:day,endDate:{...day},subjectFilter:uuid?[uuid]:[],categoryFilter:[]});
}
export async function pickDay(date){
  const a=consult();
  if(!a.showDatePicker)return a.getCurrentDateTime();
  const d=await a.showDatePicker({date:{...date},showTime:false,title:"Polaris · Consulter une date"});
  if(!d)return null;
  if(consult()!==a||!validDay(d))throw Error("Calendrier ou date modifié. Recommencez la consultation.");
  return d;
}
const registered=new WeakSet();
export function registerConsultation(open){
  const a=api(),point=a?.widgetPoints?.BIGCAL_ACTIONS;
  if(!game.user?.isGM||!point||!a.registerWidget||registered.has(a))return;
  try{
    if(a.registerWidget(MODULE,{id:"consulter",type:"button",insertAt:point,icon:"fa-solid fa-anchor",
      label:"Polaris",tooltip:"Polaris · Consulter une date",onClick:async()=>{
        try{
          const d=await pickDay(consult().getCurrentDateTime());
          if(d&&active()&&game.user.isGM)await open(d);
        }catch(e){ui.notifications.warn(e.message);}
      }})!==false)registered.add(a);
  }catch(e){console.warn(MODULE,"Raccourci Calendaria indisponible",e);}
}
export function dayTools(){
  return `<div class="pc-consult pc-row" hidden><div class="pc-grow"><small class="pc-played"></small>
    <strong class="pc-consulted"></strong></div>${btn("pickDay","Choisir une date")}${btn("backToday","Revenir au jour joué")}</div>
    <div class="pc-row pc-chronicle" hidden><select class="pc-subject pc-grow" aria-label="Sujet de la Chronique"></select>${btn("readDay","Chronique du jour")}</div>`;
}
export function subjectOptions(selected){
  const docs=links().filter(([,,d])=>d.visible!==false);
  if(selected&&!docs.some(([id])=>id===selected))docs.unshift([selected,"Sujet indisponible"]);
  return options([["","Tous les sujets de la Chronique"],...docs],selected);
}
