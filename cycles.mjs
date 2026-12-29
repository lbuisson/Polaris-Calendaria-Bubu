import {api,check,fmt,esc,btn,options,confirm,pad} from "./core.mjs";
import {readLedger,record,groupLabel} from "./registre.mjs";
import {transmit,audience} from "./reseau.mjs";

const day=86400;
// Chaque modèle est local au sujet choisi. Les périodes mensuelles suivent le calendrier.
export const models=[
 ["sejour","Permis de séjour ordinaire","15 jours en général",15*day,0,"Hégémonie 24","À partir de l’arrivée au port. Adaptez la durée au document délivré. Un permis permanent ne demande aucun rappel."],
 ["concession","Demande de concession","6 à 24 semaines",42*day,0,"Ligue Rouge 64","Délai indicatif à partir du dépôt. Aucune autorisation automatique. Les enchères mensuelles ont leur propre rappel."],
 ["quart","Relève de caserne · Équinoxe","6 h",21600,0,"Équinoxe 17","Seulement pour les escouades soumises au roulement habituel."],
 ["ariane","Code des ascenseurs protégés · Ariane","3 jours",3*day,0,"Équinoxe 39","Accès gardés à la cité souterraine, réservés au MJ."],
 ["mine","Rotation des clans de mineurs","2 semaines",14*day,0,"Union Méditerranéenne 35","Rythme habituel. Sélectionnez le clan concerné."],
 ["droits","Enchères des droits non revendiqués","1 mois",0,1,"Ligue Rouge 64","Choisissez la première vente. Une demande peut prendre de 6 à 24 semaines, sans date certaine."],
 ["eau","Armure hydratante","48 h",2*day,0,"Livre de base 2, 69","Renouveler le système d’hydratation, coût indiqué de 60 sols."],
 ["soin","Contrôle du risque d’infection","2 jours",2*day,0,"Livre de base 2, 204","Précisez la localisation. Seulement pour les blessures concernées et insuffisamment soignées. Terminez après les soins adaptés."],
 ["cyborg","Injection du cyborg","6 mois",0,6,"Alliance Polaire 98","Pour le modèle concerné. Les séances virtuelles sont un besoin distinct, environ tous les dix jours."],
 ["veloce","Régénération · tenue légère Véloce","1 jour",day,0,"Amazonia 102","Vérifier la récupération d’un seuil. Aucun autre modèle."],
 ["vote","Maintien du président du Parlement","1 an",0,12,"République du Corail 35","Date du vote à préciser par le MJ."],
 ["permis","Permis de séjour spécial","1 an",0,12,"Hégémonie 24","Seulement les permis renouvelables annuellement."],
 ["cerbere","Cerbère · compte à rebours","10 min",600,0,"Recueil de scénarios 24","Au départ des Hégémoniens. Une seule alerte au terme du compte à rebours."],
 ["marche","Murmures · ouverture du marché","chaque jour à 10 h",day,0,"Recueil de scénarios 73","Horaire habituel de 10 h à 17 h. Réservé à ce scénario."]
].map(([id,title,rate,seconds,months,source,hint])=>({id,title,rate,seconds,months,source,hint}));
const model=id=>models.find(x=>x.id===id);
const stamp=d=>fmt(d)+" · "+pad(d.hour)+":"+pad(d.minute);
const index=d=>d.year*12+d.month-1;
function shift(d,n,a){
  const k=index(d)+n,target={...d,year:Math.floor(k/12),month:k%12+1};
  // Préserver le quantième d’origine après un mois plus court.
  const length=[31,(target.year%4===0&&(target.year%100!==0||target.year%400===0))?29:28,31,30,31,30,31,31,30,31,30,31];
  target.day=Math.min(d.day,length[target.month-1]);
  return a.dateToTimestamp(target);
}
export function at(c,n,a=api()){
  const m=model(c.model);
  if(m.id==="concession")return n>1?Infinity:a.dateToTimestamp(c.anchor)+[42,168][n]*day;
  if(m.id==="sejour")return n>0?Infinity:a.dateToTimestamp(c.anchor)+(c.days??15)*day;
  if(m.id==="cerbere"&&n>0)return Infinity;
  return m.months?shift(c.anchor,(n+c.offset)*m.months,a):a.dateToTimestamp(c.anchor)+(n+c.offset)*m.seconds;
}
export function through(c,t,a=api()){
  const m=model(c.model),first=at(c,0,a);
  if(t<first)return -1;
  if(m.id==="concession")return Number(t>=at(c,1,a));
  if(["sejour","cerbere"].includes(m.id))return 0;
  if(!m.months)return Math.floor((t-first)/m.seconds);
  let n=Math.floor((index(a.timestampToDate(t))-index(c.anchor))/m.months)-c.offset;
  return at(c,n,a)>t?n-1:n;
}
export function nextCycle(c,t,a=api()){
  return at(c,Math.max(c.last,through(c,t-1,a))+1,a);
}
export function crossings(c,start,end,a=api()){
  if(c.state!=="active"||end<=start)return null;
  const n=through(c,end,a),previous=Math.max(c.last,through(c,start,a));
  return n>previous?{n,count:n-previous,when:a.timestampToDate(at(c,n,a))}:null;
}
export function advanceWarning(c,start,end,a=api()){
  if(c.state!=="active"||!c.lead||end<=start)return;
  const n=through(c,end+c.lead,a);
  if(n<=Math.max(c.last,c.warned??-1)||n<0)return;
  const target=at(c,n,a);
  if(target>end&&target-c.lead>start)return {n,target,when:a.timestampToDate(target)};
}
export function cycleName(c,groups){
  if(!c.groupId)return c.name;
  const g=(groups??readLedger("groups")).find(g=>g.id===c.groupId);
  return g?baseName(c)+" · "+groupLabel(g):c.name+" · groupe introuvable";
}
function baseName(c){
  const suffix=" · "+c.group;
  return c.group&&c.name.endsWith(suffix)?c.name.slice(0,-suffix.length):c.name;
}
function ensureCrew(g){
  if(!g?.id||!readLedger("groups").some(x=>x.id===g.id&&x.name===g.name&&x.stop===g.stop&&x.zone===g.zone))
    throw Error("Groupe absent ou modifié. Vérifiez le groupe dans Dépêches et sélectionnez-le à nouveau.");
}
function uniqueCrew(all,c){
  if(all.some(x=>x.id!==c.id&&x.state!=="done"&&x.subject===c.subject&&
    (x.groupId&&c.groupId?x.groupId===c.groupId&&baseName(x)===baseName(c):x.name===c.name)))
    throw Error("Suivi déjà actif ou en pause. Distinguez les sujets avec un intitulé.");
}
export function milestone(c,n){
  if(c.model!=="concession")return cycleName(c);
  return cycleName(c)+(n===0?" · début du délai indicatif":" · fin du délai indicatif");
}
export async function alertCycles(t,delta,a=api()){
  if(delta<=0)return;
  const due=[],messages=[];
  for(const c of readLedger("cycles")){
    const hit=crossings(c,t-delta,t,a),early=advanceWarning(c,t-delta,t,a);
    if(!hit&&!early)continue;
    // Aucun intitulé, groupe ou sujet de campagne dans les données du chat.
    const generic={model:c.model,name:model(c.model).title};
    if(hit)messages.push({label:milestone(generic,hit.n)+" · "+stamp(hit.when),
      text:(hit.count>1?hit.count+" occurrences franchies. ":"")+model(c.model).hint});
    if(early)messages.push({label:"Préavis · "+milestone(generic,early.n),text:"Échéance le "+stamp(early.when)});
    due.push({c,hit,early});
  }
  if(!due.length)return;
  if(!await transmit("Échéances Polaris · MJ",messages,audience("secret")))throw Error("Envoi des échéances non confirmé.");
  await record("cycles",all=>all.map(c=>{
    const row=due.find(x=>x.c.id===c.id&&JSON.stringify(x.c)===JSON.stringify(c));
    if(!row)return c;
    const {hit,early}=row;
    return {...c,last:hit?Math.max(c.last,hit.n):c.last,warned:early?.n??c.warned??-1,
      state:hit&&c.model==="cerbere"?"done":c.state};
  }));
}
export function upcomingCycles(a=api()){
  const now=a.dateToTimestamp(a.getCurrentDateTime());
  return readLedger("cycles").filter(c=>c.state==="active").flatMap(c=>{
    const n=Math.max(c.last,through(c,now-1,a))+1,t=at(c,n,a);
    if(!Number.isFinite(t))return [];
    return [{title:milestone(c,n),target:a.timestampToDate(t),at:t,delta:t-now,kind:c.model==="quart"?"Quart de service":"Cycle",subject:c.subject}];
  }).sort((x,y)=>x.at-y.at);
}
export function postpone(c,days,a=api()){
  if(!Number.isInteger(days)||days<1||days>3650)throw Error("Report de 1 à 3 650 jours attendu.");
  if(c.model==="concession"||c.model==="marche"||c.model==="cerbere")throw Error("Période fixe.");
  const anchor=a.timestampToDate(a.dateToTimestamp(c.anchor)+days*day);
  const {year,month,day:d,hour,minute,second=c.anchor.second??0}=anchor;
  return {...c,anchor:{year,month,day:d,hour,minute,second},warned:-1};
}
export const cycleForm=()=>`<details class="pc-cycles"><summary>Modèles des ouvrages · rappels secrets du MJ</summary>
  <div class="pc-row"><select class="pattern pc-grow" aria-label="Modèle de rappel">${options(models.map(m=>[m.id,m.title+" · "+m.rate]))}</select>
  <select class="anchor" aria-label="Début du rappel"><option value="now">Depuis maintenant</option><option value="first">Première échéance à la date saisie</option></select>
  ${btn("begin","Activer le rappel")}</div>
  <div class="pc-row">
  <label class="pc-stay">Durée du permis (jours) <input class="stay" type="number" value="15" min="1" max="3650"></label>
  <label>Préavis (heures) <input class="lead" type="number" value="0" min="0" max="8760"></label>
  <select class="pc-group pc-grow" aria-label="Groupe ou escale"></select></div>
  <small class="rule"></small><small>Reprend le sujet et l’intitulé ci-dessus. L’activation crée un suivi privé dans le registre du monde. Les alertes suivent l’heure de Calendaria sans modifier les fiches. Une reprise conserve le rythme et ignore les échéances passées.</small>
  <div class="cycleList"></div></details>`;
