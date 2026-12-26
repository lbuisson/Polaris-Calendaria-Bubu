# Polaris-Calendaria-Bubu 2.0.0

**Foundry VTT 14 · Calendaria 1.4.13 ou plus récent · Français · 26 décembre 2026**

[💗 Soutenir mon travail sur GitHub Sponsors](https://github.com/sponsors/lbuisson?utm_source=chatgpt.com)

[Manifeste Foundry](https://github.com/lbuisson/Polaris-Calendaria-Bubu/releases/latest/download/module.json)

Préparez les dates de votre campagne Polaris 3.1, retrouvez les fêtes locales et choisissez quand les nouvelles parviennent aux joueurs. Les références aux ouvrages et les précisions sur les rumeurs restent visibles dans le panneau du MJ.

## Mise à jour depuis la 1.0.1

1. Sauvegardez le monde. Dans **Modules complémentaires**, mettez à jour **Polaris-Calendaria-Bubu**, puis rouvrez le monde. Le module garde son identifiant `polaris-calendaria`, son manifeste et le calendrier `custom-polaris`.
2. Gardez votre calendrier et vos notes. Pour ajouter les dates de fin, ouvrez **Configurer les paramètres → Polaris-Calendaria-Bubu → Ouvrir la chronologie** depuis le compte du MJ actif.
3. Choisissez **Périodes datées → Tout cocher → Compléter les périodes 1.0.x → Prévisualiser**. Contrôlez les titres puis confirmez. L’opération complète les anciennes notes secrètes reconnues, sans réécrire leur texte. Si aucun ajout n’est nécessaire, laissez la sélection telle quelle.

Les étapes 1.1.0 à 1.5.0 sont intégrées à la 2.0.0. Aucune installation intermédiaire n’est nécessaire. Depuis la 1.0.0, l’ancien titre « Polaris Calendaria — Bubu » peut encore apparaître avant la mise à jour.

## Première installation

Dans **Modules complémentaires → Installer un module**, collez cette adresse dans **URL du manifeste**.

```text
https://github.com/lbuisson/Polaris-Calendaria-Bubu/releases/latest/download/module.json
```

Installez et activez [Calendaria](https://foundryvtt.com/packages/calendaria) avec 3DS Atlas, puis activez Polaris-Calendaria-Bubu. Le système Polaris 3.1 et le module de station sont facultatifs.

Le MJ ouvre la chronologie dans les paramètres, clique sur **Ajouter le calendrier**, puis sélectionne **Polaris — Alliance Azure** dans Calendaria et recharge le monde. Vérifiez la date de campagne avant de créer les fêtes. L’installation ne change pas l’heure du monde.

## Les cinq onglets du MJ

| Onglet | Utilisation |
| --- | --- |
| Chronologie | Filtrez par texte, année, zone ou nation. Cochez les notes à importer et prévisualisez l’opération. |
| Dépêches | Comparez le fait et sa diffusion. Retouchez le message puis choisissez les destinataires. |
| Fêtes et navigation | Retrouvez les événements en cours, les usages nationaux et les conditions marines. Un tirage sélectionne une fiche documentée. Il ne crée aucun incident. |
| Échéances | Planifiez voyages, quarts, soins, missions et anniversaires. Liez les notes à une fiche ou à un pont de station et activez un rappel MJ si nécessaire. |
| Gazette | Préparez un numéro pour aujourd’hui, les sept derniers jours ou le mois en cours. Cochez les rubriques à transmettre. |

**Exemple de campagne** — L’attaque du 21 août 567 n’est connue que le 12 septembre. Dans **Dépêches**, le MJ peut consulter sa source, puis transmettre uniquement le récit rapporté par les équipages. La vérité et les références bibliographiques n’accompagnent pas cet envoi.

### Chronologie et imports

[Chronologie complète du MJ](chronologie-polaris.md) · [Sources et arbitrages](SOURCES.md)

| Contenu | Entrées | Traitement |
| --- | ---: | --- |
| Dates précises | 112 | 107 journées et 5 périodes inclusives |
| Autres repères historiques | 217 | Consultation sans jour inventé |
| Fêtes nationales | 58 | Récurrence annuelle dans six nations |
| Scénario et campagne | 4 | Consultation séparée |
| **Total** | **391** | **170 notes importables** |

Les 29 dépêches et 12 fiches maritimes complètent ces entrées. Les années filtrent l’histoire. Les fêtes commencent durant l’année active ou à la borne historique connue si elle est ultérieure. Le MJ vérifie leur pertinence selon le régime politique de sa campagne.

**Importer** ignore les notes déjà reconnues. **Actualiser** et **Retirer** ciblent uniquement les notes créées et identifiées par la nouvelle version. Le module protège les notes modifiées, les doublons ambigus et les journaux à plusieurs pages. Le retrait est définitif dans Calendaria. Les échéances personnelles restent séparées. Fermer la fenêtre suspend un import après la note en cours.

Les notes issues de la 1.0.x sans identifiant sont reconnues par titre et date. Une ancienne note renommée ou déplacée peut échapper à la détection. Vérifiez la prévisualisation. Un seul MJ doit conduire l’import.

### Informations des joueurs

Le canal initial est **Secret · MJ**. **Confidentiel** cible les comptes cochés. **Régional** utilise le pays d’origine du personnage affecté au compte, avec correspondance du libellé. Les MJ reçoivent aussi les envois ciblés. Sans destinataire valide, l’envoi est annulé. **Public** concerne toute la table. Relisez le message et les destinataires avant confirmation, notamment si vous partagez un événement historique.

Les fiches de contrôle et les notes secrètes sont destinées au MJ. Les fichiers installés et le dépôt public contiennent les résumés historiques et révèlent des éléments de *Domination*. Conservez les secrets propres à votre campagne dans des notes privées du monde.

### Horloge et rappels

Chaque utilisateur peut activer son horloge dans les paramètres. Les raccourcis **+1 h** et **+1 j** demandent confirmation au MJ et font avancer le temps de toute la table par Calendaria. La croix masque l’horloge. Les commandes et les échéances restent réservées au MJ.

Le MJ peut choisir le rythme d’une station, d’une grande cité, d’Équinoxe, de ses ambassades ou de la capitale du Corail. Renseignez les horaires de campagne pour les profils avec alternance. Le module ne modifie aucun éclairage de scène.

La **veille automatique** est facultative. Quand l’heure avance, les MJ reçoivent les nouvelles dont le jour de diffusion est explicite. Le contrôle des doublons utilise les messages conservés. Une rumeur datée seulement au mois reste au choix du MJ. Les joueurs ne reçoivent aucune diffusion automatique.

### Personnages, véhicules et stations

Le module lit les fiches du monde et reconnaît les scènes marquées par Polaris Station. Une date de naissance exacte saisie par le MJ permet de calculer l’âge sans modifier la fiche. Pour un trajet, sélectionnez **Voyage**, un véhicule, une destination éventuelle, une distance en milles nautiques et une vitesse en nœuds. **Estimer l’arrivée** suppose une allure constante. La VIT ne remplace jamais automatiquement la vitesse en nœuds.

Les autres durées proviennent du MJ. Le module ne change ni stocks, ni santé, ni expérience, ni règles de combat. Modifiez une échéance depuis sa note Calendaria.

### Versions anciennes

- **Depuis la 0.3.0** — Les données et l’identifiant du calendrier sont inchangés. Conservez vos notes et vos fêtes. Aucun nouvel import n’est nécessaire.
- **Depuis la 0.2.0** — Gardez le calendrier existant. Les six notes d’origine conservent leurs titres et leurs dates. Si elles sont intactes, un import historique complet ajoute 106 notes. Les notes déjà présentes ne sont pas réécrites.
- **Depuis la 0.1.1** — L’ancien ZIP contenait une définition JSON avec six événements dans les fêtes. Le nouveau calendrier utilise l’identifiant `custom-polaris` et crée les événements comme notes ponctuelles. Conservez une copie de votre calendrier. Si vous avez déjà importé les anciennes fêtes dans le calendrier cible, vérifiez-les avant l’import des six dates. Les anciennes fêtes ne sont ni supprimées ni converties automatiquement.

## Vérifications

Les scripts de tests se trouvent dans le dépôt. Lancez les tests avec Node.js depuis la racine. Le test d’interface utilise jsdom 26. Le contrôle du moteur nécessite le chemin d’une installation locale de confiance de Calendaria contenant sa carte de sources.

```sh
node tests/controle.mjs
node tests/imports.mjs
node tests/reseau.mjs
node tests/milieu.mjs
node tests/agenda.mjs
node tests/gazette.mjs
node tests/interface.mjs
CALENDARIA_DIR="/chemin/vers/Data/modules/calendaria" node tests/calendaria.mjs
```

Les tests isolés utilisent les fonctions de dates et de récurrence de Calendaria 1.4.14 et une simulation de l’interface Foundry. Pour la recette en jeu, vérifier sur une copie de monde la persistance après rechargement, les droits d’un compte joueur et la réception des messages ciblés. Contrôler Horn du 6 au 22 octobre 567, son absence le 23 et l’année suivante, puis la répétition d’une fête.

## Crédits

### Univers de Polaris

**Polaris**, un jeu de rôle de Philippe TESSIER.<br>
© 2016 Black Book Editions - Tous droits réservés.

### Calendrier et module Foundry VTT

Création communautaire indépendante de Laurent Buisson (bubu). Chronologie, développement et documentation réalisés avec l’aide de l’IA. Projet sans affiliation officielle avec les éditeurs de Polaris et de Foundry VTT ni avec Tyler (Sayshal), auteur de [Calendaria](https://foundryvtt.com/packages/calendaria). Aucun PDF du jeu n’est distribué.

Ce calendrier vous plaît ? Vous pouvez soutenir le travail de Laurent sur Polaris.

[💗 Soutenir mon travail sur GitHub Sponsors](https://github.com/sponsors/lbuisson?utm_source=chatgpt.com)
