import {api,btn,check,confirm,esc,fmt,pad} from "./core.mjs";
import {readLedger,record} from "./registre.mjs";

// Libellés des secteurs enregistrés par la 3.3.0. Aucun recalcul des trajets.
export const sectors=[["","Sans secteur"],["pa0185","Sud de Horn"],["pa0226","Léis · liaisons terrestres"],["pa0311","Bermude"],["pa0157","Fuego Liberdad"],["pa0158","Contexte · Foreurs"]];
const stamp=d=>fmt(d)+" · "+pad(d.hour)+":"+pad(d.minute);
const span=min=>[Math.floor(min/1440)+" j",Math.floor(min%1440/60)+" h",min%60+" min"].filter(s=>!s.startsWith("0 ")).join(" ")||"0 min";
const now=a=>a.dateToTimestamp(a.getCurrentDateTime());
export function logEvent(v,action,t,note){
  if(v.state==="arrived"||!Number.isFinite(t)||v.log.at(-1)?.t>t)throw Error("Vérifiez l’ordre des événements de bord.");
  const state={planned:{depart:"sailing"},sailing:{pause:"paused",arrive:"arrived"},paused:{resume:"sailing"}}[v.state]?.[action];
  if(!state&&(action!=="note"||!note.trim()))throw Error("Saisissez une observation ou vérifiez l’état du voyage.");
  return {...v,state:state??v.state,log:[...v.log,{action,t,note:note.trim()}]};
}
const labels={depart:"Départ réel",pause:"Interruption",resume:"Reprise",arrive:"Arrivée réelle",note:"Observation"};
const states={planned:"Prévu",sailing:"En mer",paused:"Interrompu",arrived:"Arrivé"};
const actions={planned:["depart"],sailing:["pause","arrive"],paused:["resume"],arrived:[]};
function summary(plan,a){
  const date=t=>stamp(a.timestampToDate(t));
  return `<div class="pc-v-summary"><strong>Arrivée estimée · ${date(plan.arrival)}</strong>
   <small>${Number(plan.miles.toFixed(2))} milles · ${span(plan.sea)} en mer · ${span(plan.stops)} à quai${plan.end!==plan.arrival?" · fin du dernier arrêt "+date(plan.end):""}</small></div>
   ${plan.rows.map((r,i)=>`<div class="pc-stage"><b>${i+1} · ${esc(r.port)}</b> · ${date(r.arrive)}
    <small>${esc(r.miles)} milles à ${esc(r.knots)} nœuds${r.depth==null?"":" · "+esc(r.depth)+" m"} · ${span(r.minutes)} de trajet${r.stopMinutes?" · arrêt "+span(r.stopMinutes):""} · ${esc(sectors.find(s=>s[0]===r.sector)?.[1])}</small>
    ${r.warning?`<div class="pc-hazard"><b>${esc(r.warning.title)}</b> · ${esc(r.warning.period)}<br>${esc(r.warning.summary)} <small>${esc(r.warning.source)} · durée théorique à revoir avec le MJ</small></div>`:""}</div>`).join("")}`;
}
export function mountVoyages({panel,run,transfer}){
  // Conserver les voyages du monde tels quels. Un monde neuf garde le formulaire seul.
  if(!readLedger("voyages").length)return;
  const a=api(),body=panel.ownerDocument.createElement("section");
  body.append(...panel.childNodes);
  panel.innerHTML=`<div class="pc-row pc-switch">${btn("notesTab","Notes et rappels")}${btn("logTab","Carnet de bord")}</div>`;
  const book=panel.ownerDocument.createElement("section");
  panel.append(body,book);
  const $=s=>panel.querySelector(s),button=id=>$(`[data-pc="${id}"]`);
  function paintLog(focus){
    const trips=[...readLedger("voyages")].reverse();
    book.innerHTML=`<p>Voyages enregistrés · Les étapes et horaires prévus restent ceux du carnet d’origine. Vous pouvez terminer un voyage en cours.</p>` + (trips.map((v,i)=>`<details ${(focus==null?i===0:v.id===focus)?"open":""}><summary>${esc(v.title)} · ${states[v.state]}</summary>
      <p>Départ prévu · ${stamp(a.timestampToDate(v.start))}</p>${summary(v,a)}
      ${v.log.map(x=>`<p>${stamp(a.timestampToDate(x.t))} · <strong>${labels[x.action]}</strong> ${esc(x.note)}</p>`).join("")}
      ${v.state==="arrived"?"":`<div class="pc-row">${btn("toNotes"+i,"Préparer l’échéance d’arrivée")}<input class="pc-grow note${i}" maxlength="500" aria-label="Observation" placeholder="Observation du MJ">
      ${[...actions[v.state],"note"].map(action=>btn("trip-"+action+i,labels[action])).join("")}</div>`}</details>`).join("")||"Aucun trajet enregistré.");
    trips.forEach((v,i)=>{
      if(v.state==="arrived")return;
      button("toNotes"+i).onclick=()=>run(async()=>{
        if(v.arrival<now(check()))throw Error("Arrivée prévue déjà passée.");
        if(!await confirm("Préparer l’échéance d’arrivée ?",v.title+" · Remplacer le formulaire sans créer de note ?"))return "Annulé.";
        if(v.arrival<now(check()))throw Error("Arrivée prévue déjà passée.");
        const current=readLedger("voyages").find(x=>x.id===v.id);
        if(!current||current.state!==v.state||current.arrival!==v.arrival)throw Error("Carnet modifié. Rouvrez-le.");
        transfer(current);show(0);
        return "Vérifiez l’arrivée puis cliquez sur Ajouter à Calendaria.";
      });
      for(const action of [...actions[v.state],"note"])button("trip-"+action+i).onclick=()=>run(async()=>{
        const t=now(check()),note=$(".note"+i).value;
        const updated=logEvent(v,action,t,note);
        if(!await confirm(labels[action]+" · "+stamp(a.timestampToDate(t)),v.title+"\n"+note))return "Annulé.";
        if(now(check())!==t)throw Error("Heure modifiée. Reprenez la saisie.");
        await record("voyages",all=>{
          const current=all.find(x=>x.id===v.id);
          if(!current||JSON.stringify(current)!==JSON.stringify(v))throw Error("Carnet modifié. Rouvrez-le.");
          return all.map(x=>x.id===v.id?updated:x);
        });
        paintLog(v.id);return "Carnet actualisé.";
      });
    });
  }
  function show(index){
    [body,book].forEach((el,i)=>{el.hidden=i!==index;});
    ["notesTab","logTab"].forEach((id,i)=>button(id).setAttribute("aria-pressed",String(index===i)));
    if(index===1)paintLog();
    panel.scrollTop=0;
  }
  ["notesTab","logTab"].forEach((id,i)=>button(id).onclick=()=>show(i));
  show(0);
}
