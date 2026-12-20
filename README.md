# Polaris Calendaria — Bubu

[💗 Soutenir mon travail sur GitHub Sponsors](https://github.com/sponsors/lbuisson)

**Version 0.2.0** · Foundry VTT 14 · Calendaria 1.4.13 · Français

Retrouvez les événements de Polaris 3.1 sans inventer de dates. Le MJ peut rechercher **102 repères historiques** et placer **six notes ponctuelles** dans Calendaria. Deux événements distincts partagent le 23 juin 567.

[Manifeste Foundry](https://raw.githubusercontent.com/lbuisson/Polaris-Calendaria-Bubu/main/module.json) · [Archive installable](https://raw.githubusercontent.com/lbuisson/Polaris-Calendaria-Bubu/main/dist/polaris-calendaria-0.2.0.zip) · [Chronologie complète du MJ](chronologie-polaris.md)

## Installation dans Foundry

1. Dans la configuration de Foundry, ouvrez **Modules complémentaires → Installer un module**. Collez l’adresse ci-dessous dans le champ URL du manifeste puis lancez l’installation.

   ```text
   https://raw.githubusercontent.com/lbuisson/Polaris-Calendaria-Bubu/main/module.json
   ```

2. Installez [Calendaria](https://foundryvtt.com/packages/calendaria) et ses dépendances, dont 3DS Atlas. Activez les modules dans le monde.
3. En tant que MJ, ouvrez **Paramètres du jeu → Configurer les paramètres → Polaris Calendaria — Bubu → Ouvrir la chronologie**. La consultation seule ne modifie rien.
4. Cliquez sur **Ajouter le calendrier**. Dans Calendaria, sélectionnez **Polaris — Alliance Azure** comme calendrier actif puis rechargez le monde. Contrôlez la date affichée avant de jouer.
5. Rouvrez la chronologie et cliquez sur **Importer les six notes**. Le filtre de recherche modifie seulement la liste affichée. Les notes sont créées en mode secret, sans rappel ni répétition annuelle. Le MJ peut ensuite modifier leur visibilité.

Le module ne règle pas l’horloge et ne change pas le calendrier actif. Le choix d’un autre calendrier dans Calendaria peut changer la date affichée pour un même temps de monde. Sauvegardez votre monde avant une migration.

### Si vous utilisez déjà la 0.1.1

Cette version reconstruit le calendrier à partir des paramètres connus de la 0.1.1. Le ZIP d’origine n’a pas pu être décompressé pour une comparaison fichier par fichier. Conservez une copie de votre installation et de vos notes. Si le dossier installé porte le même identifiant, remplacez-le avant de relancer Foundry.

Le module utilise l’identifiant `custom-polaris`. Il conserve tout calendrier portant déjà cet identifiant. Un ancien calendrier portant un autre identifiant reste séparé. Il n’y a pas de migration automatique des notes ni de suppression des anciennes fêtes. Seuls les doublons de même titre et de même date sur le calendrier cible sont ignorés. Une note renommée peut donc être recréée.

## Les dates intégrées

| Date | Événement | Livre de base 1 |
| --- | --- | --- |
| 12 février 296 | Le Corail neutralise les flottes pirates | p. 37–38 |
| 6 avril 357 | Assassinat d’Olmon | p. 21 |
| 30 juin 362 | Hatteras renverse le cours de la guerre | p. 21 |
| 26 mars 469 | La Nuit Hérétique | p. 46 |
| 23 juin 567 | Attaque de Fuego Liberdad | p. 17–18, 51 |
| 23 juin 567 | Trêve avec les Foreurs | p. 93 |

### Sources et conventions

Les deux Livres de base français de Polaris 3.1 ont été consultés. Les événements retenus proviennent du premier volume, principalement des chapitres 1.1 et 1.2. Le second volume n’a pas fourni de date complète supplémentaire. La chronologie contient des révélations destinées au MJ. Les suppléments et romans ne sont pas inclus.

L’an 0 marque le début du règne de l’Alliance Azure. Les douze mois civils, la semaine de sept jours, les journées de 24 heures et les années bissextiles grégoriennes reprennent les conventions du projet. Le lundi comme premier jour de l’an 0 est un choix technique. Aucune fête annuelle ni phase lunaire n’est ajoutée. Les dates relatives sont distinguées des dates certaines. Pour Amazonia et Rodhia, le récit situe leur naissance en 569, mais la carte de 568 porte déjà leurs noms.

## Vérification et maintenance

Les données sont dans [chronologie.json](chronologie.json) et [calendars/polaris.json](calendars/polaris.json). Le bouton d’ajout utilise le gestionnaire de calendriers personnalisés de Calendaria pour conserver la définition dans le monde. Les notes passent par son API. L’intégration a été examinée sur le [code de Calendaria 1.4.13](https://github.com/Sayshal/Calendaria/tree/release-1.4.13).

Exécutez `node tests/controle.mjs` avec Node.js 20 ou plus récent pour les contrôles sur API simulée. La validation en jeu reste à effectuer. Dans un monde de test, vérifiez après rechargement la persistance du calendrier, les deux notes du 23 juin 567, leur absence le 23 juin 568 et l’absence de doublons après un second import. Contrôlez aussi la visibilité depuis un compte joueur.

## Crédits

Calendrier et adaptation pour Foundry VTT par **Laurent BUISSON « bubu »**. Projet communautaire non officiel pour le jeu de rôle **Polaris**, créé par Philippe Tessier. Les droits sur l’univers et les ouvrages appartiennent à leurs titulaires respectifs. Calendaria est développé par Tyler (Sayshal). Aucun PDF du jeu n’est distribué.

[💗 Soutenir mon travail sur GitHub Sponsors](https://github.com/sponsors/lbuisson)
