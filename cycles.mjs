import {api,check,fmt,esc,btn,options,confirm,pad} from "./core.mjs";
import {readLedger,record} from "./registre.mjs";
import {transmit,audience} from "./reseau.mjs";

const day=86400;
// Chaque modèle est local au sujet choisi. Les périodes mensuelles suivent le calendrier.
export const models=[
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
  if(m.id==="cerbere"&&n>0)return Infinity;
  return m.months?shift(c.anchor,(n+c.offset)*m.months,a):a.dateToTimestamp(c.anchor)+(n+c.offset)*m.seconds;
}
export function through(c,t,a=api()){
  const m=model(c.model),first=at(c,0,a);
  if(t<first)return -1;
  if(m.id==="cerbere")return 0;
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
export async function alertCycles(t,delta,a=api()){
  if(delta<=0)return;
  const due=readLedger("cycles").flatMap(c=>{
    const crossed=crossings(c,t-delta,t,a);
    if(!crossed)return [];
    return [{...crossed,c}];
  });
  if(!due.length)return;
  const messages=due.map(({c,count,when})=>({label:c.name+" · "+stamp(when),
    text:(count>1?count+" occurrences franchies. ":"")+model(c.model).hint}));
  const sent=await transmit("Échéances Polaris · MJ",messages,audience("secret"));
  if(!sent)return;
  await record("cycles",all=>all.map(c=>{
    const hit=due.find(x=>x.c.id===c.id);
    return hit?{...c,last:Math.max(c.last,hit.n),state:c.model==="cerbere"?"done":c.state}:c;
  }));
}
export function upcomingCycles(a=api()){
  const now=a.dateToTimestamp(a.getCurrentDateTime());
  return readLedger("cycles").filter(c=>c.state==="active").map(c=>{
    const at=nextCycle(c,now,a);
    return {title:c.name,target:a.timestampToDate(at),at,delta:at-now,kind:c.model==="quart"?"Quart de service":"Cycle",subject:c.subject};
  }).sort((x,y)=>x.at-y.at);
}
export const cycleForm=()=>`<details class="pc-cycles"><summary>Modèles des ouvrages · rappels secrets du MJ</summary>
  <div class="pc-row"><select class="pattern pc-grow" aria-label="Modèle de rappel">${options(models.map(m=>[m.id,m.title+" · "+m.rate]))}</select>
  <select class="anchor" aria-label="Début du rappel"><option value="now">Depuis maintenant</option><option value="first">Première échéance à la date saisie</option></select>
  ${btn("begin","Activer le rappel")}</div>
  <small class="rule"></small><small>Reprend le sujet et l’intitulé ci-dessus. L’activation crée un suivi privé dans le registre du monde. Les alertes suivent l’heure de Calendaria sans modifier les fiches. Une reprise conserve le rythme et ignore les échéances passées.</small>
  <div class="cycleList"></div></details>`;
export function bindCycles({panel,run,read,valid,subject}){
  const $=s=>panel.querySelector(s),pattern=$(".pattern"),origin=$(".anchor");
  function info(){
    const m=model(pattern.value);
    if(["cerbere","marche"].includes(m.id))origin.value="now";
    origin.disabled=["cerbere","marche"].includes(m.id);
    $(".rule").textContent=m.hint+" · PDF "+m.source;
  }
  function draw(){
    const a=api(),now=a.dateToTimestamp(a.getCurrentDateTime());
    const rows=readLedger("cycles").filter(c=>c.state!=="done");
    $(".cycleList").innerHTML=rows.map((c,i)=>`<div class="pc-line">
     <span class="pc-grow"><strong>${esc(c.name)}</strong>${c.state==="paused"?"En pause":stamp(a.timestampToDate(nextCycle(c,now,a)))} · ${model(c.model).rate}</span>
     ${c.model==="cerbere"?"":btn("pause"+i,c.state==="paused"?"Reprendre":"Pause")}${btn("end"+i,"Terminer")}</div>`).join("")||"Aucun suivi en cours.";
    rows.forEach((c,i)=>{
      for(const op of ["pause","end"]){
        const b=$('[data-pc="'+op+i+'"]');if(!b)continue;
        b.onclick=()=>run(async()=>{
          if(op==="end"&&!await confirm("Terminer le rappel",c.name))return "Annulé.";
          const t=a.dateToTimestamp(check().getCurrentDateTime());
          await record("cycles",all=>all.map(x=>{
            if(x.id!==c.id||x.state==="done")return x;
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
    if(m.id==="marche"){
      Object.assign(c.anchor,{hour:10,minute:0,second:0});
      c.offset=a.dateToTimestamp(c.anchor)>t?0:1;
    }
    if(!valid(c.anchor,a)||at(c,0,a)<=t)throw Error("Choisissez une première échéance valide à venir.");
    const first=a.timestampToDate(at(c,0,a));
    if(!await confirm("Activer ce rappel MJ ?",c.name+" · "+stamp(first)+" · "+m.rate))return "Annulé.";
    if(a.dateToTimestamp(check().getCurrentDateTime())>=at(c,0,a))throw Error("Échéance passée. Recalculez le départ.");
    await record("cycles",all=>{
      if(all.some(x=>x.state!=="done"&&x.name===c.name&&x.subject===c.subject))throw Error("Suivi déjà actif ou en pause. Distinguez les sujets avec un intitulé.");
      return [...all,{...c,id:all.length+1}];
    });
    draw();return "Rappel MJ activé.";
  });
  info();draw();return draw;
}
