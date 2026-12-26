import {active,api,check,btn,esc,fmt,key,options,confirm,MODULE} from "./core.mjs";
import {wires,period,delivery,destinations,transmit,audience} from "./reseau.mjs";
import {upcoming,remaining,time} from "./agenda.mjs";
import {holiday,usages} from "./milieu.mjs";

export function edition(events,d,mode,a=api()){
  const start=mode==="week"?a.addDays(d,-6):mode==="month"?{...d,day:1}:d;
  const within=t=>key(t)>=key(start)&&key(t)<=key(d);
  const items=[];
  for(const w of wires){
    const show=w.day?within(w):mode==="month"&&w.month===d.month&&w.year===d.year;
    if(show)items.push({label:period(w)+" · Rumeur",text:w.text,source:w.source,note:w.truth,at:key(w)});
  }
  for(const e of events.filter(e=>e.annual)){
    for(let year=start.year;year<=d.year;year++){
      const t=holiday(e,year);
      if(t&&within(t))items.push({label:fmt(t)+" · "+e.title,text:[e.summary,usages[e.id]].filter(Boolean).join(" "),source:e.source,at:key(t)});
    }
  }
  return items.sort((x,y)=>x.at-y.at);
}
export function gazette({events,panel,run}){
  if(!active()){panel.textContent="Sélectionnez le calendrier Polaris pour composer la gazette.";return;}
  panel.innerHTML=`<div class="pc-row"><strong>Gazette des profondeurs</strong><select class="period" aria-label="Période">${options([["day","Aujourd’hui"],["week","7 derniers jours"],["month","Mois en cours"]],"week")}</select>
   ${btn("refresh","Actualiser")}</div><div class="pc-scroll"></div>
   ${destinations()}${btn("issue","Prévisualiser la gazette","pc-main")}
   <small>Seuls les titres et les textes cochés sont transmis. Les nouvelles datées au mois apparaissent dans le numéro mensuel. Contrôlez les régimes et la période de votre campagne.</small>`;
  const $=s=>panel.querySelector(s),send=delivery(panel);
  let rows=[],date;
  function refresh(){
    date=api().getCurrentDateTime();
    rows=edition(events,date,$(".period").value);
    $(".pc-scroll").innerHTML=rows.map((e,i)=>`<label class="pc-line"><input type="checkbox" value="${i}"><span><strong>${esc(e.label)}</strong>${esc(e.text)}<small>MJ · ${esc(e.source)} ${esc(e.note)}</small></span></label>`).join("")||"Aucune fête ou nouvelle documentée pour cette période.";
  }
  $(".period").onchange=$('[data-pc="refresh"]').onclick=refresh;
  $('[data-pc="issue"]').onclick=()=>run(()=>{
    if(key(date)!==key(check().getCurrentDateTime())){refresh();return "La date a changé. Vérifiez la sélection.";}
    return send("Gazette des profondeurs · "+fmt(date),Array.from(panel.querySelectorAll(".pc-scroll :checked"),x=>rows[Number(x.value)]));
  });
  refresh();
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
  if(gm){
    const next=upcoming().find(e=>e.delta>=0);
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
  return wires.filter(w=>w.day&&key(start)<key(w)&&key(w)<=key(end));
}
async function tick(t,delta){
  if(!active())return clock();
  const a=api(),now=a.timestampToDate(t),minute=key(now)+":"+time(now);
  if(previous!==minute){previous=minute;clock();}
  if(!game.user.isGM||game.users.activeGM?.id!==game.user.id||delta<=0||!get("alerts"))return;
  const before=a.timestampToDate(t-delta);
  if(!before||key(before)===key(now))return;
  const due=crossed(before,now);
  const unseen=due.filter(w=>!game.messages.some(m=>m.getFlag(MODULE,"wireIds")?.includes(w.id)));
  if(!unseen.length)return;
  await transmit("Veille MJ · Dépêches à relire",unseen.map(w=>({label:period(w),text:w.text})),audience("secret"),{wireIds:unseen.map(w=>w.id)});
}
export function initWatch(){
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
