import {placeholder} from "./prive.mjs";
import {loadLedger,updateDispatches} from "./coffre.mjs";
import {readLedger,places,groupAt,bindPlaces,history} from "./registre.mjs";
import {dialogOptions,check,active,api,esc,fmt,months,key,options,confirm,btn,norm,MODULE} from "./core.mjs";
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
const LR="Ligue Rouge",HE="Hégémonie",U88="Univers · PDF 87–88",choice="La vérité est laissée au MJ.";
const supplement=[
 ["flottes",567,10,"Les flottes hégémoniennes en manœuvre menaceraient la Ligue.", "Mouvements confirmés de 567 à fin 568."],
 ["orbite",567,10,"Des tirs orbitaux ont été repérés en Amérique du Sud.","Tirs de juillet et août 567. Rapprochement avec la chronologie générale.","pa0146"],
 ["dame",567,10,"Près d’Oneral, des témoins disent avoir vu la Dame des Profondeurs. Ils craignent pour la cité.",choice],
 ["rift",567,11,"Des accrochages opposeraient les États du Rift au royaume de l’Indus.",choice],
 ["amiraute",568,1,"L’amirauté et le palais du Premier Citoyen connaissent une activité inhabituelle.","Attestée à partir du 23 décembre 567.","pa0194","Début"],
 ["victoire",568,1,"La Ligue revendique une victoire navale dans le sud face à l’Hégémonie.","Version partielle des événements du 8 janvier 568.",null,"Fin"],
 ["vrama",568,3,"Des créatures gigantesques auraient été aperçues près de Vrama.",choice+" Aucun lien établi avec la baleine d’août."],
 ["cap",568,6,"Une maladie virulente toucherait une station de la Fédération du Cap.",choice],
 ["proteus",568,7,"La sécurité de plusieurs villes de la Ligue aurait affronté des proteus.",choice],
 ["eclaireurs",568,9,"Des éclaireurs d’Amazonia auraient attaqué des troupes de surface de la Ligue.",choice],
 ["seyar",568,10,"Les autorités offriraient une récompense pour des renseignements sur le pirate Seyar. Il détiendrait des informations sur la dégénérescence génétique.","Découverte confirmée en septembre 568. Diffusion fin octobre.",null,"Fin"],
 ["pretres",568,12,"Des prêtres du Trident seraient morts d’hémorragies cérébrales.",choice],
 ["tasmanie",568,12,"Des marins signalent des attaques d’hommes-poissons en mer de Tasmanie.",choice],
 ["prophete",568,12,"Dans les villes polariennes, on évoque un prophète parmi les cyborgs.","Rumeur. Ne pas en déduire une identité.",null,null,"Alliance Polaire","Alliance Polaire · PDF 19"],
 ["azuria-info",568,12,"À Azuria, les autorités privilégient l’accident pour expliquer la destruction d’un laboratoire.","Thèse officielle, à distinguer de la rumeur.","pa0256",null,"République du Corail","République du Corail · PDF 19"],
 ["azuria-rumeur",568,12,"Des dissidents seraient impliqués dans l’explosion du laboratoire d’Azuria.","Attribution non confirmée. Un seul incident.","pa0256",null,"République du Corail","République du Corail · PDF 19"]
];
for(const [id,year,month,text,truth,fact,phase,zone=LR,source] of supplement){
  wires.push({id,year,month,day:0,text,truth,fact,phase,zone,auto:false,
    source:source??U88+" · Ligue Rouge PDF "+(year===567?26:27)});
}
// Les contextes des deux chapitres sont des circuits de diffusion, pas des frontières physiques.
const circuits=new Map([
 [LR,new Set([0,1,2,4,5,6,7,8,9,13,15,21,22,23,24,25].map(i=>"fil"+i))],
 [HE,new Set([3,9,10,11,12,13,14,15,16,17,18,19,20,21,24,26,27,28].map(i=>"fil"+i))]
]);
export function regional(zone=""){
  const list=[];
  for(const w of wires){
    const shift=zone===LR&&["fil9","fil13"].includes(w.id);
    if(w.zone&&zone&&w.zone!==zone)continue;
    if(zone&&!w.zone&&!circuits.get(zone)?.has(w.id))continue;
    list.push(shift?{...w,month:w.month+1}:w);
  }
  return list.sort((a,b)=>key(a)-key(b));
}
export const editorial=[
 "Union Méditerranéenne · PDF 34 — En 568, le retour de la Voix Divine est évoqué sans mois précis. Fin 568, un mariage est envisagé. L’annonce de 571 (Livre noir, PDF 27) ne confirme pas sa célébration en 586.",
 "Sécession orbitale · Deux mentions à arbitrer, janvier 567 dans Univers 17 et Hégémonie 29, janvier 568 dans Univers 88 et Ligue Rouge 27.",
 "Foreurs · Univers 17 et Hégémonie 29 situent la nouvelle d’une offensive contre eux en décembre 567 et janvier 568. Hégémonie 30 décrit une attaque en sens inverse."
];
const statuses=[
 ["Confirmé","fil3 fil4 fil5 fil7 fil8 fil10 fil11 fil13 fil15 fil16 fil19 fil21 fil24 fil25 flottes amiraute seyar"],
 ["Partiellement exact","fil6 fil9 fil12 fil17 fil18 fil22 fil23 fil26 victoire"],
 ["Démenti","fil1 fil2 fil14 fil27 fil28"],
 ["Version officielle","fil0 azuria-info"],
 ["Rapprochement du MJ","orbite"]
];
export const reliability=id=>statuses.find(([,ids])=>ids.split(" ").includes(id))?.[0]??"Non confirmé";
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
  if(to.whisper.length&&!flags.receipt)throw Error("Référence privée absente.");
  return ChatMessage.create({speaker:{alias:"Polaris · Équinoxe"},content:to.whisper.length?placeholder:card(title,items),
    whisper:to.whisper,flags:{[MODULE]:{receipt:flags.receipt}}});
}
export function destinations(groups=false){
  const players=Array.from(game.users).filter(u=>!u.isGM);
  const regions=[...new Set(players.map(origin).filter(Boolean))];
  return `<div class="pc-row"><select class="audience" aria-label="Diffusion">${options([["secret","Secret · MJ"],["private","Confidentiel"],["region","Origine"],...(groups?[["group","Groupe de l’escale"]]:[]),["public","Public"]])}</select>
   <select aria-label="Origine du personnage" class="country" hidden>${options(regions.map(n=>[n,n]))}</select>
   <span class="targets" hidden>${players.map(u=>`<label><input type="checkbox" value="${esc(u.id)}"> ${esc(u.name)}</label>`).join(" ")}</span></div>`;
}
// Une seule confirmation active dans ce client, même avec deux panneaux.
// Le contrôle du MJ principal est renouvelé lors de chaque écriture privée.
let sending=false;
const verify="Envoi à vérifier dans Séance. Contrôlez le chat avant toute nouvelle transmission.";
const overlaps=(row,other)=>row.id===other.id&&row.ids.some(id=>other.ids.includes(id));
function assertAvailable(rows,pending){
  if(pending.some(p=>p.rows.some(x=>rows.some(y=>overlaps(x,y)))))throw Error(verify);
}
export function findReceipt(attempt){
  return Array.from(game.messages??[]).find(m=>m.author?.id===attempt.author&&m.getFlag?.(MODULE,"receipt")===attempt.receipt);
}
function finish(attempt,confirmed,messageId){
  return updateDispatches((pending,all)=>{
    const current=pending.find(p=>p.receipt===attempt.receipt);
    if(!current||JSON.stringify(current)!==JSON.stringify(attempt))throw Error("Tentative modifiée ou déjà traitée. Rouvrez Séance.");
    const patch={pendingDeliveries:pending.filter(p=>p!==current)};
    if(confirmed){
      const {rows,...meta}=current;
      patch.deliveries=all.concat(rows.map(row=>({...row,...meta,...(messageId?{messageId}:{})})));
    }
    return patch;
  });
}
export async function resolveDispatch(attempt,confirmed){
  check();
  if(sending)throw Error("Transmission en cours.");
  const action=confirmed?"Confirmer l’envoi dans le registre":"Abandonner la tentative";
  if(!await confirm(action,[attempt.title,attempt.rows[0].to,
    confirmed?"Le texte figurera dans les envois du MJ.":"Le texte ne sera pas inscrit comme transmis.",
    "Aucun message ne sera envoyé ou supprimé."].join("\n")))return "Annulé.";
  check();
  await finish(attempt,confirmed,findReceipt(attempt)?.id);
  return confirmed?"Envoi inscrit sans retransmission.":"Tentative abandonnée. Chat inchangé.";
}
export function privateByDefault(panel){
  const mode=panel.querySelector(".audience");
  if(!mode)return;
  mode.value="secret";
  mode.onchange?.();
  for(const input of panel.querySelectorAll(".targets :checked"))input.checked=false;
}
export function delivery(panel,run) {
  const $=s=>panel.querySelector(s),mode=$(".audience");
  mode.onchange=()=>{
    $(".country").hidden=mode.value!=="region";
    $(".targets").hidden=mode.value!=="private";
    mode.closest(".pc-row")?.classList.toggle("pc-public",mode.value==="public");
  };
  const paint=$(".history")?history(panel,run):null;
  const reset=()=>privateByDefault(panel);
  return async(title,items)=>{
    if(sending)throw Error("Transmission en cours.");
    sending=true;
    try{return await send(title,items);}
    catch(e){reset();throw e;}
    finally{sending=false;}
  };
  async function send(title,items){
    await loadLedger(true);
    const date={...check().getCurrentDateTime()},group=groupAt(panel);
    if(!items.length||items.some(x=>!x.text.trim()))throw Error("Choisissez au moins un texte.");
    if(mode.value==="group"&&!group)throw Error("Sélectionnez une escale.");
    const to=mode.value==="group"?audience("private",group.ids):audience(mode.value,Array.from(panel.querySelectorAll(".targets :checked"),x=>x.value),$(".country").value);
    const recipients=to.whisper.length?to.whisper:Array.from(game.users,u=>u.id);
    const place=group?[group.name,group.stop].filter(Boolean).join(" · "):"";
    const rows=items.filter(x=>x.id||to.whisper.length).map(x=>({date,id:x.id??"atlas:"+x.label,text:x.text,label:x.label,place,...(group?.id?{groupId:group.id,stop:group.stop,zone:group.zone}:{}),to:to.names,ids:recipients}));
    assertAvailable(rows,readLedger("pendingDeliveries"));
    const prior=readLedger("deliveries");
    const repeated=rows.filter(x=>prior.some(r=>!r.voided&&r.id===x.id&&r.ids.some(id=>x.ids.includes(id)&&!game.users.find(u=>u.id===id)?.isGM)));
    if(repeated.length&&!await confirm("Nouvel envoi volontaire",repeated.length+" sujet(s) déjà transmis à au moins un de ces joueurs. Répéter ?"))return "Annulé.";
    const preview=await foundry.applications.api.DialogV2.confirm({
      renderOptions:dialogOptions(),window:{title:mode.value==="secret"?"Aperçu privé du MJ":"Aperçu joueur"},
      content:`<div style="max-height:52vh;overflow:auto">${card(title,items)}</div><p>Destinataires · <strong>${esc(to.names)}</strong></p><p>${to.whisper.length?'Lecture privée avec un MJ connecté. Seuls les destinataires auront accès au texte.':'Ce message sera visible par toute la table.'} Relisez le texte avant envoi.</p>`,
      yes:{label:"Transmettre"},no:{label:"Annuler",default:true},rejectClose:false
    });
    if(!preview)return "Envoi annulé.";
    if(items.some(x=>x.restricted)&&mode.value!=="secret"&&!await confirm("Secret d’Amazonia","Ces fêtes sont réservées au MJ. Confirmer leur révélation ?"))return "Envoi annulé.";
    function verifyAudience(){
      if(key(date)!==key(check().getCurrentDateTime()))throw Error("Date modifiée. Relisez la sélection.");
      if(JSON.stringify(group)!==JSON.stringify(groupAt(panel)))throw Error("Groupe modifié. Relisez la sélection.");
      const verified=mode.value==="group"?audience("private",groupAt(panel)?.ids??[]):audience(mode.value,Array.from(panel.querySelectorAll(".targets :checked"),x=>x.value),$(".country").value);
      const ids=verified.whisper.length?verified.whisper:Array.from(game.users,u=>u.id);
      if(JSON.stringify(verified)!==JSON.stringify(to)||JSON.stringify(ids)!==JSON.stringify(recipients))throw Error("Destinataires modifiés. Vérifiez le nouvel aperçu.");
    }
    verifyAudience();
    if(rows.length){
      const receipt=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,"0")).join("");
      const attempt={receipt,title,rows,author:game.user.id,private:!!to.whisper.length,
        players:Array.from(game.users).filter(u=>!u.isGM&&recipients.includes(u.id)).map(u=>u.id)};
      const stamp=JSON.stringify(prior);
      await updateDispatches((pending,all)=>{
        verifyAudience();
        assertAvailable(rows,pending);
        if(JSON.stringify(all)!==stamp)throw Error("Historique modifié. Relisez la sélection.");
        return {pendingDeliveries:pending.concat(attempt)};
      });
      try{
        await loadLedger(true);
        verifyAudience();
        if(!readLedger("pendingDeliveries").some(p=>p.receipt===receipt))throw Error("Tentative introuvable.");
        const message=await transmit(title,items,to,{receipt});
        if(!message)throw Error("Chat non confirmé.");
        await finish(attempt,true,message.id);
      }catch(e){throw Error(verify,{cause:e});}
      paint?.();
    }else if(!await transmit(title,items,to))throw Error("Envoi non confirmé.");
    reset();
    return "Message envoyé · "+to.names;
  };
}
export function news({panel,events,run,place,zone,changed,drafts=new Map()}){
  const $=s=>panel.querySelector(s);
  panel.innerHTML=`${places()}<div class="pc-row"><select class="wire pc-grow" aria-label="Dépêche"></select>
  <label><input type="checkbox" class="archives"> Inclure le futur pour préparer</label></div>
  ${permissions()}<div class="pc-card"></div><label>Texte à transmettre<textarea rows="4"></textarea></label>
  <div class="pc-row"><small class="pc-draft pc-grow"></small>${btn("original","Rétablir le texte")}</div>
  ${destinations(true)}${btn("send","Prévisualiser et transmettre","pc-main")}
  <small>La date indiquée est celle de circulation. Si seul le mois est connu, le MJ choisit le moment. La fiche de contrôle reste privée. Seuls les circuits documentés sont affichés par escale.</small>
  <details class="history"></details><details><summary>Repères MJ sans diffusion automatique</summary>${editorial.map(t=>"<p>"+esc(t)+"</p>").join("")}</details>`;
  const wire=$(".wire"), edit=$("textarea"), send=delivery(panel,run);
  const local=()=>regional(panel.dataset.zone);
  const draftKey=()=>JSON.stringify([panel.dataset.zone,groupAt(panel)?.name,groupAt(panel)?.stop,wire.value]);
  const hint=()=>$(".pc-draft").textContent=drafts.has(draftKey())?"Brouillon privé · conservé jusqu’à la fermeture du tableau":"Texte d’origine";
  edit.oninput=()=>{drafts.set(draftKey(),edit.value);hint();};
  $('[data-pc="original"]').onclick=()=>{drafts.delete(draftKey());display();};
  const current=()=>local().find(w=>w.id===wire.value);
  const eligible=w=>active()&&available(w,api().getCurrentDateTime(),$(".unlock").checked);
  function display(){
    const w=current(),e=events.find(e=>e.id===w?.fact);
    $(".pc-card").innerHTML=w?`<header>MJ · ${esc(reliability(w.id))} · ${esc(w.source)}</header>${esc(w.truth)}${e?`<small>Fait · ${esc(e.when)} · ${esc(e.title)}</small>`:""}${eligible(w)?"":"<small>Préparation uniquement · vérifiez la période et confirmez la circulation.</small>"}`:"Aucune dépêche documentée pour cette sélection.";
    edit.disabled=!w;
    edit.value=w?(drafts.get(draftKey())??w.text):"";
    hint();$('[data-pc="send"]').disabled=!w||!eligible(w);
  }
  function refresh(){
    const now=active()&&api().getCurrentDateTime();
    wire.innerHTML=options(local().filter(w=>$(".archives").checked||eligible(w)||now&&!w.day&&w.year===now.year&&w.month===now.month).reverse().map(w=>[w.id,period(w)+" · "+w.text.slice(0,55)+"…"]),wire.value);
    display();
  }
  const reset=()=>{
    $(".unlock").checked=false;
    privateByDefault(panel);
  };
  wire.onchange=()=>{reset();display();};$(".archives").onchange=()=>{reset();refresh();};
  $(".unlock").onchange=display;
  bindPlaces(panel,run,refresh,{place,zone,changed});
  $('[data-pc="send"]').onclick=()=>run(()=>{
    const w=current();if(!w||!eligible(w))throw Error("Cette nouvelle ne circule pas encore.");
    return send("Dépêche d’Équinoxe",[{id:w.id,label:period(w),text:edit.value}]);
  });
}
