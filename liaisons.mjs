import {esc,options,btn} from "./core.mjs";

export function links(){
  const actors=Array.from(game.actors??[]).filter(a=>["character","npc","vehicle"].includes(a.type));
  const stations=Array.from(game.scenes??[]).filter(s=>s.getFlag?.("world","polarisStation")?.level);
  const types={character:"PJ",npc:"PNJ",vehicle:"Véhicule"};
  return [...actors,...stations].map(d=>[d.uuid,(types[d.type]??"Station")+" · "+d.name,d])
    .sort((a,b)=>a[1].localeCompare(b[1],"fr"));
}
export function info(doc){
  if(!doc)return "";
  const s=doc.system??{}, age=s.identity?.age??s.age;
  if(doc.documentName==="Scene")return "Pont "+doc.getFlag("world","polarisStation").level+" · "+doc.name;
  if(doc.type==="vehicle")return [s.vehicleInfo?.category,"Vitesse indiquée sur la fiche · "+(s.vehicleInfo?.speed||s.attributes?.speed||"non saisie")].filter(Boolean).join(" · ");
  return [s.biography?.originNation||s.originNation,age!=null?"Âge sur la fiche · "+age+" ans":"",s.identity?.faction||s.faction].filter(Boolean).join(" · ");
}
export function duration(miles,knots){
  if(!Number.isFinite(miles)||!Number.isFinite(knots)||miles<=0||knots<=0)throw Error("Saisissez une distance et une vitesse positives.");
  return Math.ceil(miles/knots*60);
}
export function routeForm(docs){
  return `<div class="pc-row route" hidden><input type="number" step="any" min="0" class="miles" placeholder="Milles" aria-label="Milles nautiques">
    <input type="number" step="any" min="0" class="knots" placeholder="Nœuds" aria-label="Nœuds">
    <select class="port pc-grow" aria-label="Destination">${options([["","Sans pont de destination"],...docs.filter(d=>d[2].documentName==="Scene")])}</select>
    ${btn("sail","Estimer l’arrivée")}
    <small>Guide technique · PDF 5. Allure constante en nœuds, distincte de la VIT. Arrondi à la minute supérieure.</small></div>`;
}
