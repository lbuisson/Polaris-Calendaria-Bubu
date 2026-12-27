import {MODULE,check,fmt,esc,btn,options,confirm} from "./core.mjs";
// Un journal distinct par monde. Aucune donnée narrative dans les paramètres publics.
const marker="registre2";
function ledger(){
  if(!game.user.isGM)return;
  const docs=Array.from(game.journal??[]).filter(j=>j.getFlag(MODULE,marker));
  if(docs.length>1)throw Error("Deux registres Polaris détectés. Vérifiez les journaux du monde.");
  const doc=docs[0];
  if(doc&&Object.entries(doc.ownership).some(([id,v])=>v>0&&!game.users.find(u=>u.id===id)?.isGM))throw Error("Rétablissez les droits privés du registre Polaris avant utilisation.");
  return doc;
}
export function readLedger(field){
  return ledger()?.getFlag(MODULE,field)??[];
}
let queue=Promise.resolve();
export function record(field,modify){
  const task=queue.then(async()=>{
    check();
    let doc=ledger();
    const next=modify(readLedger(field));
    if(!doc){
      doc=await (globalThis.foundry?.documents?.JournalEntry??globalThis.JournalEntry).create({name:"Polaris · Registre du MJ",ownership:{default:0},
        flags:{[MODULE]:{[marker]:true,[field]:next}}});
      if(!doc)throw Error("Création du registre refusée.");
    }else if(!await doc.setFlag(MODULE,field,next))throw Error("Enregistrement du registre refusé.");
  });
  queue=task.catch(()=>{});
  return task;
}

export const regions=["Hégémonie","Ligue Rouge","République du Corail","Alliance Polaire","Union Méditerranéenne","Amazonia","Équinoxe","Autre"];
export function places(){
  const groups=readLedger("groups");
  return `<details class="pc-groups"><summary>Groupes et escales · réglages MJ</summary>
  <div class="pc-row"><input class="place" type="text" maxlength="80" placeholder="Groupe et port" aria-label="Nom de l’escale">
  <select class="basin" aria-label="Zone de l’escale">${options(regions.map(n=>[n,n]))}</select>
  ${btn("saveGroup","Enregistrer l’escale")}</div>
  <div class="members">${Array.from(game.users).filter(u=>!u.isGM).map(u=>`<label><input type="checkbox" value="${esc(u.id)}"> ${esc(u.name)}</label>`).join(" ")}</div>
  <small>Sélectionnez une escale pour la modifier. Sélectionnez Toutes les zones pour en créer une. Le filtre ne change pas les destinataires.</small></details>
  <div class="pc-row"><select class="portGroup" aria-label="Lieu de campagne">${options([["","Toutes les zones"],...groups.map(g=>[g.name,g.name+" · "+g.zone])])}</select>
  <span class="pc-grow placeHint"></span></div>`;
}
export function groupAt(panel){
  return readLedger("groups").find(g=>g.name===panel.querySelector(".portGroup")?.value);
}
export function bindPlaces(panel,run,refresh){
  const $=s=>panel.querySelector(s),field=$(".portGroup");
  const fields=()=>Array.from(panel.querySelectorAll(".members input"));
  function update(){
    const g=groupAt(panel);
    $(".place").value=g?.name??"";
    $(".basin").value=g?.zone??regions[0];
    for(const input of fields())input.checked=!!g?.ids.includes(input.value);
    $(".placeHint").textContent=g?"Zone de diffusion · "+g.zone:"Aucune escale sélectionnée";
    $(".unlock").checked=false;
    $(".audience").value="secret";$(".audience").onchange();
    refresh();
  }
  field.onchange=update;
  $('[data-pc="saveGroup"]').onclick=()=>run(async()=>{
    const name=$(".place").value.trim(),zone=$(".basin").value,ids=fields().filter(e=>e.checked).map(e=>e.value);
    if(!name||!ids.length)throw Error("Nommez l’escale et cochez les membres du groupe.");
    if(readLedger("groups").some(g=>g.name===name&&name!==field.value))throw Error("Nom déjà utilisé.");
    await record("groups",rows=>[...rows.filter(g=>g.name!==field.value),{name,zone,ids}]);
    field.innerHTML=options([["","Toutes les zones"],...readLedger("groups").map(g=>[g.name,g.name+" · "+g.zone])],name);
    update();return "Escale enregistrée.";
  });
  update();
}
export function history(panel,run){
  const el=panel.querySelector(".history");
  function paint(){
    const rows=readLedger("deliveries");
    el.innerHTML=`<summary>Historique MJ · ${rows.length} envoi(s)</summary><div class="pc-scroll">`+
      rows.map((r,i)=>`<div class="pc-line"><span><strong>${fmt(r.date)} · ${esc(r.place||"Toutes les zones")} · ${esc(r.to)}</strong>${esc(r.label)} — ${esc(r.text)}<small>${r.voided?"Annulé dans le registre":btn("void"+i,"Marquer comme erreur")}</small></span></div>`).reverse().join("")+"</div>";
    rows.forEach((r,i)=>{
      const b=el.querySelector('[data-pc="void'+i+'"]');
      if(b)b.onclick=()=>run(async()=>{
        if(!await confirm("Rectifier le registre","Le message envoyé reste dans le chat. Confirmer la rectification ?"))return;
        await record("deliveries",all=>all.map((x,j)=>i===j?{...x,voided:true}:x));paint();
      });
    });
  }
  paint();return paint;
}
