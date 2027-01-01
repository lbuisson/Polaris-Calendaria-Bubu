import {primary} from "./core.mjs";
import {loadLedger,legacy} from "./coffre.mjs";
import {consider,played,rewind,reviewTime} from "./temps.mjs";
import {cycleNotices} from "./cycles.mjs";
import {readLedger,record,places,bindPlaces} from "./registre.mjs";
import {active,api,check,btn,esc,fmt,key,options,MODULE,restrictedFeast} from "./core.mjs";
import {wires,regional,period,available,permissions,reveal,delivery,destinations,privateByDefault} from "./reseau.mjs";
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
export function gazette({events,panel,run,place,zone,changed}){
  if(!active()){panel.textContent="Sélectionnez le calendrier Polaris pour composer la gazette.";return;}
  panel.innerHTML=`${places()}<div class="pc-row"><strong>Gazette des profondeurs</strong><select class="period" aria-label="Période">${options([["day","Aujourd’hui"],["week","7 derniers jours"],["month","Mois en cours"]],"week")}</select>
   ${btn("refresh","Actualiser")}</div><small>La gazette reprend les textes des ouvrages reformulés pour Polaris. Vos brouillons de dépêches restent séparés.</small>${permissions()}${reveal()}<div class="pc-scroll"></div>
   ${destinations(true)}${btn("issue","Prévisualiser la gazette","pc-main")}
   <small>Seuls les titres et les textes cochés sont transmis. Les nouvelles datées au mois apparaissent dans le numéro mensuel. Contrôlez les régimes et la période de votre campagne.</small><details class="history"></details>`;
  const $=s=>panel.querySelector(s),send=delivery(panel,run);
  let rows=[],date;
  function refresh(){
    privateByDefault(panel);
    date=api().getCurrentDateTime();
    rows=edition(events,date,$(".period").value,api(),$(".unlock").checked,$(".reveal").checked,panel.dataset.zone);
    $(".pc-scroll").innerHTML=rows.map((e,i)=>`<label class="pc-line"><input type="checkbox" value="${i}"><span><strong>${esc(e.label)}</strong>${esc(e.text)}<small>MJ · ${esc(e.source)} ${esc(e.note)}</small></span></label>`).join("")||"Aucune fête ou nouvelle documentée pour cette période.";
  }
  $(".reveal").onchange=$(".unlock").onchange=refresh;
  $(".period").onchange=$('[data-pc="refresh"]').onclick=()=>{
    $(".unlock").checked=false;
    $(".reveal").checked=false;
    refresh();
  };
  $('[data-pc="issue"]').onclick=()=>run(()=>{
    if(key(date)!==key(check().getCurrentDateTime())){refresh();return "La date a changé. Vérifiez la sélection.";}
    return send("Gazette des profondeurs · "+fmt(date),Array.from(panel.querySelectorAll(".pc-scroll :checked"),x=>rows[Number(x.value)]));
  });
  bindPlaces(panel,run,refresh,{place,zone,changed});
}
const get=k=>game.settings.get(MODULE,k);
let dispatch=Promise.resolve();
export function crossed(start,end){
  return wires.filter(w=>w.day&&w.auto&&key(start)<key(w)&&key(w)<=key(end));
}
async function tick(t,delta,approved){
  if(!active()||!primary()||!delta)return;
  await loadLedger(!!game.users?.some?.(u=>u.active&&u.isGM&&u!==game.user));
  if(!primary()||!active()||legacy())return;
  if(delta<0)return rewind(t);
  const a=api();
  const queued=await consider(t,delta,(start,end)=>get("alerts")?
    crossed(a.timestampToDate(start),a.timestampToDate(end)).filter(w=>!readLedger("alerts").includes(w.id)).map(w=>w.id):[],approved);
  if(approved&&queued)await reviewTime(processDue,true);
}
// Préparer les données côté MJ, sans chat, y compris pour les dépêches.
export function processDue(t,delta,wireIds){
  const a=check(),now=a.timestampToDate(t);
  const {cycles,messages}=cycleNotices(t,delta,a);
  const saved=readLedger("alerts");
  const unseen=get("alerts")?crossed(a.timestampToDate(t-delta),now).filter(w=>
    wireIds.includes(w.id)&&!saved.includes(w.id)&&
    !game.messages.some(m=>m.getFlag(MODULE,"wireIds")?.includes(w.id))):[];
  for(const w of unseen)messages.push({label:"Dépêche · "+period(w),text:w.text});
  if(!messages.length)return {};
  return {cycles,alerts:[...saved,...unseen.map(w=>w.id)],
    notices:[...readLedger("notices"),{at:t,messages}]};
}
export function initWatch(refresh){
  initCycle(refresh);
  game.settings.register(MODULE,"alerts",{name:"Veille automatique des dépêches datées",hint:"Après une avance Polaris ou un bilan confirmé, les nouvelles datées apparaissent dans Séance → Alertes MJ, sans message de chat.",scope:"world",config:true,type:Boolean,default:false,restricted:true});
}
export function hooks(refresh=()=>{}){
  // Foundry ne bloque pas son hook ready pendant l’initialisation asynchrone de Calendaria.
  // Le rendu est idempotent, y compris si le calendrier est déjà disponible.
  Hooks.once("ready",async()=>{try{await loadLedger();refresh();}catch(e){ui.notifications.error(e.message);}});
  Hooks.once("calendaria.ready",()=>{refresh();});
  Hooks.on("updateJournalEntry",(doc,fields)=>{
    if(game.user.isGM&&fields?.flags?.[MODULE]?.cycles){refresh();}
  });
  Hooks.on("userConnected",()=>{
    if(game.user?.isGM)loadLedger(true).then(()=>refresh()).catch(e=>ui.notifications.warn(e.message));
  });
  Hooks.on("updateWorldTime",(t,delta,options,user)=>{
    const approved=played(t,delta,user);

    dispatch=dispatch.then(()=>tick(t,delta,approved)).finally(()=>refresh(true)).catch(e=>{console.warn(MODULE,e);if(game.user.isGM)ui.notifications?.warn?.(e.message);});
    return dispatch;
  });
  for(const name of ["createJournalEntryPage","updateJournalEntryPage","deleteJournalEntryPage"]){
    Hooks.on(name,page=>{
      if(game.user.isGM&&page.getFlag?.(MODULE,"plan"))refresh();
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
export function initCycle(refresh=()=>{}){
  const schedule={scope:"world",config:true,restricted:true,onChange:()=>refresh()};
  game.settings.register(MODULE,"profile",{...schedule,name:"Rythme de la communauté",type:String,default:"",
    choices:{"":"Désactivé",station:"Station · tours de service",city:"Grande cité",equinoxe:"Équinoxe",ambassades:"Équinoxe · ambassades",corail:"Capitale du Corail"},
    hint:"Livre de base 1, PDF 93 et Équinoxe, PDF 9. Indication dans Séance pour le MJ. Ne modifie pas les scènes."});
  for(const [k,name] of [["day","Début du jour"],["night","Début de la nuit"]]){
    game.settings.register(MODULE,k,{...schedule,name,type:Number,default:-1,hint:"Heure de campagne de 0 à 23. Laissez −1 pour ne pas imposer d’horaire."});
  }
}
