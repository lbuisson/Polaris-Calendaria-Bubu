import {options} from "./core.mjs";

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
  if(doc.type==="vehicle")return s.vehicleInfo?.category||"";
  return [s.biography?.originNation||s.originNation,age!=null?"Âge sur la fiche · "+age+" ans":"",s.identity?.faction||s.faction].filter(Boolean).join(" · ");
}
export function destinationForm(docs){
  const stations=docs.filter(d=>d[2].documentName==="Scene");
  return `<div class="pc-row destination" hidden>
    <select class="port pc-grow" aria-label="Destination" ${stations.length?"":"hidden"}>${options([["","Sans pont de destination"],...stations])}</select>
    <small>Reportez l’arrivée prévue ou indiquez le temps restant depuis maintenant. Le calcul des itinéraires relève de Polaris-Voyages-Bubu.</small>
  </div>`;
}
