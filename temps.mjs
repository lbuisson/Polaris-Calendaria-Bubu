import {check,api,active,confirm,fmt,CALENDAR} from "./core.mjs";
import {advanceWarning,crossings,milestone,at} from "./cycles.mjs";
import {legacy,readLedger,loadLedger,record} from "./coffre.mjs";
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
async function replace(row,next){
  await record("reviews",all=>{
    const i=all.findIndex(r=>r.calendar===CALENDAR);
    if(i<0||signature(all[i])!==signature(row))throw differs();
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
  if(verify)await acknowledge(r);
  await replace(r,null);
  return verify?"Vérification terminée sans nouvel envoi.":"Correction ignorée.";
}
// Un retour arrière ne constitue pas un accusé de réception.
export async function rewind(t){
  if(reviews().some(r=>r.state==="pending"&&r.end>t)){
    await record("reviews",all=>all.filter(r=>r.calendar!==CALENDAR||r.state!=="pending"||r.end<=t));
  }
}
function cycleDue(start,end){
  return readLedger("cycles").flatMap(c=>{
    const hit=crossings(c,start,end),early=advanceWarning(c,start,end);
    const n=hit?.n??early?.n;
    return n==null?[]:[{id:c.id,n,at:at(c,n),warning:!hit}];
  });
}
async function acknowledge(r){
  // Ne solder que les occurrences réservées avant l’interruption, jamais une échéance reportée.
  if(r.cycles.length)await record("cycles",rows=>rows.map(c=>{
    const hit=r.cycles.find(h=>h.id===c.id&&at(c,h.n)===h.at);
    if(!hit)return c;
    return hit.warning?{...c,warned:Math.max(c.warned??-1,hit.n)}:
      {...c,last:Math.max(c.last,hit.n),state:c.model==="cerbere"?"done":c.state};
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
    const preview=details(r),now=game.time?.worldTime;
    if(!approved&&!await confirm("Traiter le changement d’heure ?",[reviewLabel(r),preview,
      "Envoyer les alertes aux MJ et enregistrer les échéances franchies ? Annuler conserve le bilan pour plus tard."].join("\n")))return "Bilan conservé.";
    if(check()!==a||game.time?.worldTime!==now||now<r.end)throw Error("Heure modifiée. Relisez le bilan.");
    const claim={...r,state:"verify",cycles:cycleDue(r.start,r.end),token:globalThis.crypto.randomUUID?.()??foundry.utils.randomID()};
    await replace(r,claim);
    await loadLedger(true);
    if(check()!==a||signature(currentReview())!==signature(claim)||preview!==details(r)||game.time?.worldTime<r.end)throw differs();
    await process(r.end,r.end-r.start,r.wires);
    await replace(claim,null);
    return "Bilan traité.";
  }finally{processing=false;}
}
