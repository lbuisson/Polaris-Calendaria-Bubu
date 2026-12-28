import {api,btn,check,confirm,esc,fmt,key,months,options,pad} from "./core.mjs";
import {duration} from "./liaisons.mjs";
import {readLedger,record} from "./registre.mjs";

// Le MJ déclare le secteur de chaque étape. Un arrêt ne constitue pas un transit.
export const sectors=[["","Sans secteur"],["pa0185","Sud de Horn"],["pa0226","Léis · liaisons terrestres"],["pa0311","Bermude"],["pa0157","Fuego Liberdad"],["pa0158","Contexte · Foreurs"]];
const stamp=d=>fmt(d)+" · "+pad(d.hour)+":"+pad(d.minute);
const span=min=>[Math.floor(min/1440)+" j",Math.floor(min%1440/60)+" h",min%60+" min"].filter(s=>!s.startsWith("0 ")).join(" ")||"0 min";
const now=a=>a.dateToTimestamp(a.getCurrentDateTime());
export function itinerary(start,legs,events,a=api()){
  if(!Number.isFinite(start)||!legs.length)throw Error("Précisez le départ et au moins une étape.");
  let cursor=start,sea=0,stops=0,miles=0;
  const rows=legs.map((l,i)=>{
    const from=cursor;
    if(!l.port.trim())throw Error("Saisissez la destination de l’étape "+(i+1)+".");
    if(l.depth!=null&&(!Number.isFinite(l.depth)||l.depth<0))throw Error("Profondeur positive ou nulle attendue.");
    if(!Number.isFinite(l.stop)||l.stop<0)throw Error("Précisez la durée de l’arrêt en heures.");
    const minutes=duration(l.miles,l.knots),stop=Math.round(l.stop*60);
    if(!Number.isSafeInteger(minutes+stop)||minutes<1||sea+stops+minutes+stop>5259600)throw Error("Vérifiez les durées. Le trajet est limité à dix ans.");
    sea+=minutes;stops+=stop;miles+=l.miles;
    const arrive=from+minutes*60;
    cursor=arrive+stop*60;
    const notice=events.find(e=>e.id===l.sector&&e.endDate);
    if(l.sector&&!notice)throw Error("Secteur absent du calendrier. Vérifiez les données.");
    const hit=notice&&key(a.timestampToDate(from))<=key(notice.endDate)&&key(a.timestampToDate(arrive))>=key(notice.date);
    const warning=hit?{title:notice.title,source:notice.source,period:fmt(notice.date)+" → "+fmt(notice.endDate),summary:notice.summary}:null;
    return {...l,from,arrive,minutes,stopMinutes:stop,warning};
  });
  return {start,rows,arrival:rows.at(-1).arrive,end:cursor,sea,stops,miles};
}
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
    <small>${r.miles} milles à ${r.knots} nœuds${r.depth==null?"":" · "+r.depth+" m"} · ${span(r.minutes)} de trajet${r.stopMinutes?" · arrêt "+span(r.stopMinutes):""} · ${esc(sectors.find(s=>s[0]===r.sector)?.[1])}</small>
    ${r.warning?`<div class="pc-hazard"><b>${esc(r.warning.title)}</b> · ${esc(r.warning.period)}<br>${esc(r.warning.summary)} <small>${esc(r.warning.source)} · durée théorique à revoir avec le MJ</small></div>`:""}</div>`).join("")}`;
}
export function mountVoyages({panel,run,events,docs,valid,transfer}){
  const a=api(),d=a.getCurrentDateTime(),body=panel.ownerDocument.createElement("section");
  body.append(...panel.childNodes);
  panel.innerHTML=`<div class="pc-row pc-switch">${btn("notesTab","Notes et rappels")}${btn("routesTab","Itinéraires")}${btn("logTab","Carnet de bord")}</div>`;
  panel.append(body);
  const routes=panel.ownerDocument.createElement("section"),book=panel.ownerDocument.createElement("section");
  panel.append(routes,book);
  const $=s=>panel.querySelector(s),button=id=>$(`[data-pc="${id}"]`);
  routes.className="pc-voyage";
  routes.innerHTML=`<div class="pc-row"><input class="origin pc-grow" placeholder="Port de départ" aria-label="Port de départ" maxlength="80">
    <select class="ship pc-grow" aria-label="Navire">${options([["","Navire non lié"],...docs.filter(x=>x[2].type==="vehicle")])}</select>
    <input class="vessel pc-grow" placeholder="Nom du navire (facultatif)" aria-label="Nom du navire" maxlength="80"></div>
    <div class="pc-row"><select class="departMode" aria-label="Départ"><option value="now">Départ maintenant</option><option value="date">Départ prévu</option></select>
    <span class="pc-depart" hidden><input class="vd" type="number" aria-label="Jour du départ" value="${d.day}"> <select class="vm" aria-label="Mois du départ">${options(months.map((m,i)=>[i+1,m]),d.month)}</select>
    <input class="vy" type="number" aria-label="Année du départ" value="${d.year}"> <input class="vt" type="time" aria-label="Heure du départ" value="${pad(d.hour)}:${pad(d.minute)}"></span>
    ${btn("addLeg","Ajouter une étape")}</div>
    <div class="pc-legs"></div>
    <small>Guide technique · PDF 5. Allure constante. Déclarez le secteur traversé pour voir les périodes documentées. Aucune route déduite.</small>
    <div class="pc-row">${btn("estimate","Calculer le trajet","pc-main")}${btn("toNotes","Préparer une échéance")}${btn("keepTrip","Enregistrer au carnet")}</div>
    <div class="pc-estimate"></div>`;
  let plan=null;
  function reset(){
    plan=null;$(".pc-estimate").replaceChildren();
    button("keepTrip").disabled=button("toNotes").disabled=true;
    $(".pc-depart").hidden=$(".departMode").value!=="date";
  }
  routes.oninput=reset;
  function add(){
    const row=panel.ownerDocument.createElement("div");
    row.className="pc-leg";
    row.innerHTML=`<label>Destination<input class="target" maxlength="80" placeholder="Escale ou arrivée"></label>
     <label>Milles<input class="nm" type="number" step="any" min="0"></label>
     <label>Nœuds<input class="speed" type="number" step="any" min="0"></label>
     <label>Prof. (m)<input class="depth" type="number" min="0" placeholder="—"></label>
     <label>Arrêt (h)<input class="stayH" type="number" min="0" step="any" value="0"></label>
     <label>Secteur<select class="sector">${options(sectors)}</select></label>
     <button type="button" aria-label="Retirer cette étape">×</button>`;
    row.querySelector("button").onclick=()=>{if($(".pc-legs").children.length>1){row.remove();reset();}};
    $(".pc-legs").append(row);reset();
  }
  add();button("addLeg").onclick=add;
  const rows=()=>Array.from($(".pc-legs").children,r=>{
    const f=s=>r.querySelector("."+s);
    return {port:f("target").value.trim(),miles:f("nm").valueAsNumber,knots:f("speed").valueAsNumber,
      depth:f("depth").value===""?null:f("depth").valueAsNumber,stop:f("stayH").valueAsNumber,sector:f("sector").value};
  });
  button("estimate").onclick=()=>run(()=>{
    reset();check();
    let t=now(a);
    if($(".departMode").value==="date"){
      const [hour,minute]=$(".vt").value.split(":").map(Number);
      const start={year:$(".vy").valueAsNumber,month:Number($(".vm").value),day:$(".vd").valueAsNumber,hour,minute,second:0};
      if(!valid(start,a))throw Error("Date de départ inexistante.");
      t=a.dateToTimestamp(start);
    }
    const origin=$(".origin").value.trim(),ship=$(".ship").value;
    if(!origin)throw Error("Précisez le port de départ.");
    const name=docs.find(x=>x[0]===ship)?.[2]?.name||$(".vessel").value.trim();
    const data=itinerary(t,rows(),events,a);
    plan={...data,origin,ship,name,title:[name,origin+" → "+data.rows.at(-1).port].filter(Boolean).join(" · ")};
    $(".pc-estimate").innerHTML=summary(plan,a);
    button("keepTrip").disabled=button("toNotes").disabled=false;
    return plan.rows.some(r=>r.warning)?"Vérifiez les périodes traversées avant de retenir cette estimation.":"Estimation prête. Aucun changement de l’heure de jeu.";
  });
  const checked=()=>{
    check();
    if(!plan||$(".departMode").value==="now"&&plan.start!==now(a))throw Error("Recalculez le trajet à l’heure actuelle.");
    return plan;
  };
  button("toNotes").onclick=()=>run(async()=>{
    const p=checked();
    if(p.arrival<now(a))throw Error("Arrivée déjà passée.");
    if(!await confirm("Préparer une échéance de voyage ?",p.title+" · Remplacer les champs du formulaire sans créer de note ?"))return "Annulé.";
    checked();transfer(p);show(0);return "Vérifiez l’arrivée puis cliquez sur Ajouter à Calendaria.";
  });
  button("keepTrip").onclick=()=>run(async()=>{
    const p=checked();
    const warnings=p.rows.filter(r=>r.warning).map(r=>r.warning.title);
    if(!await confirm("Enregistrer ce trajet privé ?",[p.title,stamp(a.timestampToDate(p.start))+" → "+stamp(a.timestampToDate(p.arrival)),...warnings].join("\n")))return "Annulé.";
    checked();
    await record("voyages",all=>{
      if(all.some(v=>v.title===p.title&&v.start===p.start&&v.ship===p.ship))throw Error("Trajet déjà enregistré.");
      return [...all,{...p,id:all.length+1,state:"planned",log:[]}];
    });
    show(2);return "Trajet inscrit au carnet privé du MJ.";
  });
  function paintLog(){
    const trips=[...readLedger("voyages")].reverse();
    book.innerHTML=trips.map((v,i)=>`<details ${i===0?"open":""}><summary>${esc(v.title)} · ${states[v.state]}</summary>
      <p>Départ prévu · ${stamp(a.timestampToDate(v.start))}</p>${summary(v,a)}
      ${v.log.map(x=>`<p>${stamp(a.timestampToDate(x.t))} · <strong>${labels[x.action]}</strong> ${esc(x.note)}</p>`).join("")}
      ${v.state==="arrived"?"":`<div class="pc-row"><input class="pc-grow note${i}" maxlength="500" aria-label="Observation" placeholder="Observation du MJ">
      ${[...actions[v.state],"note"].map(action=>btn("trip-"+action+i,labels[action])).join("")}</div>`}</details>`).join("")||"Aucun trajet enregistré. Préparez un itinéraire puis enregistrez-le au carnet.";
    trips.forEach((v,i)=>{
      if(v.state==="arrived")return;
      for(const action of [...actions[v.state],"note"])button("trip-"+action+i).onclick=()=>run(async()=>{
        const t=now(check()),note=$(".note"+i).value;
        const updated=logEvent(v,action,t,note);
        if(!await confirm(labels[action]+" · "+stamp(a.timestampToDate(t)),v.title+"\n"+note))return "Annulé.";
        if(now(check())!==t)throw Error("Heure modifiée. Reprenez la saisie.");
        await record("voyages",all=>all.map(x=>{
          if(x.id!==v.id)return x;
          if(x.log.length!==v.log.length||x.state!==v.state)throw Error("Carnet modifié. Rouvrez-le.");
          return updated;
        }));
        paintLog();return "Carnet actualisé.";
      });
    });
  }
  function show(index){
    [body,routes,book].forEach((el,i)=>{el.hidden=i!==index;});
    ["notesTab","routesTab","logTab"].forEach((id,i)=>button(id).setAttribute("aria-pressed",String(index===i)));
    if(index===2)paintLog();
    panel.scrollTop=0;
  }
  ["notesTab","routesTab","logTab"].forEach((id,i)=>button(id).onclick=()=>show(i));
  show(0);
}
