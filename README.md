# Polaris-Calendaria-Bubu 3.9.0

<!-- Github-Stats-Bubu · Conserver ce bloc lors des mises à jour. Avant toute suppression de publication, suivre https://github.com/lbuisson/Github-Stats-Bubu/blob/main/MAINTENANCE.md -->
[![Téléchargements ZIP cumulés](https://raw.githubusercontent.com/lbuisson/Github-Stats-Bubu/main/badges/calendaria-total.svg)](https://github.com/lbuisson/Github-Stats-Bubu#classement-des-modules) [![Téléchargements ZIP de la version actuelle](https://raw.githubusercontent.com/lbuisson/Github-Stats-Bubu/main/badges/calendaria-version.svg)](https://github.com/lbuisson/Github-Stats-Bubu#classement-des-modules) [![Nouveaux téléchargements ZIP sur 30 jours](https://raw.githubusercontent.com/lbuisson/Github-Stats-Bubu/main/badges/calendaria-30j.svg)](https://github.com/lbuisson/Github-Stats-Bubu#classement-des-modules)

[Statistiques et historique des téléchargements](https://github.com/lbuisson/Github-Stats-Bubu#readme) · Relevé quotidien des ZIP, mises à jour comprises.
<!-- /Github-Stats-Bubu -->

**Foundry VTT 14 · Calendaria 1.4.13 minimum · moteur contrôlé en 1.5.2 · Français · 1er janvier 2027**

[💗 Soutenir mon travail sur GitHub Sponsors](https://github.com/sponsors/lbuisson?utm_source=chatgpt.com)

[Manifeste Foundry](https://github.com/lbuisson/Polaris-Calendaria-Bubu/releases/latest/download/module.json) · [ZIP officiel 3.9.0](https://github.com/lbuisson/Polaris-Calendaria-Bubu/releases/download/v3.9.0/polaris-calendaria-3.9.0.zip) · [Notes de version](https://github.com/lbuisson/Polaris-Calendaria-Bubu/releases/tag/v3.9.0)

[Présentation rapide](#présentation-rapide) · [Installation et mise à jour](#installation-et-mise-à-jour) · [Manuel utilisateur](#manuel-utilisateur) · [Journal des modifications](#journal-des-modifications) · [Crédits](#crédits)

**3.9.0** · [Découvrir le tableau](#les-cinq-onglets-du-mj) · [Reprendre un envoi interrompu](#vérifier-une-transmission-interrompue) · [Lire un message privé](#informations-des-joueurs)

## Présentation rapide

**Que se passe-t-il aujourd’hui dans la zone de votre équipage ?** Le tableau du MJ rapproche la date de Calendaria des événements de Polaris, des fêtes locales et des nouvelles déjà connues à cette escale. Les 393 entrées se consultent sans créer de notes dans le monde. Pour tester la confidentialité avec un joueur, [envoyez une dépêche de démonstration](#envoyer-une-première-dépêche-privée).

La **3.9.0** recentre **Séance** sur les faits du jour et les prochains rappels. Consultez la chronologie sans rien importer. Pour avancer l’heure de jeu, ouvrez **Avancer…** et vérifiez le bilan avant de confirmer.

| Vous êtes… | Par où commencer ? |
| --- | --- |
| Administrateur | [Installer le module](#première-installation) ou [mettre à jour une version existante](#mise-à-jour). |
| MJ | [Activer le calendrier](#activation-dans-le-monde), puis [ouvrir le tableau de bord](#manuel-du-tableau-de-bord). |
| Joueur | Rejoindre le monde et [consulter les nouvelles partagées](#informations-des-joueurs). |

[![Séance du 6 octobre 567 à 15 h en Ligue Rouge. Le briefing est prévu à 17 h.](docs/390-seance.jpg)](docs/390-seance.jpg)

*À gauche, les événements du jour en Ligue Rouge. À droite, un rappel créé pour la partie. Le briefing commence dans deux heures.*

Les captures de la 3.9.0 suivent une partie fictive sous Foundry VTT 14.371 et Calendaria 1.5.2. Cliquez sur les images pour les agrandir.

## Installation et mise à jour

[Installer](#première-installation) · [Activer](#activation-dans-le-monde) · [Choisir le calendrier](#création-et-sélection-du-calendrier) · [Mettre à jour](#mise-à-jour) · [Conserver les notes](#que-faire-de-mes-notes-existantes-) · [Dépannage](#dépannage)

Le MJ retrouve les deux guides dans **Roue dentée → Paramètres de la partie → Polaris-Calendaria-Bubu → Première installation** ou **Mise à jour**.

### Première installation

#### Installation sur le serveur

Cette opération se fait une fois sur le serveur avec les droits d’administration. Les joueurs rejoignent ensuite le monde sans installer le module chez eux.

1. Depuis l’accueil de Foundry VTT 14, ouvrez **Modules → Installer un module**.
2. En bas de la fenêtre, collez l’adresse complète ci-dessous dans **URL du Manifeste**. Elle doit se terminer par `module.json`.
3. Cliquez sur **Installer** à côté de ce champ. Si Foundry propose des dépendances, choisissez leur installation automatique et attendez la confirmation.
4. De retour dans **Modules**, vérifiez la présence de **3DS:ATLAS**, **Calendaria** (1.4.13 minimum) et **Polaris-Calendaria-Bubu**. Si une dépendance manque, utilisez le tableau ci-dessous, dans l’ordre indiqué.

```text
https://github.com/lbuisson/Polaris-Calendaria-Bubu/releases/latest/download/module.json
```

| Ordre | Nom dans Foundry | Si l’installation automatique échoue |
| --- | --- | --- |
| 1 | 3DS:ATLAS | [Copier l’adresse du manifeste de 3DS:ATLAS](https://github.com/Sayshal/3DS-ATLAS/releases/latest/download/module.json) |
| 2 | Calendaria | [Copier l’adresse du manifeste de Calendaria](https://github.com/Sayshal/Calendaria/releases/latest/download/module.json) |
| 3 | Polaris-Calendaria-Bubu | [Copier l’adresse du manifeste de Polaris](https://github.com/lbuisson/Polaris-Calendaria-Bubu/releases/latest/download/module.json) |

Pour copier un lien du tableau, faites un clic droit dessus puis choisissez **Copier l’adresse du lien**. Utilisez ensuite le même champ **URL du Manifeste**. Le ZIP et l’adresse du dépôt ne conviennent pas à ce champ. Le système Polaris 3.1 et le module de station sont facultatifs.

#### Activation dans le monde

Répétez cette étape pour chaque monde concerné.

1. Dans **Mondes**, lancez le monde et connectez-vous comme MJ.
2. Ouvrez la roue dentée de la barre latérale, puis **Gestion des modules**.
3. Cochez **3DS:ATLAS**, **Calendaria** et **Polaris-Calendaria-Bubu**. Acceptez les dépendances proposées.
4. Cliquez sur **Sauvegarder les paramètres de Modules** et acceptez le rechargement.
5. Revenez dans **Roue dentée → Paramètres de la partie → Polaris-Calendaria-Bubu → Première installation**. Le guide doit indiquer que les trois modules sont actifs.

#### Création et sélection du calendrier

1. Dans le guide, cliquez sur **Ouvrir le tableau de bord → Chronologie**. Si le calendrier est absent, cliquez une fois sur **Ajouter le calendrier** et attendez le message de confirmation. Si le calendrier existe déjà, passez directement à l’étape suivante.
2. Fermez la chronologie et ouvrez **Paramètres Calendaria** depuis le guide. Vous pouvez aussi suivre **Roue dentée → Paramètres de la partie → Calendaria → Paramètres Calendaria**.
3. Dans **Accueil → Calendrier Actif**, sélectionnez **Polaris — Alliance Azure**. Calendaria enregistre ce choix automatiquement. Cliquez sur **Recharger Maintenant** lorsque la fenêtre apparaît.
4. Rouvrez **Première installation**. La mention **Polaris — Alliance Azure actif** doit apparaître avec la date du monde. Vérifiez l’année avant d’importer les fêtes. Si nécessaire, réglez la date dans Calendaria avec le MJ responsable de la campagne.

Ajouter le calendrier enregistre sa définition. Le choisir dans Calendaria l’active pour le monde. Ces deux opérations ne créent aucune note.

#### Premier import facultatif

Vous pouvez consulter les 393 entrées sans rien importer. Pour afficher des notes dans Calendaria, utilisez le compte du MJ principal de Calendaria et traitez les dates et les fêtes séparément, selon vos besoins.

1. Dans **Ouvrir le tableau de bord → Chronologie**, choisissez **Dates précises**. Videz la recherche et les champs d’année et sélectionnez **Toutes les zones** pour voir les 112 entrées datées. Vous pouvez aussi filtrer la liste.
2. Cochez les lignes voulues ou **Tout cocher**. Choisissez **Importer les nouvelles notes → Prévisualiser**, relisez la sélection puis cliquez sur **Confirmer**. Attendez le bilan avant de fermer.
3. Pour les fêtes, choisissez **Fêtes annuelles**, puis une nation ou **Toutes les nations**. Effacez la recherche, cochez les fêtes et répétez la prévisualisation et la confirmation. Il y a 58 fêtes en tout.
4. Pour contrôler un import, ouvrez Calendaria avec le compte MJ. Si vous avez choisi les deux événements du **23 juin 567**, vérifiez que l’attaque de Fuego Liberdad et la trêve avec les Foreurs apparaissent séparément. Pour une fête, vérifiez l’année de départ puis la suivante.

Les notes sont masquées dans l’interface des joueurs. Leurs clients peuvent en recevoir les données. Lisez la [limite de confidentialité](#informations-des-joueurs) avant tout import. La vue **Tout consulter** permet uniquement la lecture. Un nouveau filtre peut effacer la sélection. Après avoir coché ou décoché une ligne, le mode revient à **Importer les nouvelles notes**. Choisissez donc l’opération en dernier.

### Mise à jour

**Depuis la 3.8.2, conservez vos notes et votre calendrier.** Une mise à jour du logiciel ne nécessite aucun nouvel import.

#### Actualiser le logiciel dans Foundry

1. Notez la version actuelle et prévenez les joueurs avant de fermer le monde. Depuis la roue dentée, revenez à **Accueil de Foundry VTT** avec les droits d’administration.
2. Dans **Mondes**, faites un clic droit sur le monde concerné → **Créer une sauvegarde**. Confirmez et attendez la fin de la sauvegarde. Répétez pour les autres mondes concernés.
3. Ouvrez **Modules**, recherchez **Polaris-Calendaria-Bubu** et cliquez sur les **flèches circulaires** de sa fiche. L’infobulle indique **Effectuer la mise à jour si elle est disponible**. Cette commande cible uniquement le module sélectionné.
4. Attendez le résultat **Mis à jour** ou **À jour**. Vérifiez le numéro de version sur la fiche. Pour cette version, la fiche doit indiquer **3.9.0**. Le manifeste stable reste identique.
5. Relancez le monde en MJ. Vérifiez les trois modules dans **Gestion des modules**. Dans **Paramètres de la partie → Polaris-Calendaria-Bubu → Mise à jour**, vérifiez la version, le calendrier actif et la date. Contrôlez une note ou une échéance déjà connue dans Calendaria.

[![Guide de mise à jour. Les trois modules et le calendrier Polaris sont actifs.](docs/390-guide.jpg)](docs/390-guide.jpg)

*Le guide reconnaît 3DS:ATLAS 1.8.3, Calendaria 1.5.2 et Polaris-Calendaria-Bubu 3.9.0. Cliquez sur « Vérifier à nouveau » pour relire l’état du monde.*

#### Après le passage en 3.9.0

Gardez le calendrier, le registre, les suivis et les notes. Aucun réimport et aucune dépendance supplémentaire. Depuis une version antérieure à 3.7.0, terminez les bilans en attente avant mise à jour.

Ouvrez **Séance → Avancer… → +1 j**. Repérez votre prochain rendez-vous dans les 24 heures puis cliquez sur **Annuler**. L’heure de départ doit rester affichée. Dans **Chronologie**, la consultation démarre sans cases à cocher. Sélectionnez une catégorie importable si vous voulez créer des notes.

#### Après le passage en 3.8.2

Conservez le registre privé du monde avec votre sauvegarde. Les nouvelles dépêches privées utilisent une référence dans le chat. Le texte reste dans le registre. Exporter le chat seul ne permet donc pas de relire ces dépêches. Vérifiez les [droits de lecture des joueurs](#informations-des-joueurs) avant la séance.

#### Affichage du journal en jeu

Après la mise à jour, entrez dans le monde comme MJ. Le journal s’ouvre une fois par version pour chaque MJ, même si le calendrier Polaris reste à sélectionner. Il inclut les versions sautées depuis la dernière consultation. Si les Dés, le Septième Bol ou Station ont aussi été mis à jour, fermez chaque journal pour passer au suivant. Les journaux déjà lus restent fermés. Les joueurs ne reçoivent aucune fenêtre.

Pour le relire, ouvrez **Roue dentée → Paramètres de la partie → Polaris-Calendaria-Bubu → Journal des modifications**. Le texte embarqué est généré à partir du README de la version publiée et reste disponible hors ligne.

[![Le journal de la 3.9.0 au premier lancement du monde après la mise à jour depuis la 3.8.2.](docs/390-journal.jpg)](docs/390-journal.jpg)

#### Que faire de mes notes existantes ?

**Depuis la 3.5.0** — Gardez le calendrier, le registre et les notes. Les nouvelles références apparaissent dès la consultation du catalogue. Vous pouvez [relier les anciens suivis](#permis-et-concessions) un à un. Les anciens noms sont conservés sans rattachement automatique.

**Depuis la 3.4.1** — Conservez le calendrier et les notes. Si votre registre a déjà été repris, vous pouvez jouer immédiatement. Sinon, suivez la procédure ci-dessous. Les anciens noms de groupe restent intacts. Renseignez l’escale lors de la prochaine modification. Les anciens réglages de l’horloge ne sont plus utilisés.

**Depuis la 3.4.0 ou une version antérieure** — Sauvegardez le monde, déconnectez les joueurs et ouvrez le tableau comme MJ principal de Calendaria. Si le bandeau **Ancien registre** apparaît, cliquez sur **Reprendre le registre**. Vérifiez les nombres, puis confirmez. Les listes sont copiées et relues dans le compendium du monde **Registre Polaris** réservé aux MJ, puis retirées de l’ancien journal. Le journal et ses autres données restent en place. Rechargez les sessions. En cas d’écart, conservez les deux supports et vérifiez les données avant toute autre intervention. Ne partagez pas ce compendium avec les joueurs. Les anciens clients et les sauvegardes peuvent conserver des données déjà reçues. Sans reprise, le registre reste consultable et ses écritures sont suspendues.

**Actualiser les notes gérées** concerne les notes du monde. Pour mettre le logiciel à jour, utilisez les flèches circulaires à l’accueil de Foundry. Gardez le dossier `polaris-calendaria` et votre calendrier existant.

<details>
<summary>Reprendre un carnet de la 3.3.0 ou migrer depuis une ancienne version</summary>

**Depuis la 3.3.0** — Conservez le carnet et suivez la reprise ci-dessus. Retrouvez vos traversées dans [Échéances → Carnet de bord](#voyages-et-carnet-de-bord). Ce bouton apparaît uniquement si un voyage est déjà enregistré. Les échéances et les notes restent en place sans réimportation.

**Depuis les versions 3.0.0 à 3.2.0, les versions 2.x ou la RC.1 (2.99.5 dans Foundry)** — Utilisez les mêmes flèches de mise à jour, sans désinstaller le module. Gardez le calendrier, les notes et les échéances. Il n’y a rien à réimporter. L’identifiant du module reste `polaris-calendaria` et celui du calendrier reste `custom-polaris`.

**Depuis la 1.0.0 ou la 1.0.1** — Passez directement à la version stable. Si vous aviez déjà importé les événements, vous pouvez compléter les dates de fin de cinq périodes.

1. Ouvrez **Chronologie → Périodes datées**, videz les filtres et cliquez sur **Tout cocher**.
2. Choisissez **Compléter les périodes 1.0.x → Prévisualiser**. Contrôlez les titres puis confirmez. Les notes anciennes reconnues conservent leur texte. Les notes annotées et les journaux enrichis ou à plusieurs pages sont écartés. Examinez les conflits signalés avant toute nouvelle tentative.
3. Vérifiez par exemple la fermeture de la route de Horn du **6 au 22 octobre 567** inclus. Si aucune note n’est éligible, vérifiez les dates et les titres existants avant de relancer un import.

#### Versions anciennes

- **Depuis la 0.3.0** — Les données et l’identifiant du calendrier sont inchangés. Conservez vos notes et vos fêtes. Aucun nouvel import n’est nécessaire.
- **Depuis la 0.2.0** — Gardez le calendrier existant. Les six notes d’origine conservent leurs titres et leurs dates. Si elles sont intactes, un import historique complet ajoute 106 notes. Les notes déjà présentes ne sont pas réécrites.
- **Depuis la 0.1.1** — L’ancien ZIP contenait une définition JSON avec six événements dans les fêtes. Le nouveau calendrier utilise l’identifiant `custom-polaris` et crée les événements comme notes ponctuelles. Conservez une copie de votre calendrier. Si vous avez déjà importé les anciennes fêtes dans le calendrier cible, vérifiez-les avant l’import des six dates. Les anciennes fêtes ne sont ni supprimées ni converties automatiquement.

</details>

## Manuel utilisateur

### Envoyer une première dépêche privée

1. **MJ** — Ouvrez **Dépêches**. Pour une nouvelle connue seulement au mois, confirmez sa circulation si elle est déjà connue à la date jouée. Saisissez un texte de démonstration. Passez de **Secret · MJ** à **Confidentiel**, cochez un compte joueur et cliquez sur **Prévisualiser et transmettre**. Relisez le texte et les destinataires avant de cliquer sur **Transmettre**.
2. **Joueur destinataire** — Ouvrez le chat. Si seule la référence apparaît, attendez que le MJ soit connecté et cliquez sur **Réessayer**. Le MJ peut vérifier la permission de requête aux utilisateurs.
3. **MJ principal** — Si la transmission reste en attente, [vérifiez le message](#vérifier-une-transmission-interrompue) avant de le renvoyer. La présence d’une référence ne prouve pas que le joueur a lu le texte.

Les MJ reçoivent aussi les messages ciblés. Pour le détail des canaux et les limites concernant les anciens messages, consultez [Informations des joueurs](#informations-des-joueurs).

[![Dépêche du mois encore réservée aux MJ. La circulation de cette nouvelle reste à confirmer.](docs/390-depeches.jpg)](docs/390-depeches.jpg)

*La case de circulation concerne la date du récit. Elle ne donne aucun droit de lecture aux joueurs. Vérifiez le canal et les destinataires séparément.*

### Manuel du tableau de bord

Les exemples du 6 octobre 567 illustrent une même séance. Vous pouvez les suivre à la date de votre campagne. Les exemples de reprise et les bilans issus de versions antérieures sont signalés sous les images.

[Ouvrir le tableau](#ouvrir-le-tableau-de-bord) · [Les cinq onglets](#les-cinq-onglets-du-mj) · [Deuxième écran](#utiliser-un-deuxième-écran)

[Atlas et escale](#préparer-une-escale-à-horn) · [Mission](#programmer-un-rappel-de-mission) · [Avance du temps](#vérifier-une-avance-du-temps) · [Voyage et carnet](#voyages-et-carnet-de-bord) · [Permis](#permis-et-concessions) · [Frise](#frise-et-dossiers-de-renseignement) · [Gazette](#groupes-et-gazette-locale)

[Imports](#chronologie-et-imports) · [Rappels des ouvrages](#rappels-tirés-des-ouvrages) · [Réglages](#horloge-et-rappels) · [Confidentialité](#informations-des-joueurs) · [Dépannage](#dépannage)

### Ouvrir le tableau de bord

1. Connectez-vous comme **MJ**. Ouvrez **Roue dentée → Paramètres de la partie → Polaris-Calendaria-Bubu → Ouvrir le tableau de bord**. Pour un accès direct, attribuez une touche à **Polaris · Ouvrir le tableau de bord** dans les raccourcis clavier de Foundry. Aucune touche n’est réservée par défaut.
2. Vérifiez la date et l’heure en haut à gauche. Si le tableau s’ouvre sur **Chronologie** et que le calendrier est inactif, [sélectionnez Polaris — Alliance Azure](#création-et-sélection-du-calendrier). La consultation ne nécessite aucun import.
3. En haut à droite, ouvrez **Zone ou escale**. Choisissez la région de l’équipage ou une [escale enregistrée](#groupes-et-gazette-locale). Les informations locales changent. Ce filtre ne change ni l’heure du monde ni la liste des rappels du MJ.

**Gardez le tableau sur l’écran du MJ.** Il contient des secrets de campagne. Pour montrer une information aux joueurs, utilisez la prévisualisation et vérifiez les destinataires avant l’envoi.

Pour une première séance, choisissez **Ligue Rouge** et [cherchez Horn](#préparer-une-escale-à-horn). Pour revenir au jour joué, ouvrez **Séance → Voir ce jour dans Calendaria** si la commande est disponible. L’ouverture du calendrier ne déplace pas l’horloge.

### Les cinq onglets du MJ

Le clavier permet de passer d’un onglet à l’autre avec les flèches gauche et droite lorsque la barre des onglets a le focus. Dans la frise, ouvrez **Filtrer par sujet ou ouvrage** pour affiner la recherche. Les filtres appliqués restent visibles dans le titre.

Dans **Échéances**, ouvrez **Nouvelle échéance** si le formulaire est replié. Dans **Atlas**, choisissez une fiche avant de préparer la diffusion. Après un changement de fiche ou de période de gazette, vérifiez de nouveau le canal et les destinataires. Le canal revient sur **Secret · MJ**.

| Onglet | Que faire pendant la partie ? |
| --- | --- |
| **Séance** | Consultez les faits du jour et les rappels. Dépliez **Dépêches du mois** ou **Repères du mois** au besoin. **Repères du mois** indique les trois prochains faits ou fêtes du mois dans la zone, puis les faits dont le jour est inconnu. |
| **Chronologie** | [Consultez une date](#consulter-polaris-à-une-date) ou recherchez un sujet. La [frise](#frise-et-dossiers-de-renseignement) regroupe les renseignements privés. Dans le catalogue, recherchez un lieu ou un événement. Cliquez sur son titre pour lire la source. La vue **Tout consulter** est en lecture seule. Choisissez une catégorie importable pour afficher les cases et cochez une ligne pour [préparer un import](#premier-import-facultatif). |
| **Dépêches** | Adaptez une nouvelle dans **Texte à transmettre** ou réunissez plusieurs nouvelles dans une [gazette](#groupes-et-gazette-locale). |
| **Échéances** | [Inscrivez une arrivée](#voyages-et-carnet-de-bord) ou terminez une traversée existante. [Programmez une mission](#programmer-un-rappel-de-mission), un voyage, un quart, un soin ou un anniversaire. Pour un suivi régulier, utilisez les [modèles des ouvrages](#rappels-tirés-des-ouvrages). |
| **Atlas** | Choisissez **En cours dans la partie**, **Fêtes et usages** ou **Navigation**. Sélectionnez vous-même la fiche à prévisualiser. |

Changer d’onglet conserve les filtres de la chronologie. Changer de zone réinitialise les sélections d’import, les autorisations de circulation et les destinataires. Vérifiez-les à nouveau avant de confirmer une action.

### Préparer une escale à Horn

Gardez la date de votre campagne pour suivre ces étapes.

1. Sélectionnez **Ligue Rouge**, puis **Consulter la chronologie**. Choisissez **Périodes datées** et saisissez **Horn** dans la recherche.
2. Cliquez sur **Fermeture de la route de Horn**. La fiche couvre la période du **6 au 22 octobre 567 inclus**. Hors de ces dates, utilisez la chronologie pour la retrouver.
3. Ouvrez **Atlas → Navigation** et sélectionnez la fiche **Horn**. Pour comparer les conditions, indiquez la profondeur en mètres, par exemple **500**. Saisissez **0** pour la surface.

[![Atlas en Ligue Rouge à 500 m. La fiche de Horn est sélectionnée pour lecture par le MJ.](docs/390-atlas.jpg)](docs/390-atlas.jpg)

*À 500 m, l’Atlas affiche les conditions de navigation de la région et les pages à consulter dans les ouvrages.*

### Programmer un rappel de mission

1. Dans **Séance**, cliquez sur **Gérer les échéances**. Dépliez **Nouvelle échéance**. Choisissez **Mission**, laissez **Sans lien** ou sélectionnez le sujet concerné, puis saisissez l’intitulé *Briefing de l’équipage*.
2. Sous **Depuis maintenant**, saisissez **2**, choisissez **heures** et cliquez sur **Calculer**. À 15 h, le champ **Échéance** indique 17 h. Le calcul seul ne crée aucune note.
3. Pour enregistrer ce rendez-vous, cochez **Rappel MJ** si vous souhaitez une alerte, cliquez sur **Ajouter à Calendaria** puis sur **Confirmer**. La case active la notification Calendaria destinée aux MJ. Même décochée, la note reste dans la liste et dans l’aperçu Polaris. Cliquez sur **Note** pour l’ouvrir dans Calendaria et la modifier.
4. Revenez dans **Séance**. Vérifiez l’heure et le temps restant dans **Prochains rappels · MJ**. Si trois rendez-vous plus proches y figurent déjà, ouvrez **Échéances** pour voir la liste complète.

<details>
<summary>Voir le briefing dans la liste des échéances enregistrées</summary>

[![Échéances du 6 octobre. La mission est enregistrée pour 17 h et le formulaire est replié.](docs/390-agenda.jpg)](docs/390-agenda.jpg)

*Le bouton « Note » ouvre le rendez-vous dans Calendaria. Pour en créer un autre, dépliez « Nouvelle échéance ».*

</details>

**Retrouver une note après modification.** Choisissez un personnage, un navire ou un pont dans **Sujet**, puis cochez **Échéances du sujet**. Si la note a plusieurs liens, chacun permet de la retrouver. Pour les retirer, modifiez la note dans Calendaria. Son intitulé reste à votre main, même s’il contient un ancien nom. **Sans lien** filtre les notes sans sujet.

Si l’association à Polaris échoue après création, vérifiez la note ouverte dans Calendaria. Une nouvelle tentative avec le même titre et la même date ouvre la note existante pour contrôle.

### Suivre un rendez-vous récurrent

Dans **Échéances**, ouvrez **Note** et modifiez la récurrence dans Calendaria. Après enregistrement, contrôlez la prochaine date dans **Séance**, puis utilisez **Avancer… → +1 j** pour prévisualiser les rappels. Cliquez sur **Annuler** pour laisser le temps inchangé.

Exemple de campagne — Le 11 octobre à 15 h, une relève annuelle du 12 septembre modifiée pour revenir le 12 de chaque mois à 10 h doit apparaître le 12 octobre. Les règles, exclusions et limites définies dans Calendaria restent la référence. Une note sans heure est traitée au début du jour. Une série terminée reste consultable dans **Échéances**. Si la recherche sur un peu plus de huit ans est infructueuse ou indisponible, ouvrez la note pour vérifier sa règle.

### Vérifier une avance du temps

Dans **Séance**, **Aujourd’hui et demain dans Calendaria** ouvre la Chronique sans déplacer l’horloge. Vérifiez les rendez-vous saisis directement dans Calendaria. L’aperçu classe les notes Calendaria accessibles, les échéances Polaris, les préavis et les changements de période par heure. Les suivis répétés sont regroupés à leur dernière occurrence. Les faits historiques intacts du catalogue restent filtrés par zone. Une note sans heure est placée à minuit. Si le bilan indique **Lecture incomplète**, ouvrez la Chronique avant de décider. Le système peut appliquer des soins et des effets temporisés dès l’avance.

Si une échéance pertinente change pendant la confirmation, un nouvel aperçu remplace le précédent. Relisez-le ou annulez. Si l’heure ou le MJ principal a changé, recommencez depuis le tableau.

Dans la barre du haut, ouvrez **Avancer…**, puis cliquez sur **+1 h** ou **+1 j**. Lisez la date d’arrivée, les changements de période de la zone et les échéances reconnues par Polaris pour l’ensemble du monde.

Ici, **+1 j** propose de passer du **6 octobre à 15 h** au **7 octobre à 15 h**. Le briefing a lieu à 17 h. Deux périodes se terminent ensuite à minuit. Si vous voulez jouer le briefing, arrêtez-vous à 17 h.

[![Avant confirmation, le MJ voit le briefing et les fins de période de Mornington et de la bataille de Ferguson.](docs/390-avance.jpg)](docs/390-avance.jpg)

*Pour jouer la mission, cliquez sur **Annuler**, puis avancez deux fois de **+1 h** en confirmant chaque étape. Si l’horloge tourne en continu, mettez-la en pause avant de relire l’aperçu.*

**Annuler** laisse l’horloge à son heure de départ et conserve la note de mission. **Confirmer** avance l’heure pour toute la table via Calendaria.

### Voyages et carnet de bord

#### Inscrire une nouvelle arrivée

1. Ouvrez **Échéances**. Si un carnet existe déjà, choisissez **Notes et rappels**. Dépliez **Nouvelle échéance**.
2. Choisissez **Voyage** et saisissez un intitulé, par exemple *Arrivée à Horn*. Laissez **Sans lien** ou choisissez le véhicule dans **Sujet**. Le choix du pont de destination apparaît seulement si le monde contient des scènes de station reconnues.
3. Choisissez la méthode de saisie selon les informations dont vous disposez.

   - **Arrivée connue ou départ futur** — Renseignez directement le jour, le mois, l’année et l’heure d’arrivée dans **Échéance**.
   - **Durée restante** — Utilisez **Depuis maintenant**. À 15 h, saisissez **150**, choisissez **min** et cliquez sur **Calculer**. Le formulaire affiche **17 h 30**. L’horloge reste à 15 h et aucune note n’est encore créée.

[![Arrivée à Horn calculée pour 17 h 30 après 150 minutes. L’horloge indique toujours 15 h.](docs/390-voyage.jpg)](docs/390-voyage.jpg)

*Les 150 minutes calculées remplissent le formulaire. Le briefing reste la seule note enregistrée.*

Pour enregistrer l’arrivée, vérifiez l’horaire, cochez **Rappel MJ** si vous souhaitez une alerte, puis cliquez sur **Ajouter à Calendaria → Confirmer**. La nouvelle ligne apparaît dans la liste. Cliquez sur **Note** pour modifier la note dans Calendaria.

**Où calculer un trajet ?** Depuis la 3.4.0, le module ne propose plus le bouton *Itinéraires*. Si vous utilisez **Polaris-Voyages-Bubu**, reportez manuellement la date d’arrivée ou la durée restante. Le transfert automatique et la création de nouveaux carnets ne sont pas disponibles. Une échéance de voyage peut être créée sans module de navigation.

<details>
<summary>Mon monde contient déjà des traversées de la 3.3.0</summary>

#### Reprendre une traversée de la 3.3.0

**Échéances → Carnet de bord** apparaît uniquement si le registre du monde contient déjà des traversées. Conservez ce registre lors de la mise à jour. Vous y retrouverez les escales, les horaires, les alertes et les observations.

[![Carnet de bord · Équinoxe vers Orca via Horn. Arrivée prévue le 19 octobre 567 à 13 h 30 et alerte de fermeture.](docs/350-carnet.jpg)](docs/350-carnet.jpg)

**Exemple en 3.5.0** · *Le carnet distingue l’arrivée à Orca à 13 h 30 de la fin de l’arrêt à quai à 17 h 30. Vérifiez la fermeture de Horn avant de retenir cette prévision.*

1. Dépliez la traversée. Les observations déjà enregistrées sont consultables. La saisie de nouveaux commentaires a été retirée. Les commandes de départ, d’interruption, de reprise et d’arrivée dépendent de l’état du voyage. Après **Arrivée réelle**, la traversée reste en lecture seule.
2. Tant que la traversée est ouverte et que son arrivée prévue n’est pas passée, cliquez sur **Préparer l’échéance d’arrivée**. La première confirmation remplace le brouillon du formulaire. Elle ne crée aucune note.
3. Vérifiez le véhicule et l’horaire dans **Notes et rappels**. Sélectionnez à nouveau le pont si nécessaire et cochez **Rappel MJ** si vous le souhaitez. Ces deux choix sont réinitialisés lors de la reprise.
4. Cliquez sur **Ajouter à Calendaria** puis sur **Confirmer** pour enregistrer l’échéance.

> **Confidentialité** — Dans les versions antérieures, un joueur peut recevoir les données du registre même si son interface masque le journal. Reprenez le registre hors présence des joueurs. Depuis la 3.5.0, le module enregistre les listes sans diffuser les documents aux autres clients. Les autres MJ relisent les données avec leurs propres droits. Gardez les informations sensibles hors des textes diffusés et des documents du monde.

</details>

### Permis et concessions

1. Dans **Échéances**, choisissez un sujet si nécessaire. Dépliez **Modèles des ouvrages**. Gardez **Sans groupe** ou sélectionnez un groupe créé dans **Dépêches**. Le suivi affiche le nom et l’escale actuels. La ligne **À la création** conserve le nom d’origine. Seuls les MJ voient les alertes dans le chat.
2. Pour un **permis de séjour ordinaire**, partez de l’arrivée au port. Gardez les 15 jours habituels ou saisissez la durée délivrée. Le permis spécial annuel reste un modèle distinct. Aucun suivi ne s’impose pour un permis permanent.
3. Pour une **demande de concession**, partez de la date de dépôt. Les deux bornes à 6 et 24 semaines sont indicatives. Le MJ décide de l’issue du dossier. Les enchères mensuelles se suivent séparément.
4. Choisissez **Depuis maintenant** ou renseignez la date dans la partie supérieure, puis choisissez **Arrivée à la date saisie** pour le permis ou **Dépôt à la date saisie** pour la concession. Pour recevoir une alerte un jour avant l’expiration, saisissez **24** dans **Préavis (heures)**. Zéro désactive le préavis. Cliquez sur **Activer le rappel** et vérifiez la confirmation.
5. Pour une prolongation accordée en jeu, indiquez le nombre de jours et cliquez sur **Prolonger**. **Reporter** décale les occurrences suivantes d’un suivi récurrent. Les périodes fixes restent protégées. **Terminer** clôt le suivi sans modifier de fiche.

[![Modèles des ouvrages · Permis ordinaire de 15 jours avec un préavis de 24 heures, avant activation.](docs/350-permis.jpg)](docs/350-permis.jpg)

**Exemple en 3.5.0** · *Pour le permis, « Depuis maintenant » part de 18 h. L’heure de 20 h 30 du formulaire supérieur ne sert que si vous choisissez « Arrivée à la date saisie ».*

**Relier un ancien suivi.** Dans **Groupe ou escale**, choisissez l’équipage actuel. Sur la ligne qui porte la mention **ancien suivi sans lien**, cliquez sur **Relier au groupe choisi**. Vérifiez les deux noms et l’escale avant de confirmer. Une simple ressemblance entre les noms ne crée aucun lien. Si l’équipage est trop ancien pour apparaître dans la liste, sélectionnez-le dans **Dépêches → Groupes et escales**, vérifiez ses membres et enregistrez-le.

[![Permis de l’Orca à Horn avec le nom de l’équipage lors de la création du suivi.](docs/360-suivi.jpg)](docs/360-suivi.jpg)

**Exemple en 3.6.0** · *L’équipage du Léviathan est devenu celui de l’Orca. La ligne conserve le nom d’origine, l’échéance du 17 juin à 8 h 30 et le préavis de 24 heures.*

### Consulter Polaris à une date

1. Dans le tableau du MJ, ouvrez **Chronologie → Consulter une date**. Le grand calendrier de Calendaria propose aussi le raccourci **Polaris** aux MJ lorsque la barre d’actions est disponible. Le sélecteur démarre au jour joué. Annuler laisse la partie intacte.
2. Comparez **Jour joué** et **Jour consulté**. Saisissez le jour, le mois et l’année ou utilisez **Choisir une date**. **Revenir au jour joué** remet la consultation sur la date du monde, en conservant les filtres.
3. Choisissez **Faits**, **Diffusions** ou **Faits et diffusions**. Le filtre régional d’une dépêche indique où elle a circulé. Une ligne portant **jour inconnu** donne du contexte pour le mois entier. Elle ne prouve aucune diffusion le jour affiché.
4. Cliquez sur une diffusion pour lire sa source et, si le lien existe, **Voir le fait**. Le groupe choisi dans le bandeau limite les envois affichés. **Envoi non vérifié** indique l’absence de trace valide pour cette sélection. Aucune trace ne prouve que les joueurs ont lu le message.
5. Pour consulter les notes de ce jour, choisissez un sujet dans la liste puis **Chronique du jour**. Seuls les documents disponibles dans le monde sont proposés. Si un sujet disparaît, choisissez-en un autre. Le filtre des sujets s’applique à la Chronique de Calendaria, indépendamment de la recherche dans les ouvrages.

**Exemple de lecture** · Recherchez Valastor. Passez de juin à octobre, puis à novembre 567. Les trois résultats proviennent d’un seul fait et de deux circuits de diffusion documentés.

![Valastor en 567, du fait du 30 juin aux diffusions mensuelles d’octobre et novembre](docs/380-valastor.svg)

*Illustration de lecture du dossier Valastor, Univers, pages PDF 17 et 88. Les deux mois de diffusion restent sans jour précis.*

La consultation ne crée aucune note, ne diffuse aucun texte et ne fait avancer aucun suivi. Les boutons **+1 h** et **+1 j** restent des commandes de jeu distinctes qui agissent sur la date réelle après confirmation. Si Polaris est inactif, les filtres documentaires restent disponibles dans Chronologie. Réactivez Polaris pour retrouver le sélecteur et la Chronique.

### Frise et dossiers de renseignement

1. Ouvrez **Chronologie → Frise et dossiers**. Choisissez **Vue générale**, **Année**, **Mois** ou **Jour**. Les mois montrent les périodes qui les traversent, les repères mensuels explicites et les fêtes applicables. Les dates imprécises restent consultables en vue générale.
2. Dépliez **Filtrer par sujet ou ouvrage**. Combinez une zone, un ouvrage et un sujet. Saisissez un nom dans la recherche pour retrouver une personnalité, une organisation ou un lieu. Les filtres thématiques facilitent la lecture des titres et résumés, sans établir d’appartenance politique.
3. Recherchez **Valastor** en vue générale, toutes zones. L’événement du 30 juin 567 est suivi de deux périodes de diffusion, en octobre dans l’Hégémonie et en novembre dans la Ligue. **Azuria** montre deux versions d’un même incident. **Arbitrages** explique les divergences retenues.
4. Cliquez sur un repère lié pour lire une autre fiche, même hors du filtre. Les envois privés déjà consignés indiquent le texte et les destinataires. Ils ne prouvent pas la lecture du message. La frise ne diffuse rien. Revenez à **Catalogue et imports** pour retrouver la sélection de notes.

[![La recherche Valastor donne un fait et deux diffusions en 567, toutes zones confondues.](docs/390-frise.jpg)](docs/390-frise.jpg)

*Le remplacement de Vira Our a lieu en juin. La nouvelle circule en octobre dans l’Hégémonie et en novembre dans la Ligue Rouge.*

### Utiliser un deuxième écran

1. Cliquez sur **Détacher** à droite de **Avancer…**. Si aucune fenêtre ne s’ouvre, autorisez les fenêtres contextuelles pour votre instance Foundry et réessayez.
2. Déplacez la fenêtre par sa barre de titre sur le second moniteur. Gardez la carte sur le premier écran. Les deux fenêtres suivent la même heure de jeu.
3. Cliquez sur **Rattacher** pour revenir dans Foundry. La croix ferme le tableau et abandonne les brouillons non enregistrés.

### Chronologie et imports

[Chronologie complète du MJ](chronologie-polaris.md) · [Sources et arbitrages](SOURCES.md)

| Contenu | Entrées | Traitement |
| --- | ---: | --- |
| Dates précises | 112 | 107 journées et 5 périodes inclusives |
| Autres repères historiques | 219 | Consultation sans jour inventé |
| Fêtes nationales | 58 | Récurrence annuelle dans six nations |
| Scénario et campagne | 4 | Consultation séparée |
| **Total** | **393** | **170 notes importables** |

Les 45 dépêches et 12 fiches maritimes complètent ces entrées. Les années filtrent l’histoire. Les fêtes commencent durant l’année active ou à la borne historique connue si elle est ultérieure. Le MJ vérifie leur pertinence selon le régime politique de sa campagne.

**Consulter sans importer.** Dans **Chronologie → Catalogue et imports**, gardez **Tout consulter**, recherchez **Horn** et cliquez sur le titre. Lisez la période et sa référence dans le panneau de droite.

[![Lecture seule de la fermeture de la route de Horn, du 6 au 22 octobre inclus.](docs/390-lecture.jpg)](docs/390-lecture.jpg)

**Essai sur une seule période.** Dans **Chronologie → Catalogue et imports**, choisissez **Périodes datées** et recherchez **Horn**. Vérifiez qu’une seule ligne correspond, puis cliquez sur **Tout cocher**. Choisissez **Importer les nouvelles notes → Prévisualiser**. Arrêtez-vous à l’aperçu pour un essai sans écriture.

[![Périodes datées avec une seule ligne cochée. Les commandes d’import apparaissent en bas.](docs/390-source.jpg)](docs/390-source.jpg)

*La fermeture couvre encore le 22 octobre. Elle prend fin au passage au 23 octobre (Ligue Rouge, PDF p. 28).*

[![Prévisualisation d’une seule création pour Horn, du 6 au 22 octobre 567.](docs/390-import.jpg)](docs/390-import.jpg)

*Cliquez sur « Annuler » pour quitter sans créer la note. Si Horn est déjà présent dans votre monde, le bilan peut être différent.*

#### Lire le bilan avant de confirmer

La fiche ouvre la référence et signale les dates déduites ou discutées. Pour les fêtes, la première année retenue peut correspondre à l’événement commémoré. Elle ne prouve pas toujours la date de création de la fête.

| Indication | Décision du MJ |
| --- | --- |
| À créer, à compléter, à actualiser ou à retirer | Relisez le nombre, les titres et les dates. Seules ces lignes seront traitées. |
| Existante ou gérée | Un import identique laisse cette note en place. |
| Protégée ou conflit | Vérifiez les annotations, les doublons et les pages du journal. Aucune fusion automatique. |
| Fête native | Calendaria possède déjà une fête de même nom et de même jour. Le module ignore la création. |
| À comparer | Un autre nom tombe le même jour ou le même nom apparaît à une autre date. Comparez les deux avant de confirmer. Annulez puis décochez la ligne pour l’exclure. |

Le rapprochement compare le nom et la date de départ des fêtes natives. Vérifiez à la main les règles mobiles ou complexes. Une fête native ne sera ni modifiée ni retirée. Si aucune ligne n’est éligible, le bilan apparaît dans la fiche de droite.

[![Aperçu de quatre créations et d’une note gérée pour Horn.](docs/360-comparaison.jpg)](docs/360-comparaison.jpg)

**Exemple en 3.6.0** · *Dans cet autre exemple, Horn est déjà importé. Quatre notes seront créées. Les deux événements du 23 juin 567 sont distincts. La note de Horn reste intacte.*

<details>
<summary>Que montre un second import identique ?</summary>

[![Aucune note éligible après un second aperçu des cinq périodes.](docs/360-bilan.jpg)](docs/360-bilan.jpg)

**Exemple en 3.6.0** · Les cinq notes sont reconnues. Le bilan indique « Aucune note éligible ». Vous pouvez fermer la fenêtre.

</details>

**Importer** ignore les notes déjà reconnues. **Actualiser** et **Retirer** ciblent uniquement les notes identifiées comme gérées par Polaris. Le module protège les notes modifiées, les doublons ambigus et les journaux à plusieurs pages. Le retrait est définitif dans Calendaria. Les échéances personnelles restent séparées. Fermer la fenêtre suspend un import après la note en cours.

Les notes issues de la 1.0.x sans identifiant sont reconnues par titre et date. Une ancienne note renommée ou déplacée peut échapper à la détection. Vérifiez la prévisualisation. Un seul MJ doit conduire l’import.

### Contexte et secrets

**En cours dans la partie** présente les faits du jour, les périodes en cours et les repères du mois sans leur attribuer de jour. Les rumeurs de milieu et de fin de mois restent bloquées le premier jour. Le MJ confirme leur circulation selon sa campagne. Les quatre fêtes d’Amazonia nécessitent une sélection explicite et une seconde confirmation avant partage aux joueurs. Les notes importées restent secrètes.

### Groupes et gazette locale

**Pour une seule nouvelle**, ouvrez **Dépêches** et sélectionnez une dépêche. Comparez sa date de circulation avec celle de votre partie. L’attaque du 21 août 567, par exemple, n’est connue que le 12 septembre. Adaptez **Texte à transmettre**, choisissez les [destinataires](#informations-des-joueurs), puis cliquez sur **Prévisualiser et transmettre**. La fiche de contrôle et ses références restent privées.

**Composer une gazette**

1. Dans **Dépêches → Gazette**, choisissez **Aujourd’hui**, **7 derniers jours** ou **Mois en cours**. Pour les nouvelles datées seulement au mois, choisissez **Mois en cours** et cochez la confirmation de circulation si l’information est déjà connue dans votre campagne.
2. Cochez uniquement les nouvelles à inclure. Pour un essai, gardez **Secret · MJ**. Pour joindre un équipage enregistré, sélectionnez **Groupe de l’escale**.
3. Cliquez sur **Prévisualiser la gazette**. Dans **Aperçu privé du MJ**, relisez le texte et la ligne **Destinataires**. Cliquez sur **Annuler** pour corriger la sélection ou sur **Transmettre** pour envoyer le numéro dans le chat.

<details>
<summary>Voir la sélection des nouvelles d’octobre 567 en Ligue Rouge</summary>

[![Gazette du mois en Ligue Rouge. La circulation est confirmée, les nouvelles restent à cocher.](docs/390-gazette.jpg)](docs/390-gazette.jpg)

*Après un changement de période, vérifiez le canal. Il revient à « Secret · MJ ». Pour un essai sans envoi, cliquez sur « Annuler » dans l’aperçu.*

</details>

#### Vérifier une transmission interrompue

![Le MJ vérifie le chat, confirme la diffusion, abandonne la tentative ou attend de pouvoir trancher](docs/transmission-382.svg)

*Schéma de décision en 3.8.2. Si vous avez un doute, laissez la tentative en attente.*

Une fois l’aperçu confirmé, le MJ principal inscrit la tentative dans le registre privé avant l’envoi au chat. Si cette première écriture échoue, aucun message ne part. Si la transmission ou sa confirmation est interrompue, la sélection revient sur **Secret · MJ**.

1. Ouvrez **Séance → Envoi à vérifier**. La tentative reste visible même si le groupe a changé d’escale. Dépliez **Voir le texte** et comparez la date, les destinataires et le contenu avec le chat. Une référence de message apparaît quand le chat a conservé la trace correspondante.
2. **Confirmer l’envoi** inscrit les textes dans l’historique si vous avez vérifié leur transmission. **Abandonner la tentative** retire l’attente sans enregistrer la diffusion. Aucun de ces choix ne renvoie ou n’efface un message.
3. En cas de doute, annulez et consultez l’autre MJ. Un message absent du chat peut avoir été supprimé. Seul le MJ principal peut trancher. Toute nouvelle tentative concernant un sujet et un destinataire encore en attente est bloquée.
4. Si nécessaire, préparez un nouvel envoi dans **Dépêches** ou **Gazette** et vérifiez à nouveau les destinataires. Un envoi confirmé ne prouve pas la lecture du message.

La vérification s’applique aux nouvelles transmissions suivies. Elle ne reconstitue pas les tentatives antérieures à la 3.8.2. Les alertes automatiques du bilan de temps conservent leur procédure de reprise.

#### Suivre un équipage au fil des escales

1. Dans le bandeau **Zone ou escale**, choisissez une zone. Ouvrez **Dépêches → Groupes et escales · réglages MJ**.
2. Saisissez un nom de groupe permanent et, si vous le souhaitez, une escale. Choisissez la zone et cochez les comptes concernés. Cliquez sur **Enregistrer le groupe**.
3. Pour passer de Nazca à Horn, sélectionnez ce groupe dans le bandeau. Modifiez le port et la zone puis enregistrez. Le canal revient à **Secret · MJ**. Vérifiez le texte et les destinataires avant un nouvel envoi.
4. Consultez **Historique MJ**. Les envois antérieurs gardent leur libellé d’origine. Pour renommer le groupe, gardez-le sélectionné, modifiez son nom et enregistrez. Les envois restent liés au même groupe. Le bandeau des autres MJ connectés se met à jour à la réception du registre. Choisir une zone à la place du groupe permet de créer un équipage distinct.

[![Réglages du groupe et de son escale courante dans Dépêches.](docs/350-groupes.jpg)](docs/350-groupes.jpg)

**Exemple en 3.5.0** · *Le nom du groupe suit l’équipage. L’escale décrit sa position actuelle et peut changer sans renommer le groupe.*

Les brouillons des dépêches restent en mémoire par zone, escale et sujet jusqu’à la fermeture du tableau. Cliquez sur **Rétablir le texte** pour abandonner la modification. Les textes modifiés restent propres à la dépêche individuelle. La Gazette utilise les textes documentaires d’origine.

**Séance → Vue joueur · textes transmis** conserve le filtre du groupe sélectionné et reconstitue les textes transmis à un compte depuis le registre. La vue ne reproduit ni les messages retirés du registre, ni les communications manuelles. Elle ne confirme pas la lecture du chat.

**Historique MJ** garde les textes transmis, le lieu, les destinataires et la date. Un avertissement précède un nouvel envoi aux mêmes joueurs. **Marquer comme erreur** rectifie le registre sans effacer le chat. Conservez le compendium du monde **Registre Polaris** et son journal **Polaris · Registre du MJ**. Ne les partagez pas avec les joueurs et évitez toute modification manuelle. Les anciens envois manuels ne peuvent pas être reconstruits.

### Rappels tirés des ouvrages

Dans **Échéances**, choisissez un sujet et un intitulé éventuels. Ouvrez **Modèles des ouvrages**. Vérifiez la référence, les conditions et le rythme avant de cliquer sur **Activer le rappel**. **Depuis maintenant** ajoute un intervalle au temps courant. Quand le modèle le permet, **Première échéance à la date saisie** utilise le prochain rendez-vous indiqué par le MJ. Les [permis et concessions](#permis-et-concessions) ont leur propre date de départ. Les suivis sont conservés dans le registre privé du monde et utilisent l’heure de Calendaria sans créer une série de notes. Le bouton **Ajouter à Calendaria** conserve sa fonction de création de note indépendante.

| Modèle | Rythme |
| --- | --- |
| Séjour ordinaire en Hégémonie, demande de concession dans la Ligue | 15 jours en général, délai indicatif de 6 à 24 semaines |
| Caserne d’Équinoxe, accès protégés d’Ariane, mineurs de l’Union | 6 heures, 3 jours, 2 semaines |
| Enchères de la Ligue, vote du Parlement corallien, permis spécial hégémonien | Mensuel, annuel, annuel |
| Armure hydratante, blessures à risque par localisation, cyborg, tenue Véloce | 48 heures, 2 jours, 6 mois, 1 jour |
| Cerbère, marché de Murmures | Compte à rebours unique de 10 minutes, ouverture habituelle à 10 h |

Après confirmation de l’avance ou du bilan, ouvrez **Séance → Alertes MJ**. Dépliez le dernier bilan pour lire les préavis et les échéances. **Bilans précédents** retrouve les alertes plus anciennes, même après reconnexion. La rubrique apparaît à partir du premier bilan comportant une alerte en 3.7.2 ou ultérieure. Elle est commune aux MJ et couvre tous les groupes. Les alertes automatiques ne créent plus de messages de chat. Les notes Calendaria et les envois volontaires restent distincts.

 **Pause** suspend les rappels. **Reprendre** conserve le rythme et ignore le temps écoulé pendant la pause. **Terminer** arrête le suivi. En fin de mois, un quantième absent est ramené au dernier jour valide avant de retrouver son rang initial. Les sauts de temps regroupent les rappels. Un retour en arrière ne répète pas ceux déjà traités. Les personnages, leurs ressources et leurs jets ne sont jamais modifiés.

### Informations des joueurs

**Côté joueur**, rejoignez le monde avec votre compte habituel. Consultez la date dans les vues de Calendaria accessibles à votre compte et les messages reçus dans le chat. Seul le MJ dispose du tableau Polaris. Si une nouvelle manque, demandez-lui de vérifier le groupe, l’escale et les destinataires.

Le canal initial est **Secret · MJ** et inclut les MJ du monde, même hors connexion. **Confidentiel** cible les comptes cochés. **Origine** utilise le pays d’origine du personnage affecté au compte, avec correspondance du libellé. Les MJ reçoivent aussi les envois ciblés. Sans destinataire valide, l’envoi est annulé. **Public** concerne toute la table. Relisez le message et les destinataires avant confirmation, notamment si vous partagez un événement historique.

**Lire un envoi privé.** Depuis la 3.8.2, les dépêches, gazettes et fiches Atlas à diffusion restreinte apparaissent dans le chat avec une référence neutre. Le module demande le texte au MJ connecté et contrôle les destinataires enregistrés. Pour les joueurs, la permission Foundry de requête aux utilisateurs est nécessaire. Si le texte reste indisponible, attendez le retour du MJ puis cliquez sur **Réessayer**. Aucun envoi en clair ne remplace une lecture impossible. Un export du chat contient le libellé neutre. L’historique privé du registre reste indispensable pour relire ces messages.

**Notes et rappels Calendaria.** Lors de la recette sous Calendaria 1.5.2, un compte joueur pouvait retrouver les intitulés d’une échéance et d’un événement importé dans les données reçues, malgré leur absence à l’écran. Utilisez un intitulé neutre et vérifiez les noms des fiches liées. Pour un renseignement réservé au MJ, préférez la consultation sans import. Le masquage ne garantit pas la confidentialité du contenu.

**Attention aux secrets de campagne.** Cette protection ne modifie ni les anciens messages, ni les chuchotements ordinaires de Foundry, ni les notes de Calendaria. Leurs données peuvent parvenir aux clients même quand le texte est masqué. Le canal Public reste lisible par toute la table. Le nom des destinataires et l’existence d’un message privé peuvent rester visibles dans les données techniques. Gardez les secrets destinés au seul MJ hors des notes partagées.

### Horloge et rappels

Utilisez le **HUD**, **MiniCal** ou **Time Keeper** de Calendaria pour suivre le temps. L’horloge flottante Polaris a été retirée. Les anciens réglages individuels restent inutilisés. Dans **Séance**, le MJ retrouve la prochaine relève et le rythme de la communauté si ces fonctions sont configurées.

Dans **Paramètres de la partie → Polaris-Calendaria-Bubu**, quatre réglages s’appliquent au monde.

| Réglage | Valeur initiale et effet |
| --- | --- |
| Rythme de la communauté | **Désactivé**. Choisissez un profil pour afficher son rythme dans Séance. |
| Début du jour | **−1** laisse l’horaire libre. Pour un profil avec alternance, entrez une heure de 0 à 23. |
| Début de la nuit | **−1** laisse l’horaire libre. Réglez la seconde borne de 0 à 23. |
| Veille automatique des dépêches datées | **Désactivée**. Après validation, les MJ reçoivent les nouvelles dont le jour de diffusion est connu. |

Le MJ peut choisir le rythme d’une station, d’une grande cité, d’Équinoxe, de ses ambassades ou de la capitale du Corail. Renseignez les horaires de campagne pour les profils avec alternance. Le module ne modifie aucun éclairage de scène.

Utilisez **+1 h** ou **+1 j** dans Polaris pour confirmer une avance jouée. L’aperçu inclut les rendez-vous de Calendaria. Calendaria garde la main sur les rappels natifs de ses notes. Le MJ principal désigné par Calendaria conduit les opérations. Si cette fonction est indisponible, le MJ actif de Foundry prend le relais.

Les commandes **+1 h** et **+1 j** affichent les changements datés de la zone sélectionnée et les rappels du monde entier. Pour inclure toutes les régions, choisissez **Toutes les zones**. Vérifiez les occurrences multiples avant de confirmer. Une heure modifiée pendant la confirmation exige une nouvelle lecture. Seule la confirmation transmet l’avance à Calendaria pour toute la table.

### Reprendre la séance

Si le temps avance en dehors des commandes Polaris et franchit un préavis, un suivi ou une dépêche surveillée, une bande apparaît en haut du tableau. Les MJ peuvent la consulter. Le MJ principal désigné par Calendaria prend la décision. Les rappels ordinaires de Calendaria restent gérés par Calendaria.

[![Séance en 3.7.0 après une avance de 24 h dans Calendaria. Le MJ principal peut traiter le bilan ou ignorer la correction.](docs/370-reprise.jpg)](docs/370-reprise.jpg)

**Exemple en 3.7.0** · *Le bandeau indique la période écoulée. Dans cet exemple, le préavis a été franchi, mais le permis reste valable jusqu’au 23 octobre à 23 h.*

| Situation | Action du MJ principal |
| --- | --- |
| La durée a été jouée | Cliquez sur **Traiter le bilan**, relisez la période et confirmez les alertes réservées aux MJ. |
| La partie s’interrompt | Laissez le bilan en attente ou cliquez sur **Annuler** dans sa confirmation. Il reste dans le registre du monde pour la prochaine connexion, y compris si un autre MJ prend le relais. |
| La date était une correction | Cliquez sur **Ignorer** puis confirmez. Cela ne remet pas l’horloge en arrière et ne révoque pas les effets du système. |
| **Envoi à vérifier** | Pour un ancien bilan, contrôlez le chat et les suivis. Une interruption a pu se produire avant ou après l’envoi. Relayez manuellement les informations manquantes si nécessaire, puis cliquez sur **Vérification terminée**. Cette action clôt les alertes concernées sans les renvoyer. |

Une nouvelle avance depuis Polaris attend votre décision. Un retour partiel conserve les alertes déjà franchies. Par exemple, après un préavis à 23 h, revenir à minuit le conserve. Revenir à 22 h 59 le rend à nouveau futur. Si un suivi change pendant la confirmation, relisez le bilan avant de confirmer. Les envois incertains restent à vérifier. Les alertes déjà traitées ne sont pas réactivées. Gardez un MJ connecté lorsque le temps avance. Un intervalle sans MJ actif ne peut pas être reconstitué automatiquement.

La **veille automatique** est facultative. Lors d’une avance confirmée dans Polaris ou du traitement du bilan, les MJ retrouvent dans **Séance → Alertes MJ** les nouvelles dont le jour de diffusion est explicite. Le contrôle des doublons consulte le registre MJ et les anciens messages encore présents. Une rumeur datée seulement au mois reste au choix du MJ. Le chat des joueurs n’affiche aucune diffusion automatique.

### Personnages, véhicules et stations

Le module lit les fiches du monde et reconnaît les scènes marquées par Polaris Station. Une date de naissance exacte saisie par le MJ permet de calculer l’âge sans modifier la fiche. Une échéance de voyage peut associer le véhicule et une scène de destination.

Le MJ indique les durées. Le module ne change ni stocks, ni santé, ni expérience, ni règles de combat. Modifiez une échéance depuis sa note Calendaria.

### Dépannage

| Symptôme | Vérification |
| --- | --- |
| Le module est installé mais sa page manque | Vérifiez les trois cases de **Gestion des modules** dans ce monde, sauvegardez et rechargez. Les guides sont réservés au MJ. |
| Le calendrier est déjà créé mais reste inactif | Dans **Paramètres Calendaria → Accueil → Calendrier Actif**, choisissez **Polaris — Alliance Azure** puis rechargez le monde. |
| Les flèches de mise à jour sont absentes | Vérifiez que vous êtes à l’accueil, dans **Modules**. Si la fiche affiche un cadenas, faites un clic droit et déverrouillez le module si vous souhaitez autoriser les mises à jour. |
| La prévisualisation est absente ou grisée | Avec le MJ principal et Polaris actif, choisissez **Dates précises**, **Périodes datées** ou **Fêtes annuelles** et cochez une ligne. Vérifiez le registre si les écritures restent bloquées. |
| Le bilan indique des notes ignorées | Vérifiez les doublons, les notes protégées et l’opération choisie. Une ancienne note renommée peut demander une vérification manuelle. |
| Les joueurs ne voient pas les notes | C’est le réglage initial. Vérifiez leur visibilité avec le MJ avant de partager des informations de campagne. |
| « Aucune note éligible » apparaît | Vérifiez le statut de chaque ligne. Une note déjà gérée ou protégée est ignorée lors de l’import. |
| Une avance est refusée | Vérifiez le MJ principal de Calendaria. Si l’heure a changé entre-temps, ouvrez un nouvel aperçu. |

[Documentation Foundry sur les modules](https://foundryvtt.com/article/modules/) · [Sauvegardes Foundry](https://foundryvtt.com/article/backups/) · [Signaler un problème](https://github.com/lbuisson/Polaris-Calendaria-Bubu/issues)

## Journal des modifications

### 3.9.0 · 1er janvier 2027

**Améliorations** — Séance met les faits du jour et les prochains rappels en tête. Dépliez les dépêches et les repères du mois à la demande. Les cinq onglets s’adaptent aux fenêtres étroites. Les flèches gauche et droite permettent de les parcourir au clavier.

**Pour le MJ** — Ouvrez Avancer… pour prévisualiser une heure ou un jour. Chronologie démarre en lecture seule. Pour préparer un import, choisissez une catégorie puis cochez les lignes. Ouvrez Nouvelle échéance pour créer un rappel.

**Corrections** — Changer la sélection rétablit l’import des nouvelles notes. Les commandes d’import disparaissent lorsque le MJ perd la main. Le retour depuis un ancien carnet ignore les actualisations d’un formulaire déjà remplacé.

**Confidentialité** — Changer de fiche Atlas ou de période de gazette rétablit Secret · MJ. Les confirmations rappellent qu’une note masquée dans Calendaria peut être transmise aux clients joueurs. Privilégiez la consultation sans import pour les secrets.

**Migration** — Gardez le calendrier, le registre, les suivis, le carnet et les notes. Aucun réimport depuis la 3.8.2. Aucune passerelle Voyages à configurer.

**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Recette sur Foundry 14.371 et Calendaria 1.5.2. Aucune dépendance supplémentaire.

### 3.8.2 · 30 décembre 2026

**Corrections** — Lorsqu’une dépêche ou une gazette arrivait dans le chat sans être enregistrée, le MJ pouvait la renvoyer sans avertissement. La tentative est maintenant conservée avant transmission. Le canal revient sur Secret · MJ après un incident.

**Confidentialité** — Les envois privés de Dépêches, Gazette et Atlas utilisent une référence neutre dans le chat. Seuls les destinataires autorisés peuvent demander le texte au MJ connecté. Si nécessaire, utilisez Réessayer. Les anciens messages ne sont pas modifiés.

**Pour le MJ** — Dans Séance, ouvrez Envoi à vérifier. Comparez le texte et les destinataires avec le chat, puis confirmez l’envoi ou abandonnez la tentative. Aucune retransmission automatique. En cas de doute, laissez la décision au prochain MJ principal.

**Migration** — Gardez le calendrier, le registre, les suivis et les notes. Aucun réimport. Les envois interrompus avant la 3.8.2 ne peuvent pas être reconstitués.

**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Aucune dépendance supplémentaire.

### 3.8.1 · 30 décembre 2026

**Corrections** — Les fenêtres de nouveautés du calendrier et du Septième Bol pouvaient rester bloquées lorsque les Dés étaient actifs avec Station ou le Septième Bol. Le calendrier attend aussi la fermeture du journal de secours de Station. La relecture du journal du scénario est à nouveau possible.

**Pour le MJ** — À l’ouverture du monde, fermez chaque journal pour lire le suivant. Les nouveautés encore en attente s’affichent sans réinitialiser les versions déjà lues. Vous pouvez les relire dans les paramètres de chaque module.

**Migration** — Aucune manipulation ni réimport. Le calendrier, l’heure du monde, les notes et les suivis sont conservés.

**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Les Dés, Station et le Septième Bol restent facultatifs.

### 3.8.0 · 30 décembre 2026

**Nouveautés** — Jour joué et jour consulté restent distincts. La frise distingue les faits des diffusions régionales et signale les nouvelles connues seulement au mois. Les envois consignés sont consultables par groupe. La Chronique de Calendaria peut cibler un personnage, un véhicule ou un pont de station disponible.

**Pour le MJ** — Ouvrez Chronologie → Consulter une date ou utilisez l’ancre Polaris dans le grand calendrier. Choisissez la date, la zone et le contenu. « Revenir au jour joué » replace la consultation sur la date actuelle. La consultation ne transmet rien aux joueurs.

**Migration** — Gardez le calendrier, le registre, les suivis et les notes. Aucun réimport et aucune dépendance supplémentaire. Depuis une version antérieure à 3.7.0, terminez les bilans en attente avant mise à jour.

**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Moteurs contrôlés en 1.4.13 et 1.5.0.

### 3.7.2 · 30 décembre 2026

**Améliorations** — Les alertes de suivi et les dépêches automatiques sont consultables dans Séance sans créer de message de chat. Les bilans précédents restent disponibles. Les partages volontaires et les rappels natifs de Calendaria gardent leur fonctionnement.

**Corrections** — Une seule écriture enregistre le bilan et ses alertes. Le journal de version attend aussi la file commune utilisée par Station.

**Pour le MJ** — Ouvrez Séance puis Alertes MJ après une ellipse. Utilisez des titres neutres pour les notes et les chuchotements, dont les données peuvent parvenir aux clients joueurs.

**Migration** — Gardez le registre et les notes. Aucun réimport. Les anciens messages restent dans le chat. Avant de quitter une version antérieure à 3.7.0, terminez les bilans en attente.

**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Moteurs contrôlés en 1.4.13 et 1.5.0.

### 3.7.1 · 30 décembre 2026

**Corrections** — Un retour partiel en arrière conserve les alertes toujours pertinentes. Un suivi modifié pendant la confirmation exige une nouvelle lecture. Après une interruption, le bilan distingue les quarts écoulés du préavis du quart suivant.

**Pour le MJ** — Dans Séance, vérifiez la période corrigée. Si vous lisez « Envoi à vérifier », contrôlez les alertes avant de clore. Aucun renvoi automatique.

**Migration** — Depuis la 3.7.0, gardez le registre et les notes, sans réimportation. Depuis la 3.6.1 ou une version antérieure, traitez les bilans encore en attente avant de quitter la partie.

**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Moteurs contrôlés en 1.4.13 et 1.5.0.

### 3.7.0 · 29 décembre 2026

**Nouveautés** — Avant une avance, le tableau classe les notes Calendaria, les échéances Polaris et les changements de période par ordre chronologique. Les bilans des avances externes restent disponibles après reconnexion ou changement de MJ.

**Pour le MJ** — Consultez Séance. Le MJ principal traite les alertes ou ignore une correction. Si la mention Envoi à vérifier apparaît, relisez le chat et les suivis avant de clore sans renvoi. Les effets du système déjà appliqués restent en place.

**Migration** — Aucune réimportation. Traitez le bilan éventuel de la 3.6.1 avant de quitter le monde. Seuls les nouveaux bilans sont enregistrés durablement. Conservez les notes et le registre existants.

**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Moteurs contrôlés en 1.4.13 et 1.5.0. Si une récurrence ne peut pas être lue, vérifiez-la dans la Chronique.

### 3.6.1 · 29 décembre 2026

**Corrections** — Les filtres des échéances suivent les liens actuels de la note Calendaria, même après retrait d’un navire ou d’un pont. Une avance demande une nouvelle confirmation si les rappels de la période ont changé.

**Pour le MJ** — Dans Séance, ouvrez Aujourd’hui et demain dans Calendaria pour consulter la Chronique. Si la création d’une note est interrompue après son enregistrement, vérifiez la note existante avant de réessayer.

**Migration** — Aucune réimportation. Conservez les notes et le registre. Les anciens liens restent disponibles si Calendaria ne fournit aucune liste de sujets.

**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Contrôles sur les moteurs 1.4.13 et 1.5.0.

### 3.6.0 · 29 décembre 2026

**Améliorations** — Le catalogue précise les références et les dates déduites. La prévisualisation sépare les opérations prévues, les notes reconnues, les protections et les conflits. Les fêtes natives de même nom au même jour sont ignorées à la création.

**Pour le MJ** — Dans Chronologie, vérifiez les rapprochements proposés avant de confirmer. Dans Échéances, les nouveaux suivis associés à un équipage suivent ses changements de nom et d’escale. Le nom initial reste consultable.

**Migration** — Aucune réimportation. Conservez le calendrier et le registre. Pour un ancien suivi sans lien, choisissez l’équipage dans Modèles des ouvrages, puis utilisez Relier au groupe choisi. Les trois repères d’Iter Horribilis II restent facultatifs et consultables sans import. L’année 563 date la mutation de Werner Wernher.

**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Vérifications des moteurs 1.4.13 et 1.5.0. Les rapprochements de fêtes portent sur la date de départ. Vérifiez les fêtes mobiles séparément.

### 3.5.0 · 29 décembre 2026

**Nouveautés** — Séance présente les prochains repères du mois, les dates imprécises et le rythme de la communauté. Voir ce jour dans Calendaria ouvre la date jouée. Un raccourci facultatif ouvre le tableau du MJ.

**Corrections** — Les rappels et les aperçus suivent la règle en vigueur dans Calendaria. Les groupes conservent leur historique après un changement de nom ou d’escale.

**Pour le MJ** — Utilisez les horloges natives de Calendaria. Le résumé en double, le tirage aléatoire de l’Atlas et la saisie libre du carnet ont été retirés. Les anciens voyages restent consultables et peuvent être terminés. Les chuchotements et les notes secrètes peuvent rester accessibles dans les données des clients joueurs.

**Migration** — Sauvegardez le monde. Aucune réimportation des notes. Si le bandeau Ancien registre apparaît, déconnectez les joueurs puis utilisez Reprendre le registre avec le MJ principal et rechargez les sessions. Renseignez les escales lors de la prochaine modification des groupes.

**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Polaris-Voyages-Bubu reste facultatif. Report manuel des arrivées.

### 3.4.1 · 29 décembre 2026

**Corrections** — Une correction de date externe ne clôt plus automatiquement un suivi Polaris. Le MJ principal de Calendaria traite les alertes. Les imports revérifient les notes avant écriture et signalent les conflits. Le registre est écrit sans diffuser son contenu aux clients joueurs.

**Pour le MJ** — Depuis le tableau, choisissez Traiter le bilan ou Ignorer après un changement d’heure externe. Les avances confirmées dans Polaris conservent leurs alertes. Le bilan en attente est limité à la session en cours. Les alertes du chat omettent les intitulés personnalisés. Un client joueur peut recevoir les textes des chuchotements et des notes secrètes même si son interface les masque.

**Migration** — Sauvegardez le monde et déconnectez les joueurs. Si le tableau le propose, utilisez Reprendre le registre puis rechargez les sessions. La reprise vérifie la copie dans le compendium réservé aux MJ avant de retirer les listes de l’ancien journal. Aucune réimportation des notes. Les données déjà reçues par les joueurs ne peuvent pas être rappelées.

**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Polaris-Voyages-Bubu reste facultatif.

### 3.4.0 · 28 décembre 2026

**Améliorations** — Dans Échéances, le calcul nautique rapide et le planificateur par étapes ont été retirés. Les nouveaux voyages se programment comme des échéances, sans créer de carnet. Les mondes sans voyage enregistré ouvrent directement le formulaire des notes et rappels.

**Pour le MJ** — Choisissez Voyage, puis indiquez une date d’arrivée ou une durée depuis maintenant. Depuis un ancien carnet, utilisez Préparer l’échéance d’arrivée pour reprendre un horaire prévu.

**Migration** — Sauvegardez le monde puis utilisez les flèches de mise à jour dans Modules. Depuis la 3.3.0, gardez le registre privé. Les voyages existants restent consultables et les traversées ouvertes peuvent être terminées. Aucune réimportation, conversion ou suppression de données.

**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Polaris-Voyages-Bubu reste facultatif. Reportez manuellement les horaires calculés, sans transfert automatique.

**Limite connue** — Le carnet est masqué dans l’interface des joueurs. Leur client peut néanmoins recevoir le texte des observations. Gardez les informations sensibles hors du registre.

### 3.3.0 · 28 décembre 2026

**Nouveautés** — Planifiez un voyage par étapes. Le calcul distingue navigation et arrêts, signale les périodes historiques des secteurs déclarés et permet de tenir un carnet privé des traversées.

**Pour le MJ** — Dans Échéances → Itinéraires, indiquez le port de départ, chaque destination, les milles et les nœuds. Vérifiez les alertes et choisissez entre la préparation d’une note et l’enregistrement au carnet.

**Migration** — Sauvegardez le monde, puis actualisez le module depuis Foundry. Les notes, le registre privé et le calendrier existants restent en place sans réimportation.

**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS. Les contrôles portent sur les moteurs Calendaria 1.4.13 et 1.5.0.

### 3.2.0 · 28 décembre 2026

**Nouveautés** — La frise privée rapproche les faits, les versions officielles, les rumeurs et les envois enregistrés. Comparez les dates de circulation sans attribuer de jour fictif aux nouvelles du mois.

**Pour le MJ** — Dans Chronologie → Frise et dossiers, recherchez Valastor ou Azuria. Utilisez les repères liés pour parcourir un dossier. Revenez dans Catalogue et imports pour gérer les notes.

**Migration** — Sauvegardez le monde, puis actualisez le module depuis Foundry. Les notes, le registre privé et le calendrier existants restent en place sans réimportation.

**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS. Les contrôles portent sur les moteurs Calendaria 1.4.13 et 1.5.0.

### 3.1.0 · 28 décembre 2026

**Nouveautés** — Deux nouveaux modèles portent le total à quatorze. Le permis de séjour ordinaire et la demande de concession distinguent une expiration d’un délai indicatif. Ajoutez un préavis, un groupe ou une escale et reportez les suivis compatibles.

**Pour le MJ** — Ouvrez Échéances → Modèles des ouvrages. Vérifiez le départ et le préavis avant d’activer le suivi. Une prolongation reste une décision du MJ.

**Migration** — Sauvegardez le monde, puis actualisez le module depuis Foundry. Les notes, le registre privé et le calendrier existants restent en place sans réimportation.

**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS. Les contrôles portent sur les moteurs Calendaria 1.4.13 et 1.5.0.

### 3.0.0 · 27 décembre 2026

**Nouveautés** — Le tableau de bord réunit Séance, Chronologie, Dépêches, Échéances et Atlas. Consultez les sources à côté des événements, prévisualisez les envois et vérifiez les rappels concernés avant de faire avancer le temps.

**Pour le MJ** — Dans les paramètres du module, ouvrez le tableau de bord. Cliquez sur Détacher pour le déplacer sur un deuxième écran, puis sur Rattacher pour revenir dans Foundry. Autorisez les fenêtres contextuelles du site si nécessaire. Dans Séance, la vue joueur récapitule les transmissions enregistrées pour le compte choisi.

**Pour les joueurs** — Activez l’horloge flottante dans vos paramètres. Déplacez-la ou réduisez-la selon la place disponible. Le module mémorise vos réglages.

**Corrections** — L’horloge réapparaît dès que Calendaria est prêt. Après chaque transmission, le canal redevient privé et la sélection des destinataires individuels est effacée. Les journaux du calendrier et des dés Polaris 1.2.2 s’affichent à tour de rôle.

**Migration** — Sauvegardez le monde puis utilisez les flèches de mise à jour dans Modules. Depuis la 2.3.1 ou la RC.1 (2.99.5), gardez le calendrier, les notes et les échéances sans réimportation.

**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS requis. Interface testée avec Foundry 14.371, Calendaria 1.5.0 et 3DS:ATLAS 1.8.1.

### 2.3.1 · 27 décembre 2026

**Corrections** — Le journal s’ouvre au lancement du monde pour chaque MJ, une fois par version. La première ouverture présente aussi les nouveautés de la 2.3.0.

**Pour le MJ** — Retrouvez la fenêtre dans **Paramètres de la partie → Polaris-Calendaria-Bubu → Journal des modifications**. Les notes sont incluses dans le module et restent lisibles hors ligne.

**Migration** — Depuis la 2.3.0, aucune réimportation. Vos notes, vos rappels et votre registre sont conservés.

**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS. Manifeste de mise à jour inchangé.

### 2.3.0 · 27 décembre 2026

**Nouveautés** — Douze modèles de rappels privés couvrent les relèves, les accès, les soins, les équipements, les échéances administratives et deux situations de scénario. Les sauts de temps regroupent les occurrences. Les rappels peuvent être terminés et les cycles mis en pause.

**Améliorations** — 31 fêtes gagnent un usage documenté. La préparation MJ réunit nouvelles du mois et prochaines échéances. La vue locale distingue la réouverture d’Oursa de la révolte. Les deux guides Foundry donnent accès au journal de la version installée.

**Pour le MJ** — Dans Échéances, ouvrez Modèles des ouvrages, choisissez le sujet et le départ, puis confirmez. Les alertes utilisent le temps du monde et restent réservées aux MJ.

**Migration** — Depuis la 2.0.0 ou une version 2.x ultérieure, conservez vos notes et vos échéances. Aucun nouvel import requis. Les rappels sont facultatifs. Gardez le registre créé en 2.2.0.

**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS. Moteur de Calendaria 1.5.0 contrôlé. Manifeste stable inchangé.

### 2.2.0 · 27 décembre 2026

**Nouveautés** — 45 dépêches au total. Treize sujets du circuit de la Ligue, une rumeur polarienne et deux versions de l’explosion d’Azuria rejoignent le catalogue. Groupes, escales, circulation régionale et historique des envois sont disponibles dans Dépêches et Gazette.

**Pour le MJ** — Enregistrez le nom, la zone et les membres d’une escale. Vérifiez le canal et les destinataires dans l’aperçu. Le choix Origine reste indépendant de l’escale.

**Migration** — Depuis la 2.0.0 ou une version 2.x ultérieure, conservez vos notes et vos échéances. Aucun nouvel import requis. Le registre privé est créé à la première utilisation.

**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS. Moteur de Calendaria 1.5.0 contrôlé. Manifeste stable inchangé.

### 2.1.0 · 27 décembre 2026

**Corrections** — Les filtres appliquent les bornes des fêtes et distinguent mieux le lieu de la source. Les nouvelles mensuelles attendent le choix du MJ. Les fêtes secrètes d’Amazonia sont masquées dans les sélections partageables.

**Nouveautés** — Klan et Béring rejoignent la chronologie. La vue locale présente le contexte du mois, dont la réouverture d’Oursa.

**Pour le MJ** — Dans Fêtes et navigation, choisissez En cours dans la partie. Utilisez les cases de confirmation pour autoriser une révélation.

**Migration** — Depuis la 2.0.0 ou une version 2.x ultérieure, conservez vos notes et vos échéances. Aucun nouvel import requis.

**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS. Moteur de Calendaria 1.5.0 contrôlé. Manifeste stable inchangé.

### 2.0.1 · 26 décembre 2026

**Nouveautés** — Deux guides sont disponibles pour le MJ dans **Roue dentée → Paramètres de la partie → Polaris-Calendaria-Bubu**. Ils affichent les versions installées, l’état du calendrier et la date lorsqu’il est actif.

**Pour le MJ** — Choisissez **Première installation** ou **Mise à jour**. Depuis le guide, accédez directement à la chronologie ou aux paramètres de Calendaria. Le bouton **Vérifier à nouveau** actualise le diagnostic sans modifier vos notes.

**Migration** — Depuis la 2.0.0, gardez le calendrier, les notes et les échéances. Aucun nouvel import n’est nécessaire. Depuis la 1.0.x, prévisualisez **Compléter les périodes 1.0.x** pour ajouter les dates de fin aux cinq périodes concernées.

**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et sa dépendance 3DS:ATLAS. Les identifiants du module et du calendrier restent inchangés.

### 2.0.0 · 26 décembre 2026

- Le MJ peut associer les échéances aux fiches des personnages, aux véhicules et aux ponts de station.
- Les périodes historiques couvrent les jours de début et de fin. La chronologie distingue 107 journées et 5 périodes parmi les 112 entrées datées.

### 1.5.0 · 26 décembre 2026

- Préparation d’une gazette avec les rubriques choisies par le MJ et ajout d’une horloge synchronisée avec Calendaria.

### 1.4.0 · 26 décembre 2026

- Planification des échéances et des anniversaires dans Calendaria.

### 1.3.0 · 26 décembre 2026

- Consultation des fêtes de six nations et des conditions marines documentées dans les ouvrages de Polaris.

### 1.2.0 · 26 décembre 2026

- Les dépêches distinguent la date du fait, sa diffusion et les destinataires choisis par le MJ.

### 1.1.0 · 26 décembre 2026

- Prise en charge des périodes historiques et des imports sélectifs. Les notes modifiées sont protégées.

### 1.0.1 · 26 décembre 2026

- Le module prend le nom **Polaris-Calendaria-Bubu**. Les archives installables sont distribuées avec les publications GitHub.

### 1.0.0 · 22 décembre 2026

- Première version stable. Le MJ peut rechercher parmi 391 entrées et importer séparément les dates historiques et les fêtes annuelles.

### 0.3.0 · 20 décembre 2026

- Extension de la chronologie aux suppléments avec 112 dates précises et 58 fêtes nationales.

### 0.2.0 · 20 décembre 2026

- Le calendrier propose 102 repères chronologiques et six notes historiques.

## Crédits

### Univers de Polaris

**Polaris**, un jeu de rôle de Philippe TESSIER.<br>
© 2016 Black Book Editions - Tous droits réservés.

### Calendrier et module Foundry VTT

Création communautaire indépendante de Laurent Buisson (bubu). Chronologie, développement et documentation réalisés avec l’aide de l’IA. Projet sans affiliation officielle avec les éditeurs de Polaris et de Foundry VTT ni avec Tyler (Sayshal), auteur de [Calendaria](https://foundryvtt.com/packages/calendaria). Aucun PDF du jeu n’est distribué.

Ce calendrier vous plaît ? Vous pouvez soutenir le travail de Laurent sur Polaris.

[💗 Soutenir mon travail sur GitHub Sponsors](https://github.com/sponsors/lbuisson?utm_source=chatgpt.com)
