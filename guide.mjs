import {MODULE,CALENDAR,api,esc,fmt,btn} from "./core.mjs";

const {DialogV2}=foundry.applications.api;
const project="https://github.com/lbuisson/Polaris-Calendaria-Bubu";
export const manifestURL=project+"/releases/latest/download/module.json";
const calendarName="Polaris — Alliance Azure";
const dependencies=[
  ["3ds-atlas","3DS:ATLAS"],
  ["calendaria","Calendaria"],
  [MODULE,"Polaris-Calendaria-Bubu"]
];

function status(){
  const modules=dependencies.map(([id,label])=>{
    const mod=game.modules?.get(id);
    return {id,label,version:mod?.version,enabled:!!mod?.active};
  });
  const calendar=api();
  const version=modules[1].version;
  const outdated=version&&globalThis.foundry.utils?.isNewerVersion?.("1.4.13",version);
  let advice,ready=false;
  if(modules.some(m=>!m.enabled))advice="Vérifiez les trois modules dans Gestion des modules. Sauvegardez puis rechargez ce monde.";
  else if(outdated)advice="Mettez Calendaria à jour depuis l’accueil de Foundry. La version minimale est 1.4.13.";
  else if(!calendar?.getCalendar||!calendar?.getActiveCalendar)advice="Calendaria ne répond pas encore. Rechargez la partie et vérifiez les dépendances.";
  else if(calendar.getActiveCalendar()?.metadata?.id===CALENDAR){
    ready=true;
    const d=calendar.getCurrentDateTime?.();
    advice=calendarName+" actif"+(d?.day&&d.month?" · "+fmt(d):"")+". Vérifiez la date de campagne avant l’import.";
  }else if(calendar.getCalendar(CALENDAR))advice="Calendrier déjà créé. Sélectionnez Polaris — Alliance Azure dans Calendaria, puis rechargez.";
  else advice="Calendrier absent. Dans la chronologie, cliquez une fois sur « Ajouter le calendrier ».";
  const me=game.modules?.get(MODULE);
  const mismatch=me?.manifest!==manifestURL;
  return `<ul class="pc-deps">${modules.map(m=>`<li>${esc(m.label)} ${esc(m.version)} · ${m.enabled?"actif":m.version?"inactif":"non détecté"}</li>`).join("")}</ul>
    <p class="pc-advice" data-ready="${ready}">${esc(advice)}</p>
    ${mismatch?"<p>Le manifeste local est absent ou différent. Comparez son adresse à celle du guide.</p>":""}`;
}

const setup=`<ol>
  <li><b>Installer sur le serveur.</b> Depuis l’accueil de Foundry VTT 14, ouvrez <b>Modules → Installer un module</b>. Collez l’adresse ci-dessous dans <b>URL du Manifeste</b>, puis cliquez sur <b>Installer</b>. Acceptez les dépendances. Si vous consultez ce guide en jeu, le module est déjà installé.</li>
  <li><b>Activer dans chaque monde.</b> Connectez-vous comme MJ. Dans la barre latérale, ouvrez la roue dentée → <b>Gestion des modules</b>. Cochez 3DS:ATLAS, Calendaria 1.4.13 ou plus récent et Polaris-Calendaria-Bubu. Sauvegardez et acceptez le rechargement.</li>
  <li><b>Créer une seule fois.</b> Roue dentée → <b>Paramètres de la partie → Polaris-Calendaria-Bubu → Ouvrir le tableau de bord</b>. Dans <b>Chronologie</b>, cliquez sur <b>Ajouter le calendrier</b> si le calendrier est absent. Cette action ne sélectionne pas le calendrier.</li>
  <li><b>Activer le calendrier.</b> Dans <b>Paramètres de la partie → Calendaria → Paramètres Calendaria → Accueil → Calendrier Actif</b>, choisissez <b>Polaris — Alliance Azure</b>. Cliquez sur <b>Recharger Maintenant</b>. Vérifiez la date et l’année du monde avant de poursuivre.</li>
  <li><b>Consulter la date.</b> Utilisez le HUD, MiniCal ou Time Keeper de Calendaria. Depuis <b>Séance</b>, le bouton <b>Voir ce jour dans Calendaria</b>, si disponible, ouvre la date jouée sans avancer le temps. Vous pouvez attribuer un raccourci clavier à <b>Polaris · Ouvrir le tableau de bord</b>.</li>
  <li><b>Consulter une autre date.</b> Dans Chronologie → Consulter une date, comparez les faits et les diffusions par zone. La Chronique du jour ouvre les notes du sujet choisi. Revenir au jour joué conserve les filtres.</li>
  <li><b>Importer les événements, si souhaité.</b> Ouvrez Chronologie → Catalogue et imports. La vue Tout consulter est en lecture seule. Sélectionnez <b>Dates précises</b>, filtrez ou laissez la recherche vide, puis cochez les lignes ou <b>Tout cocher</b>. Choisissez <b>Importer les nouvelles notes → Prévisualiser → Confirmer</b>. Comparez les lignes à créer avec les notes déjà présentes, protégées ou en conflit. Attendez le bilan avant de fermer.</li>
  <li><b>Ajouter les fêtes séparément.</b> Effacez les filtres, choisissez <b>Fêtes annuelles</b>, puis une nation ou toutes. Recommencez la sélection et la prévisualisation. Les notes sont masquées dans l’interface des joueurs. Leurs clients peuvent en recevoir les données. Les fêtes commencent durant l’année active ou plus tard si une borne historique l’impose. Une fête Calendaria de même nom au même jour est écartée. Pour un autre rapprochement, annulez et décochez la ligne si nécessaire.</li>
</ol>`;

