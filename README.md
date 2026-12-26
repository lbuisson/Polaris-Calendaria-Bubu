# Polaris-Calendaria-Bubu 1.0.1

**Version stable publiée le 26 décembre 2026** · Foundry VTT 14 · Calendaria 1.4.13 · Français

[💗 Soutenir mon travail sur GitHub Sponsors](https://github.com/sponsors/lbuisson?utm_source=chatgpt.com)

[Manifeste Foundry](https://github.com/lbuisson/Polaris-Calendaria-Bubu/releases/latest/download/module.json)

## Installation rapide

Dans Foundry VTT, ouvrez **Modules complémentaires → Installer un module** et collez cette adresse dans **URL du manifeste**.

```text
https://github.com/lbuisson/Polaris-Calendaria-Bubu/releases/latest/download/module.json
```

Installez [Calendaria](https://foundryvtt.com/packages/calendaria) et ses dépendances, dont 3DS Atlas. Activez les modules dans le monde.

**Déjà installé en 1.0.0 ?** Dans la configuration de Foundry, ouvrez **Modules complémentaires** et lancez la mise à jour de **Polaris Calendaria — Bubu**. Le module apparaîtra sous le nom **Polaris-Calendaria-Bubu**. Rouvrez votre monde sans réinstaller le module ni réimporter les notes.

## Chronologie de Polaris 3.1

Le MJ peut rechercher un lieu, un nom, une année ou un ouvrage, puis choisir les notes à importer. Les événements ponctuels et les fêtes annuelles s’importent séparément.

[Chronologie complète du MJ](chronologie-polaris.md) · [Sources et arbitrages](SOURCES.md)

| Vue | Entrées | Utilisation |
| --- | ---: | --- |
| Dates précises | 112 | Notes ponctuelles, de 250 à 570 |
| Autres repères historiques | 217 | Consultation, sans jour inventé |
| Fêtes annuelles | 58 | Notes récurrentes, au choix parmi six nations |
| Scénario et campagne | 4 | Consultation séparée, hors chronologie principale |
| **Total** | **391** | **170 notes importables** |

Les références et les résumés dévoilent des secrets de campagne, notamment les événements de *Domination*. La fenêtre est réservée au MJ. Les fichiers installés et le dépôt public restent lisibles par toute personne qui y accède.

## Première configuration dans Calendaria

1. En tant que MJ, ouvrez **Paramètres du jeu → Configurer les paramètres → Polaris-Calendaria-Bubu → Ouvrir la chronologie**.
2. Cliquez sur **Ajouter le calendrier**. Sélectionnez **Polaris — Alliance Azure** dans Calendaria puis rechargez le monde. Contrôlez la date affichée. Le module n’active aucun calendrier et ne règle pas l’horloge.
3. Pour importer les dates historiques, choisissez **Dates précises**. Laissez la recherche vide pour les 112 notes ou filtrez la liste avant de cliquer sur **Importer**. Exemple avec « 23 juin 567 » pour ne retenir que Fuego Liberdad et la trêve avec les Foreurs.
4. Passez à **Fêtes annuelles**, effacez votre recherche et choisissez une nation ou toutes. Chaque note se répète à partir de l’année active du monde. Cette année de départ est un réglage de campagne. Elle ne prétend pas dater la création des fêtes.

Les notes sont créées en mode secret, sans rappel. Elles sont ensuite modifiables dans Calendaria. Fermer la fenêtre suspend l’import après la note en cours. Relancez le même filtre pour compléter la sélection. **Tout consulter** permet de parcourir les données sans importer.

## Mise à jour

Sauvegardez le monde avant une migration. Dans Foundry, utilisez la mise à jour du module puis rechargez le monde.

- **Depuis la 1.0.0** — Seul le nom affiché change. L’identifiant du module `polaris-calendaria`, celui du calendrier `custom-polaris` et l’URL du manifeste restent inchangés. Conservez le dossier `polaris-calendaria`.
- **Depuis la 0.3.0** — Les données et l’identifiant du calendrier sont inchangés. Conservez vos notes et vos fêtes. Aucun nouvel import n’est nécessaire.
- **Depuis la 0.2.0** — Gardez le calendrier existant. Les six notes d’origine conservent leurs titres et leurs dates. Si elles sont intactes, un import historique complet ajoute 106 notes. Les notes déjà présentes ne sont pas réécrites.
- **Depuis la 0.1.1** — L’ancien ZIP contenait une définition JSON avec six événements dans les fêtes. Le nouveau calendrier utilise l’identifiant `custom-polaris` et crée les événements comme notes ponctuelles. Conservez une copie de votre calendrier. Si vous avez déjà importé les anciennes fêtes dans le calendrier cible, vérifiez-les avant l’import des six dates. Les anciennes fêtes ne sont ni supprimées ni converties automatiquement.

La détection des doublons compare le calendrier, le titre et la date. Pour les fêtes, elle vérifie le jour, le mois et la présence d’une récurrence. Renommer ou déplacer une note peut entraîner sa recréation. Lancez l’import depuis une seule session MJ à la fois.

## Contrôles

Le test `node tests/controle.mjs` charge le module et les fichiers JSON avec une simulation de Foundry et de Calendaria. Il vérifie les identifiants, le titre, les liens du manifeste, les dates, les filtres, la reprise, la migration et l’absence de doublons. L’intégration cible le [code de Calendaria 1.4.13](https://github.com/Sayshal/Calendaria/tree/release-1.4.13).

La recette en jeu reste à effectuer. Dans un monde de test, vérifiez la persistance après rechargement, les deux notes du 23 juin 567, leur absence le 23 juin 568 et la répétition des fêtes l’année suivante. Vérifiez la visibilité depuis un compte joueur.

## Crédits

### Univers de Polaris

**Polaris**, un jeu de rôle de Philippe TESSIER.<br>
© 2016 Black Book Editions - Tous droits réservés.

### Calendrier et module Foundry VTT

Création communautaire indépendante de Laurent Buisson (bubu). Chronologie, développement et documentation réalisés avec l’aide de l’IA. Projet sans affiliation officielle avec les éditeurs de Polaris et de Foundry VTT ni avec Tyler (Sayshal), auteur de [Calendaria](https://foundryvtt.com/packages/calendaria). Aucun PDF du jeu n’est distribué.

Ce calendrier vous plaît ? Vous pouvez soutenir le travail de Laurent sur Polaris.

[💗 Soutenir mon travail sur GitHub Sponsors](https://github.com/sponsors/lbuisson?utm_source=chatgpt.com)
