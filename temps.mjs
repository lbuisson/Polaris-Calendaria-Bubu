import {check,primary,api,active,confirm,fmt} from "./core.mjs";
import {advanceWarning,crossings} from "./cycles.mjs";
import {legacy,readLedger} from "./coffre.mjs";
import {time} from "./agenda.mjs";

// Seule l’avance confirmée dans Polaris a une intention connue. Le signal
// Foundry reste identique quand Calendaria ignore ses propres déclencheurs.
let intent=null,review=null;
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
export function pendingReview(){return primary()&&active()&&!!review&&review.a===api();}
export function discardReview(){review=null;}
export function consider(t,delta,wireCount){
  const a=api(),start=t-delta;
  if(!primary()||!active()||delta<=0||legacy()){review=null;return;}
  if(review&&(review.a!==a||review.end!==start))review=null;
  const from=review?.start??start;
  const due=readLedger("cycles").some(c=>crossings(c,from,t,a)||advanceWarning(c,from,t,a));
  if(!due&&!wireCount(from,t)){review=null;return;}
  if(!review)ui.notifications?.info?.("Polaris · Échéances franchies. Consultez le bilan du tableau MJ pour les traiter ou les ignorer.");
  review={a,start:from,end:t};
}
export async function reviewTime(process){
  const a=check(),r=review;
  if(!pendingReview())return "Aucun bilan en attente.";
  const stamp=t=>{const d=a.timestampToDate(t);return fmt(d)+" · "+time(d);};
  if(!await confirm("Traiter le changement d’heure ?",stamp(r.start)+" → "+stamp(r.end)+"\nEnvoyer les alertes MJ et enregistrer les échéances franchies ? Pour une correction de date, annulez et choisissez Ignorer."))return "Bilan conservé.";
  if(check()!==a||review!==r||game.time.worldTime!==r.end)throw Error("Heure modifiée. Relisez le bilan.");
  await process(r.end,r.end-r.start);
  if(review===r)review=null;
  return "Bilan traité.";
}
