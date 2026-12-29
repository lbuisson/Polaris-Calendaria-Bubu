import {primary} from "./core.mjs";
import {loadLedger,legacy,writable} from "./coffre.mjs";
import {consider,played,discardReview} from "./temps.mjs";
import {advance} from "./seance.mjs";
import {alertCycles,upcomingCycles} from "./cycles.mjs";
import {readLedger,record,places,bindPlaces} from "./registre.mjs";
import {active,api,check,btn,esc,fmt,key,options,readJSON,MODULE,restrictedFeast} from "./core.mjs";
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
export function gazette({events,panel,run,place,zone,changed}){
  if(!active()){panel.textContent="Sélectionnez le calendrier Polaris pour composer la gazette.";return;}
  panel.innerHTML=`${places()}<div class="pc-row"><strong>Gazette des profondeurs</strong><select class="period" aria-label="Période">${options([["day","Aujourd’hui"],["week","7 derniers jours"],["month","Mois en cours"]],"week")}</select>
   ${btn("refresh","Actualiser")}</div>${permissions()}${reveal()}<div class="pc-scroll"></div>
   ${destinations(true)}${btn("issue","Prévisualiser la gazette","pc-main")}
   <small>Seuls les titres et les textes cochés sont transmis. Les nouvelles datées au mois apparaissent dans le numéro mensuel. Contrôlez les régimes et la période de votre campagne.</small><details class="history"></details>`;
  const $=s=>panel.querySelector(s),send=delivery(panel,run);
  let rows=[],date;
  function refresh(){
    date=api().getCurrentDateTime();
    rows=edition(events,date,$(".period").value,api(),$(".unlock").checked,$(".reveal").checked,panel.dataset.zone);
    $(".pc-scroll").innerHTML=rows.map((e,i)=>`<label class="pc-line"><input type="checkbox" value="${i}"><span><strong>${esc(e.label)}</strong>${esc(e.text)}<small>MJ · ${esc(e.source)} ${esc(e.note)}</small></span></label>`).join("")||"Aucune fête ou nouvelle documentée pour cette période.";
  }
  $(".reveal").onchange=$(".unlock").onchange=$(".period").onchange=$('[data-pc="refresh"]').onclick=refresh;
  $('[data-pc="issue"]').onclick=()=>run(()=>{
    if(key(date)!==key(check().getCurrentDateTime())){refresh();return "La date a changé. Vérifiez la sélection.";}
    return send("Gazette des profondeurs · "+fmt(date),Array.from(panel.querySelectorAll(".pc-scroll :checked"),x=>rows[Number(x.value)]));
  });
  bindPlaces(panel,run,refresh,{place,zone,changed});
}
const get=k=>game.settings.get(MODULE,k);
let previous="",dispatch=Promise.resolve();
let openBoard,manipulating=false;
function hudFrame(hud){
  const view=hud.ownerDocument.defaultView;
  const initial=get("clockFrame")||{};
  const clamp=(n,max)=>Math.round(Math.max(0,Math.min(n,max)));
  const place=(left,top,width)=>{
    hud.style.width=Math.min(view.innerWidth,Math.max(190,Math.min(460,width)))+"px";
    hud.style.left=clamp(left,view.innerWidth-hud.offsetWidth)+"px";
    hud.style.top=clamp(top,view.innerHeight-hud.offsetHeight)+"px";
    hud.style.bottom="auto";
  };
  if([initial.left,initial.top,initial.width].every(Number.isFinite))place(initial.left,initial.top,initial.width);
  else place(85,view.innerHeight-hud.offsetHeight-85,214);
  const control=id=>hud.querySelector(`[data-pc="${id}"]`);
  control("hide").onclick=()=>game.settings.set(MODULE,"clock",false);
  control("compact").onclick=()=>game.settings.set(MODULE,"compact",!get("compact"));
  control("hide").title="Masquer l’horloge";
  control("compact").title=get("compact")?"Déployer l’horloge":"Réduire à la date et à l’heure";
  for(const [handle,resize] of [[hud.querySelector(".pc-grip"),false],[hud.querySelector(".pc-size"),true]]){
    handle.onpointerdown=e=>{
      if(e.button!==0||manipulating)return;
      e.preventDefault();e.stopPropagation();
      handle.setPointerCapture(e.pointerId);
      manipulating=true;
      const {left,top,width}=hud.getBoundingClientRect();
      handle.onpointermove=p=>{
        if(p.pointerId!==e.pointerId)return;
        const x=p.clientX-e.clientX,y=p.clientY-e.clientY;
        if(resize)place(left,top,width+x);
        else place(left+x,top+y,width);
      };
      handle.onlostpointercapture=()=>{
        manipulating=false;
        handle.onpointermove=handle.onlostpointercapture=null;
        const {left,top,width}=hud.getBoundingClientRect();
        game.settings.set(MODULE,"clockFrame",{left,top,width}).then(clock).catch(err=>ui.notifications.error(err.message));
      };
    };
  }
}
function clock(){
  if(manipulating)return;
  document.getElementById("pc-clock")?.remove();
  if(!active()||!get("clock"))return;
  const gm=game.user.isGM,d=api().getCurrentDateTime();
  const hud=document.createElement("aside");
  hud.id="pc-clock";hud.className="pc-hud";
  hud.innerHTML=`<div class="pc-grip" title="Déplacer l’horloge"><small>⠿ ALLIANCE AZURE</small><strong>${time(d)}</strong><span>${fmt(d)}</span></div>
    ${btn("compact",get("compact")?"+":"−")}${btn("hide","×")}<div class="pc-size" title="Régler la largeur">◢</div>`;
  const cycle=ambience(d,get("profile"),get("day"),get("night"));
  if(!get("compact")){
    if(cycle)hud.insertAdjacentHTML("beforeend",`<small>${esc(cycle)}</small>`);
    if(gm){
      const future=[...upcoming(),...upcomingCycles()].filter(e=>e.delta>=0).sort((a,b)=>a.at-b.at);
      const next=future[0],watch=future.find(e=>e.kind==="Quart de service");
      if(watch&&watch!==next)hud.insertAdjacentHTML("beforeend",`<small>Relève · ${esc(watch.title)} · ${time(watch.target)}</small>`);
      if(next)hud.insertAdjacentHTML("beforeend",`<small>MJ · ${esc(next.title)} · ${remaining(next.delta)}</small>`);
      const count=wires.filter(w=>w.day&&key(w)===key(d)).length;
      if(count)hud.insertAdjacentHTML("beforeend",`<small>${count} dépêche(s) datée(s)</small>`);
      hud.insertAdjacentHTML("beforeend",`<div class="pc-time-actions">${btn("board","Séance")}${btn("h","+1 h")}${btn("d","+1 j")}</div>`);
      hud.querySelector('[data-pc="board"]').onclick=()=>openBoard?.();
      for(const [id,n] of [["h",3600],["d",86400]])hud.querySelector(`[data-pc="${id}"]`).onclick=async()=>{
        try{await advance(await readJSON("chronologie.json"),"",n);}
        catch(e){ui.notifications.error(e.message);}
      };
    }
  }
  document.body.append(hud);
  hudFrame(hud);
}
export {clock};
export function crossed(start,end){
  return wires.filter(w=>w.day&&w.auto&&key(start)<key(w)&&key(w)<=key(end));
}
async function tick(t,delta,approved){
  if(!active()){discardReview();return clock();}
  await loadLedger(primary()&&delta>0&&game.users?.some?.(u=>u.active&&u.isGM&&u!==game.user));
  const a=api(),now=a.timestampToDate(t),minute=key(now)+":"+time(now);
  if(previous!==minute){previous=minute;clock();}
  if(!primary()||delta<=0||legacy()){discardReview();return;}
  if(!approved){
    consider(t,delta,(start,end)=>get("alerts")&&crossed(a.timestampToDate(start),a.timestampToDate(end)).some(w=>!readLedger("alerts").includes(w.id)));
    return;
  }
  await processDue(t,delta);
}
export async function processDue(t,delta){
  await writable();
  const a=api(),now=a.timestampToDate(t);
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
export function initWatch(showBoard){
  openBoard=showBoard;
  game.settings.register(MODULE,"clockFrame",{scope:"client",config:false,type:Object,default:{}});
  game.settings.register(MODULE,"compact",{scope:"client",config:false,type:Boolean,default:false,onChange:()=>clock()});
  globalThis.addEventListener?.("resize",()=>{if(document.getElementById("pc-clock"))clock();});
  initCycle();
  game.settings.register(MODULE,"clock",{name:"Horloge de l’Alliance Azure",hint:"Affichage individuel. Seul le MJ voit les échéances et les commandes.",scope:"client",config:true,type:Boolean,default:false,onChange:()=>clock()});
  game.settings.register(MODULE,"alerts",{name:"Veille automatique des dépêches datées",hint:"Après une avance Polaris ou un bilan confirmé, les MJ reçoivent les nouvelles dont le jour de diffusion est connu.",scope:"world",config:true,type:Boolean,default:false,restricted:true});
}
export function hooks(refresh=()=>{}){
  // Foundry ne bloque pas son hook ready pendant l’initialisation asynchrone de Calendaria.
  // Le rendu est idempotent, y compris si le calendrier est déjà disponible.
  Hooks.once("ready",async()=>{try{await loadLedger();clock();}catch(e){ui.notifications.error(e.message);}});
  Hooks.once("calendaria.ready",()=>{clock();refresh();});
  Hooks.on("updateJournalEntry",(doc,fields)=>{
    if(game.user.isGM&&fields?.flags?.[MODULE]?.cycles){clock();refresh();}
  });
  Hooks.on("updateWorldTime",(t,delta,options,user)=>{
    const approved=played(t,delta,user);
    if(!primary())discardReview();
    dispatch=dispatch.then(()=>tick(t,delta,approved)).finally(()=>refresh(true)).catch(e=>{console.warn(MODULE,e);if(game.user.isGM)ui.notifications?.warn?.(e.message);});
    return dispatch;
  });
  for(const name of ["createJournalEntryPage","updateJournalEntryPage","deleteJournalEntryPage"]){
    Hooks.on(name,page=>{
      if(game.user.isGM&&page.getFlag?.(MODULE,"plan")){clock();refresh();}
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
