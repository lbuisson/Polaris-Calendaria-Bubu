import {MODULE,esc} from "./core.mjs";
import {versions} from "./historique.mjs";

const seenKey="journalVu";
const appId="polaris-calendaria-journal";
const queue=Symbol.for("polaris.bubu.journaux.v1"),shared=Symbol.for("bubu.foundry.changelog.queue");
const eligible=()=>game.user?.isGM&&game.modules?.get(MODULE)?.active;
const newer=(a,b)=>foundry.utils.isNewerVersion(a,b);

export function checkHistory(version,history=versions){
  if(!history?.length||history[0].version!==version||
     history.some((entry,i)=>!entry.paragraphs?.length||!entry.paragraphs.every(t=>t.trim())||
       (i>0&&!newer(history[i-1].version,entry.version))))
    throw Error("Rechargez la page pour actualiser les notes de version.");
}
const {DialogV2}=foundry.applications.api;

function paragraph(text) {
  // Seul le gras est interprété. Le Markdown du README ne devient jamais du HTML brut.
  const safe=esc(text.replace(/^- /,"")).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");
  return `<p>${safe}</p>`;
}

export class ReleaseNotes extends DialogV2 {
  constructor() {
    if(!eligible())throw Error("Journal réservé au MJ.");
    const installed=game.modules.get(MODULE);
    checkHistory(installed.version);
    const link="https://github.com/lbuisson/Polaris-Calendaria-Bubu/releases/tag/v"+installed.version;
    const content=document.createElement("div");
    const previous=game.settings.get(MODULE,seenKey);
    const entries=versions.map((entry,i)=>{
      const open=i===0||(previous&&newer(entry.version,previous));
      return `<details${open?" open":""}>
        <summary><strong>Version ${esc(entry.version)}</strong> · ${esc(entry.date)}</summary>
        ${entry.paragraphs.map(paragraph).join("")}</details>`;
    });
    content.innerHTML=`<section class="pc-app pc-notes">
      <header>Polaris-Calendaria-Bubu <strong>${esc(installed.version)}</strong></header>
      <div class="pc-panel" tabindex="0" aria-label="Historique des versions">${entries.join("")}</div>
      ${installed.changelog===link?`<a href="${esc(installed.changelog)}" target="_blank" rel="noopener noreferrer">Notes de version sur GitHub ↗</a>`:"<small>Version de développement · journal local</small>"}
    </section>`;
    super({id:appId,window:{title:"Polaris-Calendaria-Bubu · Journal des modifications",resizable:true},
      position:{width:670},content,modal:false,buttons:[{action:"dismiss",label:"Fermer",default:true}]});
  }
}

export function registerNews(){
  game.settings.register(MODULE,seenKey,{scope:"user",config:false,type:String,default:""});
  game.settings.registerMenu(MODULE,"changelog",{
    name:"Nouveautés du calendrier",label:"Journal des modifications",type:ReleaseNotes,restricted:true,
    icon:"fas fa-book-open",hint:"Relisez les nouveautés de la version installée et des versions antérieures."
  });
}

function report(error){
  console.warn(MODULE,"Journal des modifications",error);
  ui.notifications.warn("Polaris-Calendaria-Bubu · Vérifiez le journal dans les paramètres du module. Il sera proposé à nouveau au prochain lancement.");
}

const closed=app=>new Promise(resolve=>app.addEventListener("close",()=>resolve(),{once:true}));
const seen=()=>game.settings.get(MODULE,seenKey);
async function display(){
  const version=game.modules.get(MODULE)?.version;
  const pending=()=>eligible()&&(!seen()||newer(version,seen()));
  if(!pending())return;
  const instances=foundry.applications.instances;
  // Station peut démarrer son journal de secours pendant la fermeture des
  // Dés. Son titre ne contient pas « Polaris ». Attendre la fermeture réelle,
  // y compris pendant une transition où Foundry indique rendered=false.
  for(const other of [...(instances?.values()??[])]){
    const journal=other.id==="polaris-station-journal" ||
      other.id==="polaris-premier-quart-journal" || /Polaris.*Journal des modifications/i.test(other.title);
    if(other.id!==appId && journal && (other.rendered || other.element?.isConnected))
      await closed(other);
  }
  if(!pending())return;
  checkHistory(version);
  const existing=instances?.get(appId);
  const app=existing??new ReleaseNotes();
  const end=closed(app);
  if(!existing)await app.render({force:true});
  if(!app.rendered)throw Error("Fenêtre non affichée.");
  try {
    if(pending())await game.settings.set(MODULE,seenKey,version);
  }catch(error){report(error);}
  await end;
}

// Les autres fonctions de la partie démarrent sans attendre la fermeture du journal.
export function showNews(){
  if(!eligible())return;
  // En présence de Station ou du Bol, les Dés réservent la file commune
  // jusqu’à la fin de leur propre file. Y réinjecter l’attente de la file
  // commune créerait une boucle, même si le journal des Dés a déjà été lu.
  const diceFirst=game.modules.get("Polaris-Dices-Bubu")?.active &&
    ["polaris-station","polaris-premier-quart"].some(id=>game.modules.get(id)?.active);
  const prior=[...new Set([globalThis[queue],globalThis[shared]])];
  const next=Promise.allSettled(prior).then(display).catch(report);
  globalThis[shared]=next;
  if(!diceFirst)globalThis[queue]=next;
}