export function bindCycles({panel,run,read,valid,subject}){
  const $=s=>panel.querySelector(s),pattern=$(".pattern"),origin=$(".anchor");
  const group=$(".pc-group");
  let choices=[];
  function selectedCrew(){
    const g=choices.find(x=>x.id===group.value);
    ensureCrew(g);
    return g;
  }
  function groups(){
    const saved=group.value;
    choices=readLedger("groups");
    group.innerHTML=options([["","Sans groupe"],...choices.filter(g=>g.id).map(g=>[g.id,groupLabel(g)])],saved);
    if(choices.some(g=>!g.id))group.insertAdjacentHTML("beforeend",'<option disabled>Ancien groupe · enregistrer dans Dépêches</option>');
    if(saved&&!choices.some(g=>g.id===saved)){
      group.insertAdjacentHTML("beforeend",'<option value="missing" disabled>Groupe absent · choisir à nouveau</option>');
      group.value="missing";
    }
  }
  function info(){
    const m=model(pattern.value);
    if(["cerbere","marche"].includes(m.id))origin.value="now";
    origin.disabled=["cerbere","marche"].includes(m.id);
    $(".pc-stay").hidden=m.id!=="sejour";
    origin.options[1].textContent=m.id==="sejour"?"Arrivée à la date saisie":m.id==="concession"?"Dépôt à la date saisie":"Première échéance à la date saisie";
    $(".rule").textContent=m.hint+" · PDF "+m.source;
  }
  function draw(){
    const a=api(),now=a.dateToTimestamp(a.getCurrentDateTime());
    groups();
    const rows=readLedger("cycles").filter(c=>c.state!=="done");
    $(".cycleList").innerHTML=rows.map((c,i)=>{
      const m=model(c.model),first=at(c,0,a),last=at(c,1,a),next=nextCycle(c,now,a);
      const window=c.model==="concession",fixed=window||["marche","cerbere"].includes(c.model);
      const passed=!Number.isFinite(next),date=t=>stamp(a.timestampToDate(t));
      const label=window?date(first)+" → "+date(last):date(passed?first:next);
      const state=c.state==="paused"?"En pause":passed?"Échéance atteinte ou dépassée":window&&now>=first?"Délai en cours":"À venir";
      return `<article class="pc-follow"><div class="pc-row"><strong class="pc-grow">${esc(cycleName(c,choices))}</strong>
       <b class="${passed?"pc-late":""}">${state}</b></div>
       ${c.group?`<small>À la création · ${esc(c.group)}${c.groupId?"":" · ancien suivi sans lien"}</small>`:""}
       ${label}<small>PDF ${m.source} · ${esc(m.hint)}${c.lead?" · Préavis "+c.lead/3600+" h":""}</small>
       <div class="pc-row">${c.group&&!c.groupId?btn("link"+i,"Relier au groupe choisi"):""}${fixed?"":`<input type="number" aria-label="Report en jours" class="delay${i}" min="1" max="3650" value="1">${btn("shift"+i,c.model==="sejour"?"Prolonger (jours)":"Reporter (jours)") }`}
       ${c.model==="cerbere"?"":btn("pause"+i,c.state==="paused"?"Reprendre":"Pause")}${btn("end"+i,"Terminer")}</div></article>`;
    }).join("")||"Aucun suivi en cours.";
    rows.forEach((c,i)=>{
      const link=$('[data-pc="link'+i+'"]');
      if(link)link.onclick=()=>run(async()=>{
        const g=selectedCrew();
        if(!await confirm("Relier ce suivi au groupe ?",c.name+" → "+groupLabel(g)+"\nLe nom initial reste conservé."))return "Annulé.";
        await record("cycles",all=>{
          ensureCrew(g);
          const old=all.find(x=>x.id===c.id);
          if(JSON.stringify(old)!==JSON.stringify(c))throw Error("Suivi modifié. Vérifiez le registre.");
          const next={...c,groupId:g.id};
          uniqueCrew(all,next);
          return all.map(x=>x.id===c.id?next:x);
        });
        draw();return "Groupe relié au suivi.";
      });
      for(const op of ["pause","end","shift"]){
        const b=$('[data-pc="'+op+i+'"]');if(!b)continue;
        b.onclick=()=>run(async()=>{
          const moved=op==="shift"?postpone(c,$(".delay"+i).valueAsNumber,a):null;
          if(moved){
            const due=at(moved,c.model==="sejour"?0:c.last+1,a);
            if(due<=a.dateToTimestamp(check().getCurrentDateTime()))throw Error("La nouvelle échéance est déjà passée.");
            if(!await confirm("Décaler le suivi et ses prochaines occurrences ?",cycleName(c)+" · "+stamp(a.timestampToDate(due))))return "Annulé.";
          }
          if(op==="end"&&!await confirm("Terminer le rappel",cycleName(c)))return "Annulé.";
          const t=a.dateToTimestamp(check().getCurrentDateTime());
          await record("cycles",all=>all.map(x=>{
            if(x.id!==c.id||x.state==="done")return x;
            if(moved){
              if(JSON.stringify({...x,warned:0})!==JSON.stringify({...c,warned:0}))throw Error("Suivi modifié. Vérifiez le registre.");
              return {...moved,last:c.model==="sejour"?-1:c.last};
            }
            const state=op==="end"?"done":x.state==="paused"?"active":"paused";
            return {...x,state,last:Math.max(x.last,through(x,t,a))};
          }));
          draw();return "Suivi actualisé.";
        });
      }
    });
  }
  pattern.onchange=info;
  $('[data-pc="begin"]').onclick=()=>run(async()=>{
    const a=check(),now=a.getCurrentDateTime(),t=a.dateToTimestamp(now),m=model(pattern.value),label=$(".title").value.trim();
    if(m.id==="soin"&&!label)throw Error("Précisez la localisation de la blessure dans l’intitulé.");
    const raw=origin.value==="first"?read():now;
    let {year,month,day,hour,minute,second=0}=raw;
    const c={model:m.id,anchor:{year,month,day,hour,minute,second},offset:origin.value==="first"?0:1,
      last:-1,state:"active",subject:subject()?.[0]??"",name:[m.title,label,subject()?.[1]].filter(Boolean).join(" · ")};
    const lead=$(".lead").valueAsNumber;
    if(!Number.isInteger(lead)||lead<0||lead>8760)throw Error("Préavis entier de 0 à 8 760 heures attendu.");
    c.lead=lead*3600;
    const crew=group.value?selectedCrew():null;
    if(crew){c.group=crew.name;c.groupId=crew.id;c.name+=" · "+crew.name;}
    if(m.id==="sejour"){
      c.days=$(".stay").valueAsNumber;
      if(!Number.isInteger(c.days)||c.days<1||c.days>3650)throw Error("Vérifiez la durée du permis.");
    }
    if(m.id==="marche"){
      Object.assign(c.anchor,{hour:10,minute:0,second:0});
      c.offset=a.dateToTimestamp(c.anchor)>t?0:1;
    }
    if(!valid(c.anchor,a)||at(c,0,a)<=t)throw Error("Choisissez une première échéance valide à venir.");
    const first=a.timestampToDate(at(c,0,a));
    if(c.lead&&at(c,0,a)-c.lead<=t)throw Error("Le préavis précède l’heure actuelle. Réduisez-le.");
    const labelDate=m.id==="concession"?" → "+stamp(a.timestampToDate(at(c,1,a))):"";
    if(!await confirm("Activer ce rappel MJ ?",cycleName(c)+" · "+stamp(first)+labelDate+" · "+(c.days?c.days+" jours":m.rate)+(lead?" · préavis "+lead+" h":"")))return "Annulé.";
    if(a.dateToTimestamp(check().getCurrentDateTime())>=at(c,0,a))throw Error("Échéance passée. Recalculez le départ.");
    await record("cycles",all=>{
      if(crew)ensureCrew(crew);
      uniqueCrew(all,c);
      return [...all,{...c,id:all.length+1}];
    });
    draw();return "Rappel MJ activé.";
  });
  info();draw();return draw;
}
