import {MODULE,check,fmt,esc,btn,options,confirm} from "./core.mjs";
import {readLedger,record} from "./coffre.mjs";
export {readLedger,record};

export const regions=["Hégémonie","Ligue Rouge","République du Corail","Alliance Polaire","Union Méditerranéenne","Amazonia","Équinoxe","Autre"];
// Le nom d’origine rattache les envois 3.4.x sans récrire leur contenu.
export const groupLabel=g=>[g.name,g.stop,g.zone].filter(Boolean).join(" · ");
export function belongs(row,group){
  if(!group)return false;
  if(row.groupId)return row.groupId===group.id;
  const previous=group.id?group.legacyName:group.name;
  return !!previous&&row.place===previous;
}
export function places(){
  const groups=readLedger("groups");
  return `<details class="pc-groups"><summary>Groupes et escales · réglages MJ</summary>
  <div class="pc-row"><input class="place" type="text" maxlength="80" placeholder="Groupe permanent" aria-label="Nom du groupe">
  <input class="stop" type="text" maxlength="80" placeholder="Escale actuelle" aria-label="Escale actuelle">
  <select class="basin" aria-label="Zone de l’escale">${options(regions.map(n=>[n,n]))}</select>
  ${btn("saveGroup","Enregistrer le groupe")}</div>
  <div class="members">${Array.from(game.users).filter(u=>!u.isGM).map(u=>`<label><input type="checkbox" value="${esc(u.id)}"> ${esc(u.name)}</label>`).join(" ")}</div>
  <small>Pour changer de port, modifiez l’escale du groupe sélectionné. Choisissez une zone dans le bandeau pour créer un autre groupe. Tout changement rétablit Secret · MJ.</small></details>
  <div hidden><select class="portGroup" aria-label="Lieu de campagne">${options([["","Toutes les zones"],...groups.map(g=>[g.name,groupLabel(g)])])}</select>
  <span class="pc-grow placeHint"></span></div>`;
}
export function groupAt(panel){
  return readLedger("groups").find(g=>g.name===panel.querySelector(".portGroup")?.value);
}
export function bindPlaces(panel,run,refresh,{place="",zone="",changed}={}){
  const $=s=>panel.querySelector(s),field=$(".portGroup");
  const fields=()=>Array.from(panel.querySelectorAll(".members input"));
  field.value=place;
  let selected;
  function update(notify=false){
    const g=groupAt(panel);
    selected=JSON.stringify(g);
    if(notify){zone=g?.zone??"";changed?.(g?.name||"",zone);}
    panel.dataset.zone=zone;
    $(".place").value=g?.name??"";
    $(".stop").value=g?.stop??"";
    $(".basin").value=g?.zone??(regions.includes(zone)?zone:regions[0]);
    for(const input of fields())input.checked=!!g?.ids.includes(input.value);
    $(".placeHint").textContent=g?"Zone de diffusion · "+g.zone:"Aucune escale sélectionnée";
    $(".unlock").checked=false;
    if($(".reveal"))$(".reveal").checked=false;
    for(const x of panel.querySelectorAll(".targets :checked"))x.checked=false;
    $(".audience").value="secret";$(".audience").onchange();
    refresh();$(".history")?.onpaint?.();
  }
  field.onchange=()=>update(true);
  $('[data-pc="saveGroup"]').onclick=()=>run(async()=>{
    const name=$(".place").value.trim(),zone=$(".basin").value,ids=fields().filter(e=>e.checked).map(e=>e.value);
    const stop=$(".stop").value.trim(),prior=field.value,snapshot=selected;
    if(!name||!ids.length)throw Error("Nommez le groupe et cochez ses membres.");
    await record("groups",rows=>{
      const g=prior?rows.find(row=>row.name===prior):null;
      if(prior&&(!g||JSON.stringify(g)!==snapshot))throw Error("Groupe modifié. Rouvrez le tableau avant de poursuivre.");
      if(rows.some(row=>row!==g&&row.name.toLowerCase()===name.toLowerCase()))throw Error("Nom déjà utilisé.");
      const next={...g,name,stop,zone,ids,id:g?.id??foundry.utils?.randomID?.()??crypto.randomUUID()};
      if(g&&!g.id)next.legacyName=g.name;
      return g?rows.map(row=>row===g?next:row):[...rows,next];
    });
    field.innerHTML=options([["","Toutes les zones"],...readLedger("groups").map(g=>[g.name,groupLabel(g)])],name);
    update(true);return "Groupe et escale enregistrés.";
  });
  update();
}
export function history(panel,run){
  const el=panel.querySelector(".history");
  function paint(){
    const all=readLedger("deliveries"),group=groupAt(panel);
    const rows=all.map((r,i)=>({r,i})).filter(({r})=>!group||belongs(r,group));
    el.innerHTML=`<summary>Historique MJ · ${rows.length} envoi(s)</summary><div class="pc-scroll">`+
      rows.map(({r,i})=>`<div class="pc-line"><span><strong>${fmt(r.date)} · ${esc(r.place||"Toutes les zones")} · ${esc(r.to)}</strong>${esc(r.label)} — ${esc(r.text)}<small>${r.voided?"Annulé dans le registre":btn("void"+i,"Marquer comme erreur")}</small></span></div>`).reverse().join("")+"</div>";
    rows.forEach(({r,i})=>{
      const b=el.querySelector('[data-pc="void'+i+'"]');
      if(b)b.onclick=()=>run(async()=>{
        if(!await confirm("Rectifier le registre","Le message envoyé reste dans le chat. Confirmer la rectification ?"))return;
        await record("deliveries",all=>all.map((x,j)=>i===j&&JSON.stringify(x)===JSON.stringify(r)?{...x,voided:true}:x));paint();
      });
    });
  }
  el.onpaint=paint;paint();return paint;
}
