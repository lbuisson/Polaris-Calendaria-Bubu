import {check,active,api,esc,fmt,months,key,options,confirm,btn,norm,MODULE} from "./core.mjs";
// La date de diffusion et la date du fait sont deux informations distinctes.
// Un mois seul ne déclenche jamais une publication automatique.
const U="Univers · PDF 17", L="Univers · PDF 88", H="Hégémonie · PDF 29";
export const wires=[
 ["fil0",567,7,0,"L’Hégémonie aurait profité d’un assaut pirate pour prendre Fuego Liberdad.","Version officielle de la Ligue. Annexion partiellement confirmée.","Univers · PDF 87–88","pa0157"],
 ["fil1",567,7,0,"Les convois de l’Hégémonie auraient été pris pour cibles par la Ligue à Céara.","Fin juillet. Propagande hégémonienne, information fausse.","Univers · PDF 87"],
 ["fil2",567,7,23,"Telkran Raljik aurait détruit l’Atlantis.","Faux. Le navire s’est échoué. Date associée à la rumeur, sans diffusion automatique.","Univers · PDF 87","pa0159"],
 ["fil3",567,8,0,"Les services hégémoniens cherchent un nourrisson.","Recherche confirmée. Ne pas révéler le contexte.",U+" et "+H,"pa0172"],
 ["fil4",567,8,0,"Un pirate aurait franchi la dorsale du Chili après avoir coulé deux navires de la Ligue.","Confirmé. Diffusion fin août.",L,"pa0171"],
 ["fil5",567,9,0,"La Ligue aurait engagé de vastes recherches à la surface.","Confirmé. Diffusion début septembre.",L],
 ["fil6",567,9,0,"Des combats auraient opposé la Ligue et l’Hégémonie sur la côte est de l’Amérique du Sud.","Partiellement vrai. Diffusion début septembre.",L],
 ["fil7",567,9,0,"Fuego Liberdad abriterait un dépôt des Généticiens.","Découverte confirmée.",L,"pa0157"],
 ["fil8",567,9,0,"La construction de l’Artémis serait achevée.","Confirmé.",L,"pa0162"],
 ["fil9",567,9,0,"Un officier décoré de l’Hégémonie aurait été arrêté puis exécuté.","Seule l’arrestation est confirmée. La Ligue reçoit la nouvelle en octobre.",U+" et "+L,"pa0179"],
 ["fil10",567,9,12,"Des équipages attribuent la perte de plusieurs navires marchands à des bâtiments qui ressemblent à des pieuvres.","Attaques confirmées. La date de diffusion diffère de la date des faits.",U+" et "+H,"pa0174"],
 ["fil11",567,10,0,"Des représentants de l’Hégémonie auraient négocié une trêve avec les Foreurs.","Vrai. La trêve est déjà terminée.",U,"pa0158"],
 ["fil12",567,10,0,"La Grande-Amirale Vira Our aurait été exécutée à l’issue de son procès.","Faux pour l’exécution. Elle a été innocentée.",U,"pa0168"],
 ["fil13",567,10,0,"Valastor aurait repris le commandement de Vira Our.","Confirmé. Diffusion en novembre dans la Ligue.",U+" et "+L,"pa0163"],
 ["fil14",567,10,0,"Une flotte de l’Hégémonie aurait vaincu Telkran Raljik.","Fin octobre. Faux.",U],
 ["fil15",567,10,0,"Des pirates se regrouperaient dans la plaine abyssale d’Argentine.","Confirmé.",U,"pa0178"],
 ["fil16",567,10,0,"Telma Tiltane aurait pris pour cible un centre de repeuplement.","Attaque confirmée.",U,"pa0172"],
 ["fil17",567,10,0,"Des pirates seraient responsables de la disparition de Phalèone.","Version incomplète.",U,"pa0170"],
 ["fil18",567,10,0,"Un virus aurait eu raison de Phalèone.","Version incomplète.",U,"pa0170"],
 ["fil19",567,10,0,"Un météore aurait frappé l’Amérique du Nord.","Confirmé.",U,"pa0180"],
 ["fil20",567,10,0,"L’Union Méditerranéenne aurait déclaré la guerre à l’Alliance Polaire.","Rumeur non établie.",U],
 ["fil21",567,11,0,"Des témoins signalent des croiseurs généticiens dans l’Atlantique.","Confirmé.",U],
 ["fil22",567,11,0,"À Équinoxe, plusieurs services de renseignement s’affronteraient en secret.","Conflit attesté, versions divergentes sur son ampleur.",L,"pa0150"],
 ["fil23",567,12,0,"Les autorités recherchent un infiltré du nom de Racken.","Partiellement vrai. Diffusion jusqu’au début de janvier.",L,"pa0194"],
 ["fil24",568,1,0,"Un bâtiment du Culte du Trident aurait subi une attaque du Soleil Noir.","Attaque confirmée.",U+" et "+L,"pa0193"],
 ["fil25",568,1,3,"Les troupes de surface de la Ligue se prépareraient à intervenir.","Mobilisation confirmée.",L,"pa0204"],
 ["fil26",568,1,0,"Les taxes frappant les produits de l’Hégémonie pourraient doubler.","Partiellement vrai.",U],
 ["fil27",568,1,0,"Le Haut-Amiral Viramis aurait été assassiné.","Mi-janvier. Rumeur démentie.",U,"pa0208"],
 ["fil28",568,1,0,"L’Hégémonie serait entrée en guerre contre toutes les autres puissances.","Fin janvier. Faux.",U,"pa0209"]
].map(([id,year,month,day,text,truth,source,fact])=>({
  id,year,month,day,text,truth,source,fact,auto:id==="fil10"||id==="fil25",
  phase:({fil1:"Fin",fil4:"Fin",fil5:"Début",fil6:"Début",fil14:"Fin",fil27:"Mi",fil28:"Fin"})[id]
}));
export const period=w=>w.day?fmt(w):[w.phase,months[w.month-1],w.year].filter(Boolean).join(" ");
export function available(w,d,release=false){
  if(w.day)return key(w)<=key(d);
  const elapsed=(d.year-w.year)*12+d.month-w.month;
  // Une date imprécise reste au choix du MJ. « Mi » et « Fin » excluent le premier jour.
  return elapsed>0||elapsed===0&&release&&(!["Mi","Fin"].includes(w.phase)||d.day>1);
}
export const permissions=()=>`<div class="pc-row">
<label><input type="checkbox" class="unlock"> Le MJ confirme la circulation des nouvelles du mois à cette date</label></div>`;
export const reveal=()=>`<label><input type="checkbox" class="reveal"> Inclure les fêtes secrètes d’Amazonia pour cette sélection</label>`;
export const origin=u=>u.character?.system?.biography?.originNation||u.character?.system?.originNation||"";
export function audience(mode,selected=[],nation=""){
  const users=Array.from(game.users),players=users.filter(u=>!u.isGM),gm=users.filter(u=>u.isGM);
  if(mode==="public")return {names:"Tout le monde",whisper:[]};
  const targets=mode==="secret"?[]:players.filter(u=>mode==="region"?nation&&norm(origin(u))===norm(nation):mode==="private"&&selected.includes(u.id));
  if(!gm.length||mode!=="secret"&&!targets.length)throw Error("Aucun destinataire valide. Envoi annulé.");
  const to=gm.concat(targets);
  return {names:to.map(u=>u.name).join(", "),whisper:to.map(u=>u.id)};
}
const safe=s=>esc(s).replaceAll("[","&#91;").replaceAll("@","&#64;");
export function card(title,items) {
  return `<section class="pc-card"><header>${safe(title)}</header>${items.map(({label,text})=>`<p><strong>${safe(label)}</strong>${safe(text)}</p>`).join("")}</section>`;
}
export async function transmit(title,items,to,flags={}){
  check();
  if(!items.length||!Array.isArray(to.whisper)||(!to.whisper.length&&to.names!=="Tout le monde"))throw Error("Vérifiez la sélection.");
  return ChatMessage.create({speaker:{alias:"Polaris · Équinoxe"},content:card(title,items),whisper:to.whisper,flags:{[MODULE]:flags}});
}
export function destinations(){
  const players=Array.from(game.users).filter(u=>!u.isGM);
  const regions=[...new Set(players.map(origin).filter(Boolean))];
  return `<div class="pc-row"><select class="audience" aria-label="Diffusion">${options([["secret","Secret · MJ"],["private","Confidentiel"],["region","Régional"],["public","Public"]])}</select>
   <select aria-label="Origine du personnage" class="country" hidden>${options(regions.map(n=>[n,n]))}</select>
   <span class="targets" hidden>${players.map(u=>`<label><input type="checkbox" value="${esc(u.id)}"> ${esc(u.name)}</label>`).join(" ")}</span></div>`;
}
export function delivery(panel) {
  const $=s=>panel.querySelector(s), mode=$(".audience");
  mode.onchange=()=>{$(".country").hidden=mode.value!=="region";$(".targets").hidden=mode.value!=="private";};
  return async(title,items)=>{
    check();
    const to=audience(mode.value,Array.from(panel.querySelectorAll(".targets :checked"),x=>x.value),$(".country").value);
    if(!items.length||items.some(x=>!x.text.trim()))throw Error("Choisissez au moins un texte.");
    if(!await confirm("Diffuser · "+to.names,items.map(x=>x.label+" — "+x.text).join(" / ")))return "Envoi annulé.";
    if(items.some(x=>x.restricted)&&to.whisper.some(id=>!Array.from(game.users).find(u=>u.id===id)?.isGM)||items.some(x=>x.restricted)&&!to.whisper.length){
      if(!await confirm("Secret d’Amazonia","Ces fêtes sont réservées au MJ. Confirmer leur révélation aux destinataires sélectionnés ?"))return "Envoi annulé.";
    }
    if(!await transmit(title,items,to))throw Error("Envoi non confirmé.");
    return "Message envoyé · "+to.names;
  };
}
export function news({panel,events,run}){
  const $=s=>panel.querySelector(s);
  panel.innerHTML=`<div class="pc-row"><select class="wire pc-grow" aria-label="Dépêche"></select>
  <label><input type="checkbox" class="archives"> Inclure le futur pour préparer</label></div>
  ${permissions()}<div class="pc-card"></div><label>Texte à transmettre<textarea rows="3"></textarea></label>
  ${destinations()}${btn("send","Prévisualiser et transmettre","pc-main")}
  <small>La date indiquée est celle de circulation. Si seul le mois est connu, le MJ choisit le moment. La fiche de contrôle reste privée.</small>`;
  const wire=$(".wire"), edit=$("textarea"), send=delivery(panel);
  const current=()=>wires.find(w=>w.id===wire.value);
  const eligible=w=>active()&&available(w,api().getCurrentDateTime(),$(".unlock").checked);
  function display(){
    const w=current(),e=events.find(e=>e.id===w?.fact);
    $(".pc-card").innerHTML=w?`<header>MJ · ${esc(w.source)}</header>${esc(w.truth)}${e?`<small>Fait · ${esc(e.when)} · ${esc(e.title)}</small>`:""}`:"Aucune dépêche disponible à cette date.";
    edit.value=w?.text??"";$('[data-pc="send"]').disabled=!w||!eligible(w);
  }
  function refresh(){
    wire.innerHTML=options(wires.filter(w=>$(".archives").checked||eligible(w)||active()&&!w.day&&w.year===api().getCurrentDateTime().year&&w.month===api().getCurrentDateTime().month).reverse().map(w=>[w.id,period(w)+" · "+w.text.slice(0,55)+"…"]));display();
  }
  wire.onchange=display;$(".archives").onchange=$(".unlock").onchange=refresh;refresh();
  $('[data-pc="send"]').onclick=()=>run(()=>{
    const w=current();if(!w||!eligible(w))throw Error("Cette nouvelle ne circule pas encore.");
    return send("Dépêche d’Équinoxe",[{label:period(w),text:edit.value}]);
  });
}
