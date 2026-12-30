import {check,api,active,confirm,fmt,key,CALENDAR} from "./core.mjs";
import {advanceWarning,crossings,milestone,at} from "./cycles.mjs";
import {legacy,readLedger,loadLedger,record} from "./coffre.mjs";
import {wires} from "./reseau.mjs";
import {time} from "./agenda.mjs";

// Seule l’avance confirmée dans Polaris a une intention connue. Le signal
// Foundry reste identique quand Calendaria ignore ses propres déclencheurs.
let intent=null,processing=false;
export async function playAdvance(a,start,delta){
  if(check()!==a||intent||pendingReview())throw Error("Vérifiez le bilan et l’heure avant de poursuivre.");
  const token={a,start,delta};
  intent=token;
  try{return await a.advanceTime(delta);}
  finally{if(intent===token)intent=null;}
}
export function played(t,delta,user){
  if(!intent||intent.a!==api()||intent.delta!==delta||intent.start+delta!==t||user&&user!==game.user.id)return false;
  intent=null;
  return true;
}
const reviews=()=>game.user?.isGM&&active()&&!legacy()?readLedger("reviews").filter(r=>r.calendar===CALENDAR):[];
export const currentReview=()=>reviews()[0];
export const pendingReview=()=>!!currentReview();
const signature=r=>JSON.stringify(r);
const differs=()=>Error("Le bilan a changé. Relisez-le avant de poursuivre.");
const stamp=t=>{const d=api().timestampToDate(t);return fmt(d)+" · "+time(d);};
export function reviewLabel(r=currentReview()){
  if(!r)return "";
  return (r.state==="verify"?"Envoi à vérifier":"Bilan en attente")+" · "+stamp(r.start)+" → "+stamp(r.end);
}
function details(r){
  const result=[];
  for(const c of readLedger("cycles")){
    const hit=crossings(c,r.start,r.end),early=advanceWarning(c,r.start,r.end);
    if(hit)result.push(milestone(c,hit.n)+" · "+hit.count+" échéance(s)");
    if(early)result.push("Préavis · "+milestone(c,early.n));
  }
  if(r.wires.length)result.push(r.wires.length+" dépêche(s) à relire");
  return result.join("\n");
}
// Relire le document et remplacer seulement la ligne réellement prévisualisée.
async function replace(row,next,validate=()=>{}){
  await record("reviews",all=>{
    const i=all.findIndex(r=>r.calendar===CALENDAR);
    if(i<0||signature(all[i])!==signature(row))throw differs();
    validate();
    return [...all.slice(0,i),...(next?[next]:[]),...all.slice(i+1)];
  });
}
export async function discardReview(){
  check();
  const r=currentReview();
  if(!r)return "Aucun bilan en attente.";
  if(processing)throw differs();
  const verify=r.state==="verify";
  const message=verify?"Contrôlez d’abord le chat et les suivis. Clore sans renvoyer les alertes potentiellement transmises ?":
    "Ignorer les alertes Polaris de cet intervalle ? Les effets déjà appliqués par le système restent en place.";
  if(!await confirm(verify?"Clore après vérification ?":"Ignorer cette correction ?",reviewLabel(r)+"\n"+message))return "Bilan conservé.";
  await loadLedger(true);
  check();
  if(processing||signature(currentReview())!==signature(r))throw differs();
  if(verify)await acknowledge(r);
  await replace(r,null);
  return verify?"Vérification terminée sans nouvel envoi.":"Correction ignorée.";
}
// Un retour arrière ne constitue pas un accusé de réception.
export async function rewind(t){
  const truncated=r=>r.calendar===CALENDAR&&r.state==="pending"&&r.end>t;
  if(!reviews().some(truncated))return;
  await record("reviews",all=>all.flatMap(r=>{
    if(!truncated(r))return [r];
    if(t<=r.start)return [];
    // Ne jamais ajouter une dépêche absente de la sélection d’origine.
    const from=key(api().timestampToDate(r.start)),to=key(api().timestampToDate(t));
    const keep=wires.filter(w=>r.wires.includes(w.id)&&w.day&&w.auto&&
      key(w)>from&&key(w)<=to&&!readLedger("alerts").includes(w.id)).map(w=>w.id);
    return keep.length||cycleDue(r.start,t).length?[{...r,end:t,wires:keep}]:[];
  }));
}
function cycleDue(start,end){
  return readLedger("cycles").flatMap(c=>{
    const hit=crossings(c,start,end),early=advanceWarning(c,start,end);
    const rows=[];
    if(hit)rows.push({id:c.id,n:hit.n,at:at(c,hit.n),warning:false});
    if(early)rows.push({id:c.id,n:early.n,at:early.target,warning:true,due:early.target-c.lead});
    return rows;
  });
}
async function acknowledge(r){
  // Les réservations 3.7.0 ne disposent que du rang et de la cible.
  if(r.cycles.length)await record("cycles",rows=>rows.map(c=>{
    if(c.state!=="active")return c;
    const matches=r.cycles.filter(h=>h.id===c.id&&at(c,h.n)===h.at);
    const hit=matches.find(h=>!h.warning);
    const early=matches.find(h=>h.warning&&(h.due==null||h.due===h.at-c.lead));
    if(!hit&&!early)return c;
    return {...c,last:hit?Math.max(c.last,hit.n):c.last,
      warned:early?Math.max(c.warned??-1,early.n):c.warned??-1,
      state:hit&&c.model==="cerbere"?"done":c.state};
  }));
  if(r.wires.length)await record("alerts",ids=>[...new Set([...ids,...r.wires])]);
}
export async function consider(t,delta,wireIds,approved=false){
  check();
  if(delta<=0||legacy())return false;
  const start=t-delta;
  const ids=wireIds(start,t),cycles=cycleDue(start,t);
  if(!cycles.length&&!ids.length)return false;
  const first=!pendingReview();
  await record("reviews",all=>{
    const tail=all.at(-1);
    const merge=tail?.calendar===CALENDAR&&tail.state==="pending"&&tail.end<=start;
    const r={calendar:CALENDAR,state:"pending",start:merge?tail.start:start,end:t,
      wires:[...new Set([...(merge?tail.wires:[]),...ids])]};
    return [...(merge?all.slice(0,-1):all),r];
  });
  if(first&&!approved)ui.notifications?.info?.("Polaris · Ouvrez Séance pour vérifier les échéances franchies.");
  return first;
}
export async function reviewTime(process,approved=false){
  if(processing)throw differs();
  processing=true;
  try{
    const a=check();
    await loadLedger(true);
    const r=currentReview();
    if(!r)return "Aucun bilan en attente.";
    if(r.state!=="pending")return "Envoi à vérifier. Relisez le chat avant de clore le bilan.";
    const fingerprint=()=>signature([details(r),cycleDue(r.start,r.end)]);
    const before=fingerprint(),preview=details(r),now=game.time?.worldTime;
    if(!approved&&!await confirm("Traiter le changement d’heure ?",[reviewLabel(r),preview,
      "Envoyer les alertes aux MJ et enregistrer les échéances franchies ? Annuler conserve le bilan pour plus tard."].join("\n")))return "Bilan conservé.";
    function validate(){
      if(check()!==a||game.time?.worldTime!==now||now<r.end)throw Error("Heure modifiée. Relisez le bilan.");
      if(before!==fingerprint())throw differs();
    }
    await loadLedger(true);
    validate();
    const claim={...r,state:"verify",cycles:cycleDue(r.start,r.end),token:globalThis.crypto.randomUUID?.()??foundry.utils.randomID()};
    await replace(r,claim,validate);
    try{
      await loadLedger(true);
      if(signature(currentReview())!==signature(claim))throw differs();
      validate();
    }catch(error){
      // La transmission n’a pas commencé. Seul le propriétaire peut rendre sa réservation.
      if(signature(currentReview())===signature(claim)&&active()){
        await replace(claim,r);
        if(game.time?.worldTime<r.end)await rewind(game.time.worldTime);
      }
      throw error;
    }
    await process(r.end,r.end-r.start,r.wires);
    await replace(claim,null);
    return "Bilan traité.";
  }finally{processing=false;}
}
