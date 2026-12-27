import {alertCycles,upcomingCycles} from "./cycles.mjs";
import {readLedger,record,places,groupAt,bindPlaces} from "./registre.mjs";
import {active,api,check,btn,esc,fmt,key,options,confirm,MODULE,restrictedFeast} from "./core.mjs";
import {wires,regional,period,available,permissions,reveal,delivery,destinations,transmit,audience} from "./reseau.mjs";
import {upcoming,remaining,time} from "./agenda.mjs";
import {holiday,usages} from "./milieu.mjs";

export function edition(events,d,mode,a=api(),release=false,secrets=false,zone=""){
  const start=mode==="week"?a.addDays(d,-6):mode==="month"?{...d,day:1}:d;
  const within=t=>key(t)>=key(start)&&key(t)<=key(d);
  const items=[];
  for(const w of regional(zone)){
    const show=w.day?within(w):mode==="month"&&w.month===d.month&&w.year===d.year;
    if(show&&available(w,d,release))items.push({id:w.id,label:period(w)+" · Rumeur",text:w.text,source:w.source,note:w.truth,at:key(w)});
  }
  for(const e of events.filter(e=>e.annual&&(!zone||zone===e.nation)&&(secrets||!restrictedFeast(e)))){
    for(let year=start.year;year<=d.year;year++){
      const t=holiday(e,year);
      if(t&&within(t))items.push({id:e.id+"-"+year,restricted:restrictedFeast(e),label:fmt(t)+" · "+e.title,text:[e.summary,usages[e.id]].filter(Boolean).join(" "),source:e.source,note:e.id==="pa0371"&&year>=569?"Vérifier la situation de Viramis avant partage.":"",at:key(t)});
    }
  }
  return items.sort((x,y)=>x.at-y.at);
}
export function gazette({events,panel,run}){
  if(!active()){panel.textContent="Sélectionnez le calendrier Polaris pour composer la gazette.";return;}
  panel.innerHTML=`${places()}<div class="pc-row"><strong>Gazette des profondeurs</strong><select class="period" aria-label="Période">${options([["day","Aujourd’hui"],["week","7 derniers jours"],["month","Mois en cours"]],"week")}</select>
   ${btn("refresh","Actualiser")}</div>${permissions()}${reveal()}<div class="pc-scroll"></div>
   ${destinations(true)}${btn("issue","Prévisualiser la gazette","pc-main")}
   <small>Seuls les titres et les textes cochés sont transmis. Les nouvelles datées au mois apparaissent dans le numéro mensuel. Contrôlez les régimes et la période de votre campagne.</small><details class="history"></details>`;
  const $=s=>panel.querySelector(s),send=delivery(panel,run);
  let rows=[],date;
  function refresh(){
    date=api().getCurrentDateTime();
    rows=edition(events,date,$(".period").value,api(),$(".unlock").checked,$(".reveal").checked,groupAt(panel)?.zone);
    $(".pc-scroll").innerHTML=rows.map((e,i)=>`<label class="pc-line"><input type="checkbox" value="${i}"><span><strong>${esc(e.label)}</strong>${esc(e.text)}<small>MJ · ${esc(e.source)} ${esc(e.note)}</small></span></label>`).join("")||"Aucune fête ou nouvelle documentée pour cette période.";
  }
  $(".reveal").onchange=$(".unlock").onchange=$(".period").onchange=$('[data-pc="refresh"]').onclick=refresh;
  $('[data-pc="issue"]').onclick=()=>run(()=>{
    if(key(date)!==key(check().getCurrentDateTime())){refresh();return "La date a changé. Vérifiez la sélection.";}
    return send("Gazette des profondeurs · "+fmt(date),Array.from(panel.querySelectorAll(".pc-scroll :checked"),x=>rows[Number(x.value)]));
  });
  bindPlaces(panel,run,refresh);
}
const get=k=>game.settings.get(MODULE,k);
let previous="",dispatch=Promise.resolve();
export function clock(){
  document.getElementById("pc-clock")?.remove();
  if(!active()||!get("clock"))return;
  const gm=game.user.isGM,d=api().getCurrentDateTime();
  const hud=document.createElement("aside");
  hud.id="pc-clock";hud.className="pc-hud";
  hud.innerHTML=`<small>ALLIANCE AZURE</small><strong>${time(d)}</strong><span>${fmt(d)}</span>${btn("hide","×")}`;
  hud.querySelector("button").onclick=()=>game.settings.set(MODULE,"clock",false);
  const cycle=ambience(d,get("profile"),get("day"),get("night"));
  if(cycle)hud.insertAdjacentHTML("beforeend",`<small>${esc(cycle)}</small>`);
  if(gm){
    const future=[...upcoming(),...upcomingCycles()].filter(e=>e.delta>=0).sort((a,b)=>a.at-b.at);
    const next=future[0],watch=future.find(e=>e.kind==="Quart de service");
    if(watch&&watch!==next)hud.insertAdjacentHTML("beforeend",`<small>Relève · ${esc(watch.title)} · ${time(watch.target)}</small>`);
    if(next)hud.insertAdjacentHTML("beforeend",`<small>MJ · ${esc(next.title)} · ${remaining(next.delta)}</small>`);
    const count=wires.filter(w=>w.day&&key(w)===key(d)).length;
    if(count)hud.insertAdjacentHTML("beforeend",`<small>${count} dépêche(s) datée(s)</small>`);
    hud.insertAdjacentHTML("beforeend",`<div>${btn("h","+1 h")}${btn("d","+1 j")}</div>`);
    for(const [id,n] of [["h",3600],["d",86400]])hud.querySelector(`[data-pc="${id}"]`).onclick=async()=>{
      try{if(await confirm("Temps du monde","Avancer le temps de "+(id==="h"?"1 heure":"1 jour")+" pour toute la table ?"))await check().advanceTime(n);}
      catch(e){ui.notifications.error(e.message);}
    };
  }
  document.body.append(hud);
}
export function crossed(start,end){
  return wires.filter(w=>w.day&&w.auto&&key(start)<key(w)&&key(w)<=key(end));
}
async function tick(t,delta){
  if(!active())return clock();
  const a=api(),now=a.timestampToDate(t),minute=key(now)+":"+time(now);
  if(previous!==minute){previous=minute;clock();}
  if(!game.user.isGM||game.users.activeGM?.id!==game.user.id||delta<=0)return;
  await alertCycles(t,delta,a);
  if(!get("alerts"))return;
  const before=a.timestampToDate(t-delta);
  if(!before||key(before)===key(now))return;
  const due=crossed(before,now);
  const saved=readLedger("alerts");
  const unseen=due.filter(w=>!saved.includes(w.id)&&!game.messages.some(m=>m.getFlag(MODULE,"wireIds")?.includes(w.id)));
  if(!unseen.length)return;
  const sent=await transmit("Veille MJ · Dépêches à relire",unseen.map(w=>({label:period(w),text:w.text})),audience("secret"),{wireIds:unseen.map(w=>w.id)});
  if(sent)await record("alerts",ids=>[...new Set([...ids,...unseen.map(w=>w.id)])]);
}
export function initWatch(){
  initCycle();
  game.settings.register(MODULE,"clock",{name:"Horloge de l’Alliance Azure",hint:"Affichage individuel. Seul le MJ voit les échéances et les commandes.",scope:"client",config:true,type:Boolean,default:false,onChange:()=>clock()});
  game.settings.register(MODULE,"alerts",{name:"Veille automatique des dépêches datées",hint:"À l’avancée du temps, les MJ reçoivent les nouvelles dont le jour de diffusion est connu.",scope:"world",config:true,type:Boolean,default:false,restricted:true});
}
export function hooks(){
  Hooks.once("ready",()=>clock());
  Hooks.on("updateWorldTime",(t,delta)=>{dispatch=dispatch.then(()=>tick(t,delta)).catch(e=>console.warn(MODULE,e));});
  for(const name of ["createJournalEntryPage","updateJournalEntryPage","deleteJournalEntryPage"]){
    Hooks.on(name,page=>{
      if(game.user.isGM&&page.getFlag?.(MODULE,"plan"))clock();
    });
  }
}