const update=`<ol>
  <li><b>Préparer.</b> Notez la version affichée ci-dessus. Terminez la session après avoir prévenu les joueurs. Revenez à l’accueil de Foundry avec les droits d’administration. Dans <b>Mondes</b>, faites un clic droit sur le monde → <b>Créer une sauvegarde</b>. Attendez la fin.</li>
  <li><b>Mettre à jour le module.</b> Dans <b>Modules</b>, recherchez <b>Polaris-Calendaria-Bubu</b> et cliquez sur les flèches circulaires de sa fiche. Attendez la fin du téléchargement et vérifiez le numéro de version. Si l’icône manque, recherchez un cadenas et déverrouillez le module par clic droit si nécessaire.</li>
  <li><b>Relancer.</b> Rouvrez le monde en MJ. Le journal s’affiche une fois par version pour chaque MJ. Si un autre journal Polaris est ouvert, fermez-le pour lire le suivant. Pour le relire, utilisez <b>Journal des modifications</b> dans les paramètres du module. Vérifiez les trois modules dans <b>Gestion des modules</b>. Revenez dans <b>Paramètres de la partie → Polaris-Calendaria-Bubu</b> et contrôlez le calendrier actif, la date et vos notes.</li>
  <li><b>Passage à la 3.9.0.</b> Conservez votre calendrier, vos notes et votre registre. Aucun réimport. Ouvrez <b>Avancer…</b> pour vérifier un saut de temps. Dans <b>Chronologie</b>, choisissez une catégorie et cochez une ligne pour préparer un import. Dans <b>Échéances</b>, ouvrez <b>Nouvelle échéance</b> pour créer un rappel.</li>
  <li><b>Alertes MJ.</b> Après une avance, dépliez <b>Séance → Alertes MJ</b> pour lire les alertes et les bilans précédents. Les anciens messages de chat sont conservés. Évitez les secrets dans les notes et les chuchotements.</li>
  <li><b>Depuis la 3.7.0.</b> Une correction de l’heure conserve les préavis déjà franchis. Si un suivi change, relisez le bilan. Après une avance externe, consultez le bilan dans Séance. Le MJ principal peut traiter les alertes ou ignorer une correction. Si un envoi est incertain, contrôlez le chat avant de clore. Aucun réimport.</li>
  <li><b>Depuis la 3.6.0.</b> Aucune réimportation. Vérifiez les sujets de vos notes dans Calendaria. Si un rappel change pendant une avance, relisez le nouvel aperçu.</li>
  <li><b>Depuis la 3.5.0.</b> Aucune réimportation. Vérifiez les rapprochements dans <b>Chronologie → Catalogue et imports → Prévisualiser</b>. Pour un ancien suivi avec groupe, ouvrez <b>Échéances → Modèles des ouvrages</b>, choisissez l’équipage et cliquez sur <b>Relier au groupe choisi</b>. Le libellé initial reste conservé.</li>
  <li><b>Depuis la 3.4.1.</b> Utilisez Séance → Voir ce jour dans Calendaria et les horloges natives. Le raccourci du tableau est facultatif. Les échéances lisent les récurrences de Calendaria. Vérifiez les heures des anciennes traversées. Les observations restent lisibles sans nouvelle saisie.</li>
  <li><b>Registre et voyages des anciennes versions.</b> Après sauvegarde, déconnectez les joueurs. Si un ancien registre est détecté, le MJ principal doit ouvrir le tableau et choisir <b>Reprendre le registre</b> pour vérifier et déplacer ses listes dans le compendium réservé aux MJ. Rechargez les sessions. Si des voyages y sont enregistrés, ouvrez <b>Échéances → Carnet de bord</b> pour les consulter ou terminer une traversée. Pour une nouvelle arrivée, choisissez <b>Voyage</b> et indiquez sa date ou la durée restante. Le calcul des itinéraires relève de Polaris-Voyages-Bubu, facultatif.</li>
  <li><b>Depuis la 2.0.0.</b> Aucune réimportation de note, y compris depuis la 2.3.1 et la RC.1 (2.99.5). Gardez le calendrier, les notes et les échéances. Vous n’avez rien à réimporter. Le tableau de bord peut être détaché et rattaché depuis le bandeau. La Gazette est dans Dépêches et la navigation dans Atlas. Dans Dépêches, sélectionnez le groupe permanent pour modifier son escale sans perdre ses anciens envois. Dans Échéances, les modèles des ouvrages permettent d’activer des rappels privés au choix du MJ.</li>
  <li><b>Depuis la 1.0.x.</b> Pour compléter les dates de fin, ouvrez la chronologie et choisissez <b>Périodes datées → Tout cocher → Compléter les périodes 1.0.x → Prévisualiser</b>. Vérifiez les titres puis confirmez. Jusqu’à cinq notes existantes sont concernées. Si aucune note n’est éligible, contrôlez les dates avant tout nouvel import.</li>
</ol><p><b>Confidentialité.</b> Les joueurs peuvent recevoir les données des notes de Calendaria même si elles sont masquées. Utilisez des titres neutres. Pour un élément réservé au MJ, consultez sa fiche sans l’importer.</p><p><b>Important.</b> « Actualiser les notes gérées » agit sur les notes du monde. La mise à jour du logiciel se fait à l’accueil de Foundry. Conservez le dossier <code>polaris-calendaria</code> et l’adresse du manifeste.</p>`;

