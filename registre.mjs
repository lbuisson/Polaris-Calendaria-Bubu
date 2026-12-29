import {MODULE,check,fmt,esc,btn,options,confirm} from "./core.mjs";
import {readLedger,record} from "./coffre.mjs";
export {readLedger,record};

export const regions=["Hégémonie","Ligue Rouge","République du Corail","Alliance Polaire","Union Méditerranéenne","Amazonia","Équinoxe","Autre"];
export function places(){
  const groups=readLedger("groups");
  return `<details class="pc-groups"><summary>Groupes et escales · réglages MJ</summary>
  <div class="pc-row"><input class="place" type="text" maxlength="80" placeholder="Groupe et port" aria-label="Nom de l’escale">
  <select class="basin" aria-label="Zone de l’escale">${options(regions.map(n=>[n,n]))}</select>
  ${btn("saveGroup","Enregistrer l’escale")}</div>
  <div class="members">${Array.from(game.users).filter(u=>!u.isGM).map(u=>`<label><input type="checkbox" value="${esc(u.id)}"> ${esc(u.name)}</label>`).join(" ")}</div>
  <small>Dans le bandeau, choisissez une escale pour la modifier ou une zone pour en créer une. Tout changement rétablit Secret · MJ.</small></details>
  <div hidden><select class="portGroup" aria-label="Lieu de campagne">${options([["","Toutes les zones"],...groups.map(g=>[g.name,g.name+" · "+g.zone])])}</select>
  <span class="pc-grow placeHint"></span></div>`;
}
export function groupAt(panel){
  return readLedger("groups").find(g=>g.name===panel.querySelector(".portGroup")?.value);
}
export function bindPlaces(panel,run,refresh,{place="",zone="",changed}={}){
  const $=s=>panel.querySelector(s),field=$(".portGroup");
  const fields=()=>Array.from(panel.querySelectorAll(".members input"));
  field.value=place;
  function update(notify=false){
    const g=groupAt(panel);
    if(notify){zone=g?.zone??"";changed?.(g?.name||"",zone);}
    panel.dataset.zone=zone;
    $(".place").value=g?.name??"";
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
    if(!name||!ids.length)throw Error("Nommez l’escale et cochez les membres du groupe.");
    if(readLedger("groups").some(g=>g.name===name&&name!==field.value))throw Error("Nom déjà utilisé.");
    await record("groups",rows=>[...rows.filter(g=>g.name!==field.value),{name,zone,ids}]);
    field.innerHTML=options([["","Toutes les zones"],...readLedger("groups").map(g=>[g.name,g.name+" · "+g.zone])],name);
    update(true);return "Escale enregistrée.";
  });
  update();
}
export function history(panel,run){
  const el=panel.querySelector(".history");
  function paint(){
    const all=readLedger("deliveries"),place=groupAt(panel)?.name;
    const rows=all.map((r,i)=>({r,i})).filter(({r})=>!place||r.place===place);
    el.innerHTML=`<summary>Historique MJ · ${rows.length} envoi(s)</summary><div class="pc-scroll">`+
      rows.map(({r,i})=>`<div class="pc-line"><span><strong>${fmt(r.date)} · ${esc(r.place||"Toutes les zones")} · ${esc(r.to)}</strong>${esc(r.label)} — ${esc(r.text)}<small>${r.voided?"Annulé dans le registre":btn("void"+i,"Marquer comme erreur")}</small></span></div>`).reverse().join("")+"</div>";
    rows.forEach(({r,i})=>{
      const b=el.querySelector('[data-pc="void'+i+'"]');
      if(b)b.onclick=()=>run(async()=>{
        if(!await confirm("Rectifier le registre","Le message envoyé reste dans le chat. Confirmer la rectification ?"))return;
        await record("deliveries",all=>all.map((x,j)=>i===j?{...x,voided:true}:x));paint();
      });
    });
  }
  el.onpaint=paint;paint();return paint;
}