// Les heures proviennent de la campagne, les ouvrages ne fixent pas de couvre-feu.
export function ambience(d,profile,day,night){
  if(!profile)return "";
  if(profile==="equinoxe")return "Équinoxe · activité continue";
  if(profile==="station")return "Station · rythme des tours de service";
  if(!Number.isInteger(day)||!Number.isInteger(night)||day<0||day>23||night<0||night>23||day===night)return "";
  const light=day<night?d.hour>=day&&d.hour<night:d.hour>=day||d.hour<night;
  if(profile==="corail")return light?"Capitale du Corail · jour naturel":"Capitale du Corail · nuit naturelle";
  if(profile==="ambassades")return light?"Ambassades · journée":"Ambassades · éclairage tamisé";
  return light?"Cité · éclairage diurne":"Cité · éclairage réduit";
}
export function initCycle(){
  const schedule={scope:"world",config:true,restricted:true,onChange:()=>clock()};
  game.settings.register(MODULE,"profile",{...schedule,name:"Rythme de la communauté",type:String,default:"",
    choices:{"":"Désactivé",station:"Station · tours de service",city:"Grande cité",equinoxe:"Équinoxe",ambassades:"Équinoxe · ambassades",corail:"Capitale du Corail"},
    hint:"Livre de base 1, PDF 93 et Équinoxe, PDF 9. Indication sur l’horloge uniquement. Ne modifie pas les scènes."});
  for(const [k,name] of [["day","Début du jour"],["night","Début de la nuit"]]){
    game.settings.register(MODULE,k,{...schedule,name,type:Number,default:-1,hint:"Heure de campagne de 0 à 23. Laissez −1 pour ne pas imposer d’horaire."});
  }
}
