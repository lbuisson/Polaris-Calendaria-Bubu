import {MODULE,esc} from "./core.mjs";
import {versions} from "./historique.mjs";

const seenKey="journalVu";
const {DialogV2}=foundry.applications.api;

function paragraph(text) {
  // Seul le gras est interprété. Le Markdown du README ne devient jamais du HTML brut.
  const safe=esc(text.replace(/^- /,"")).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");
  return `<p>${safe}</p>`;
}

export class ReleaseNotes extends DialogV2 {
  constructor() {
    const installed=game.modules.get(MODULE);
    const content=document.createElement("div");
    const previous=game.settings.get(MODULE,seenKey);
    const entries=versions.map((entry,i)=>{
      const open=i===0||(!previous&&entry.version==="2.3.0")||
        (previous&&foundry.utils.isNewerVersion(entry.version,previous));
      return `<details${open?" open":""}>
        <summary><strong>Version ${esc(entry.version)}</strong> · ${esc(entry.date)}</summary>
        ${entry.paragraphs.map(paragraph).join("")}</details>`;
    });
    content.innerHTML=`<section class="pc-app pc-notes">
      <header>Polaris-Calendaria-Bubu <strong>${esc(installed.version)}</strong></header>
      <div class="pc-panel" tabindex="0" aria-label="Historique des versions">${entries.join("")}</div>
      <a href="${esc(installed.changelog)}" target="_blank" rel="noopener noreferrer">Notes de version sur GitHub ↗</a>
    </section>`;
    super({window:{title:"Polaris-Calendaria-Bubu · Journal des modifications",resizable:true},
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

export async function showNews(){
  const installed=game.modules?.get(MODULE);
  if(!game.user?.isGM||!installed?.active)return;
  try {
    const previous=game.settings.get(MODULE,seenKey);
    if(previous&&!foundry.utils.isNewerVersion(installed.version,previous))return;
    if(installed.version!==versions[0].version)throw Error("Rechargez la page pour actualiser les notes de version.");
    const app=new ReleaseNotes();
    await app.render({force:true});
    if(app.rendered)await game.settings.set(MODULE,seenKey,installed.version);
  }catch(error){
    console.warn(MODULE,"Journal des modifications",error);
    ui.notifications.warn("Polaris-Calendaria-Bubu · Vérifiez le journal dans les paramètres du module. Il sera proposé à nouveau au prochain lancement.");
  }
}
