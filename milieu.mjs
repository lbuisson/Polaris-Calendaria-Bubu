import {active,api,esc,fmt,btn,options,months,key,matchesArea,contextMonth,restrictedFeast} from "./core.mjs";
import {upcoming,time} from "./agenda.mjs";
import {upcomingCycles} from "./cycles.mjs";
import {regional,destinations,delivery,reveal} from "./reseau.mjs";
// Les numéros restent attachés aux entrées du catalogue, pas à l'ordre de tri.
export const usages={
 pa0335:"Les jeunes reçoivent traditionnellement leurs premiers implants de corail lors des cérémonies.",
 pa0336:"Le culte rend hommage à la figure mythique de la Mère.",
 pa0338:"Certaines habitantes se rendent dans les laboratoires de génétique à cette occasion.",
 pa0340:"Les écrans publics montrent le soleil. Dans les coursives, le jaune et le bleu azur dominent.",
 pa0341:"Le Parlement ferme et ses membres circulent dans les grandes villes. Les services vitaux continuent de travailler.",
 pa0343:"Les enfants disposent d’une liberté inhabituelle, dans la limite des consignes de sécurité.",
 pa0344:"Les empathes se retirent pour méditer ensemble. On en croise peu dans les rues.",
 pa0345:"Les parlementaires se rassemblent à Azuria, place Gallasteno, pour la cérémonie officielle.",
 pa0347:"La destruction s’étendit sur plusieurs années. Cette journée de recueillement est une date commémorative choisie.",
 pa0348:"Les célébrations sont surtout visibles à Arlis.",
 pa0350:"Le silence est de coutume. L’hommage s’étend aux héros morts pour la nation.",
 pa0351:"Sur les places, la foule chante des hymnes. Les services de l’État distribuent de l’alcool.",
 pa0353:"Les nouveau-nés du jardin jugés parfaits sont conduits auprès du Primarque.",
 pa0355:"À midi, les habitants s’immobilisent pour une minute de silence.",
 pa0358:"Chaque Maison veut surpasser ses rivales par le spectacle offert aux invités.",
 pa0360:"De nombreux chefs de communautés mutantes sont traditionnellement conviés dans les villes.",
 pa0361:"Dans l’amphithéâtre comble, la méditation silencieuse dure plusieurs heures.",
 pa0362:"L’observance repose sur la crainte de Celui Qui Veille.",
 pa0364:"Les habitants sont tenus de manifester leur reconnaissance aux dirigeants.",
 pa0371:"À Keryss, la rue accueille la foule et la ville sous dôme organise des bals. Les dignitaires disposent de salons privés.",
 pa0372:"Les cérémonies honorent aussi les nouveau-nés et les mères porteuses qui se retirent.",
 pa0376:"Les villes les plus touristiques font exception à la fête populaire.",
 pa0379:"Des attentats de Sodéval ont souvent marqué cet anniversaire.",
 pa0380:"Les habitants et les autorités de toutes les villes participent aux commémorations.",
 pa0382:"Les congés exceptionnels attirent de nombreux ouvriers et mineurs sur les places commerciales.",
 pa0383:"La tradition promet un grand avenir aux enfants conçus ce jour.",
 pa0386:"Une naissance à cette date passe pour un présage de prospérité.",
 pa0387:"Les enfants élevés dans les centres spéciaux sortent dans les rues sous surveillance.",
 pa0388:"La commémoration reste surtout l’affaire de nostalgiques de la communauté disparue.",
 pa0390:"La commémoration rappelle l’intervention des troupes hégémoniennes à Nazca.",
 pa0391:"Le souvenir des disparus s’accompagne souvent de parades navales.",
 pa0334:"Les commerces accordent des remises aux mutants.",
 pa0337:"Les spectacles et les arts occupent une place centrale dans les grandes villes.",
 pa0339:"Les responsables des exploitations agricoles sont les premiers concernés.",
 pa0342:"La fête distingue les jeunes empathes qui terminent leur formation.",
 pa0346:"Les grandes villes rendent hommage aux reproducteurs les plus féconds.",
 pa0349:"Les autorités encouragent la délation au nom de l’unité.",
 pa0352:"Sauf exception, le travail est interdit.",
 pa0354:"Les complexes miniers envoient des représentants.",
 pa0356:"Les meilleurs travailleurs reçoivent des récompenses.",
 pa0359:"Les dignitaires se rendent dans la capitale.",
 pa0363:"La noblesse se réunit sous le dôme illuminé de Keryss.",
 pa0365:"Les bals sont réservés à l’élite.",
 pa0366:"Les villes organisent des défilés.",
 pa0367:"La gratuité des transports s’applique toute la journée.",
 pa0368:"Les habitants disposent d’une demi-journée de repos.",
 pa0369:"Les jeunes officiers apprennent leur affectation.",
 pa0370:"L’élite fête les officiers nouvellement affectés.",
 pa0373:"L’enrôlement volontaire s’accompagne de rafles parmi les plus démunis.",
 pa0374:"Nova propose des voyages gratuits à bord de ses paquebots.",
 pa0375:"La population n’est pas conviée à cette commémoration.",
 pa0377:"Les familles des élus sont également honorées.",
 pa0378:"Les pouvoirs publics organisent des cérémonies dans tout le pays.",
 pa0381:"Les grandes villes accueillent plusieurs cérémonies de taille modeste.",
 pa0384:"Les troupes de la Ligue sont les principales participantes.",
 pa0385:"Seuls les officiels participent à Nazca.",
 pa0389:"La population civile participe peu à cette fête militaire."
};
export const waters=[
 ["Ligue Rouge","Horn","Les perturbations au sud de Horn touchent toutes les profondeurs. Des siphons et des tourbillons compliquent la navigation.","Pilotage de −1 à −6.","Univers · PDF 87"],
 ["Ligue Rouge","Fossé Pérou-Chili","Un flux récurrent de faible intensité gêne les plongées des mineurs.","Pilotage de 0 à −2.","Univers · PDF 87"],
 ["Ligue Rouge","El Niño","Le courant de surface qui longe l’ouest de l’Amérique du Sud devient plus dangereux environ tous les deux ans, sans échéance fixe.","Pilotage de 0 à −3, jusqu’à −4 à −6 en période dangereuse.","Univers · PDF 87",0,0],
 ["Ligue Rouge","Courant circumpolaire","Au sud de Mornington et près de Horn, le courant antarctique engendre des tourbillons et des siphons.","Pilotage de −1 à −2.","Univers · PDF 87"],
 ["République du Corail","Leeuwin","Ce courant de 1 à 4 nœuds attire une faune variée et alimente des hydroliennes.","Pas de difficulté de pilotage supplémentaire.","République du Corail · PDF 13",200,300],
 ["République du Corail","Courant est-australien","Entre Cape et Llend, le courant peut dépasser huit nœuds et transporter des oursins vagabonds.","Consulter les conditions locales.","République du Corail · PDF 13"],
 ["Alliance Polaire","Gyre arctique","Au nord, la largeur du gyre varie. Des flux thermiques et de puissants siphons se forment dans son sillage.","Vérifier la position du navire par rapport au gyre.","Alliance Polaire · PDF 12"],
 ["Union Méditerranéenne","Gibraltar","Le courant suit les côtes africaines. Au nord de Pantel, il se partage en trois branches.","La force des courants secondaires dépend du climat.","Union Méditerranéenne · PDF 21"],
 ["Amazonia","Courant Fantôme","Un puissant tourbillon emporte les navires. Les Molochs tentent de s’ancrer au fond.","Pilotage impossible. Durée dans le tourbillon de 1D6 minutes.","Amazonia · PDF 16"],
 ["Amazonia","Mer Amazone","La force des courants moyens varie beaucoup.","Pilotage de −2 à −4.","Amazonia · PDF 16"],
 ["Hégémonie","Heihklen","Issu du Labrador, le courant sous-marin se divise dans le golfe du Saint-Laurent.","Pilotage généralement à −1, jusqu’à −3.","Hégémonie · PDF 19"],
 ["Hégémonie","Courant sud-équatorial","Ce courant de surface suit la côte est de l’Amérique du Sud vers le golfe du Mexique.","Pilotage généralement à 0, jusqu’à −2.","Hégémonie · PDF 19",0,0]
].map(([nation,title,text,mj,source,min,max])=>({nation,title,text,mj,source,min,max}));
export const eligibleWaters=(zone,depth)=>waters.filter(w=>(!zone||w.nation===zone)&&(depth==null||w.min==null||depth>=w.min&&depth<=w.max));
export function holiday(e,year){
  return e.annual&&year>=(e.since??0)?{...e.annual,year}:null;
}
function briefing(zone,d){
  const messages=regional(zone).filter(w=>w.month===d.month&&w.year===d.year&&(!w.day||w.day<=d.day));
  const next=[...upcoming(),...upcomingCycles()].filter(e=>e.delta>=0).sort((a,b)=>a.at-b.at).slice(0,3);
  const items=messages.map(w=>"<li>"+esc(w.text)+(w.day?"":" · à dater par le MJ")+"</li>").join("");
  const deadlines=next.map(e=>"<li>"+esc(e.title)+" · "+fmt(e.target)+" à "+time(e.target)+"</li>").join("");
  return '<summary>Préparation MJ · '+fmt(d)+' · '+messages.length+' nouvelle(s) du mois</summary>'+
    (items?"<strong>À préparer dans Dépêches</strong><ul>"+items+"</ul>":"")+
    (deadlines?"<strong>Prochaines échéances du monde</strong><ul>"+deadlines+"</ul>":"")+
    "<small>Ce résumé privé ne fait pas partie des fiches transmises.</small>";
}
export function localEvents({panel,events,run,zone:area=""}){
  const $=s=>panel.querySelector(s), nations=[...new Set([...waters.map(w=>w.nation),...(area?[area]:[])])];
  panel.innerHTML=`<div class="pc-row"><select class="zone" aria-label="Nation">${options([["","Toutes les zones"],...nations.map(n=>[n,n])])}</select>
   <select class="kind" aria-label="Thème">${options([["today","En cours dans la partie"],["days","Fêtes et usages"],["sea","Navigation"]])}</select>
   <input type="number" min="0" placeholder="Prof. m" title="Profondeur en mètres, 0 pour la surface" hidden>
   ${btn("draw","Tirer une fiche")}${reveal()}</div>
   <small>Le tirage propose une fiche au MJ. Il ne déclenche aucun incident et ne représente aucune probabilité du jeu.</small>
   <details class="briefing"></details><div class="pc-scroll"></div>${destinations()}${btn("share","Prévisualiser la fiche choisie","pc-main")}`;
  const list=$(".pc-scroll"),share=delivery(panel),depth=$("input[type=number]"),kind=$(".kind");
  $(".zone").value=area;
  let items=[];
  function render(){
    list.innerHTML=items.map((e,i)=>`<label class="pc-line"><input type="radio" name="fiche" value="${i}"><span><small>${esc(e.source)} · ${esc(e.when||e.nation)}</small><strong>${esc(e.title)}</strong>${esc(e.text)}<small>${esc(e.mj||"")}</small></span></label>`).join("")||"Aucune fiche pour cette sélection.";
    $('[data-pc="share"]').disabled=!items.length;
  }
  function refresh(){
    const zone=$(".zone").value,d=active()?api().getCurrentDateTime():null;
    $(".briefing").hidden=kind.value!=="today"||!d;
    if(!$(".briefing").hidden)$(".briefing").innerHTML=briefing(zone,d);
    depth.hidden=kind.value!=="sea";
    if(!depth.hidden)items=eligibleWaters(zone,depth.value===""?null:depth.valueAsNumber);
    else items=events.filter(e=>{
      if(e.annual){
        if(!matchesArea(e,zone)||restrictedFeast(e)&&!$(".reveal").checked)return false;
        if(kind.value==="days")return true;
        const occurrence=d&&holiday(e,d.year);
        return occurrence&&key(occurrence)===key(d);
      }
      return kind.value==="today"&&d&&matchesArea(e,zone)&&
        (contextMonth(e,d)||e.date&&key(e.date)<=key(d)&&key(d)<=key(e.endDate??e.date));
    }).map(e=>({...e,restricted:restrictedFeast(e),when:e.also&&contextMonth(e,d)&&e.also.some(t=>t.month===d.month&&t.year===d.year)?months[d.month-1]+" "+d.year:e.when,text:[contextMonth(e,d)||e.summary,usages[e.id]].filter(Boolean).join(" "),mj:e.id==="pa0371"&&d?.year>=569?"MJ · vérifier la situation de Viramis avant de décrire sa présence.":restrictedFeast(e)?"Secret MJ · Amazonia, PDF 73":e.annual?"":contextMonth(e,d)?"Contexte du mois · jour inconnu, consulter avant partage.":"Historique MJ · contrôler les révélations avant tout partage."}));
    render();
  }
  $(".reveal").onchange=$(".zone").onchange=kind.onchange=depth.oninput=refresh;
  $('[data-pc="draw"]').onclick=()=>{refresh();if(items.length){items=[items[Math.floor(Math.random()*items.length)]];render();list.querySelector("input").checked=true;}};
  $('[data-pc="share"]').onclick=()=>run(()=>{
    const e=items[list.querySelector("input:checked")?.value];
    if(!e)throw Error("Choisissez une fiche.");
    return share("Polaris · "+(e.when??e.nation),[{label:e.title,text:e.text,restricted:e.restricted}]);
  });
  refresh();
}