export class Guide extends DialogV2 {
  static page="setup";
  constructor(){
    const content=document.createElement("div");
    content.innerHTML=`<section class="pc-app pc-guide">
      <nav class="pc-row">${btn("setup","Première installation")}${btn("update","Mise à jour")}</nav>
      <div class="pc-panel">
        <div class="pc-state" aria-live="polite"></div>
        <div class="pc-steps"></div>
        <label>URL du manifeste Foundry<input readonly class="pc-url" value="${manifestURL}"></label>
        <small>Copiez l’adresse complète, y compris module.json. Le ZIP et l’adresse de la page GitHub ne conviennent pas à ce champ.</small>
        <p><a href="${project}#readme" target="_blank" rel="noopener noreferrer">Guide complet et versions anciennes</a>${game.modules.get(MODULE)?.changelog?` · <a href="${esc(game.modules.get(MODULE).changelog)}" target="_blank" rel="noopener noreferrer">Journal de cette version</a>`:" · Préversion locale, consultez le Journal des modifications"}</p>
      </div>
      <div class="pc-row">${btn("timeline","Ouvrir le tableau de bord","pc-main")}${btn("calendar","Paramètres Calendaria")}${btn("refresh","Vérifier à nouveau")}</div>
    </section>`;
    super({window:{title:"Polaris-Calendaria-Bubu · Guide du MJ",resizable:true},position:{width:740},content,
      buttons:[{action:"close",label:"Fermer",default:true}]});
  }
  async _onRender(context,options){
    await super._onRender(context,options);
    if(!game.user.isGM)return;
    const root=this.element.querySelector(".pc-guide");
    const button=id=>root.querySelector(`[data-pc="${id}"]`);
    const refresh=()=>{
      root.querySelector(".pc-state").innerHTML=status();
      button("calendar").disabled=!game.modules?.get("calendaria")?.active||!game.settings.menus?.has("calendaria.settingsPanel");
    };
    const show=page=>{
      for(const key of ["setup","update"])button(key).setAttribute("aria-pressed",String(key===page));
      root.querySelector(".pc-steps").innerHTML=page==="setup"?setup:update;
      root.querySelector(".pc-panel").scrollTop=0;
      refresh();
    };
    root.querySelector(".pc-url").onclick=e=>e.currentTarget.select();
    for(const key of ["setup","update"])button(key).onclick=()=>show(key);
    button("refresh").onclick=refresh;
    for(const [id,key] of [["timeline",MODULE+".timeline"],["calendar","calendaria.settingsPanel"]]){
      button(id).onclick=async()=>{
        const App=game.settings.menus?.get(key)?.type;
        if(!App)return ui.notifications.warn("Ouvrez ce panneau depuis Paramètres de la partie.");
        try{await new App().render(true);}
        catch(error){ui.notifications.error(error.message);}
      };
    }
    show(this.constructor.page);
  }
}
class UpdateGuide extends Guide {
  static page="update";
}
export function registerGuides(){
  game.settings.registerMenu(MODULE,"installation",{
    name:"Installer et activer le calendrier",label:"Première installation",icon:"fas fa-book-open",
    hint:"Ouvrez la chronologie pour ajouter le calendrier, puis choisissez Polaris — Alliance Azure dans Calendaria → Accueil → Calendrier Actif. Rechargez avant d’importer les notes.",
    type:Guide,restricted:true
  });
  game.settings.registerMenu(MODULE,"updateGuide",{
    name:"Mettre à jour depuis l’accueil de Foundry",label:"Mise à jour",icon:"fas fa-rotate",
    hint:"Sauvegardez le monde, puis utilisez les flèches circulaires de la fiche du module dans Modules. Depuis la 2.0.0, gardez vos notes sans réimporter. Ce guide n’installe rien.",
    type:UpdateGuide,restricted:true
  });
}
