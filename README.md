# Polaris-Calendaria-Bubu 3.5.0

<!-- Github-Stats-Bubu · Conserver ce bloc lors des mises à jour. Avant toute suppression de publication, suivre https://github.com/lbuisson/Github-Stats-Bubu/blob/main/MAINTENANCE.md -->
[![Téléchargements ZIP cumulés](https://raw.githubusercontent.com/lbuisson/Github-Stats-Bubu/main/badges/calendaria-total.svg)](https://github.com/lbuisson/Github-Stats-Bubu#classement-des-modules) [![Téléchargements ZIP de la version actuelle](https://raw.githubusercontent.com/lbuisson/Github-Stats-Bubu/main/badges/calendaria-version.svg)](https://github.com/lbuisson/Github-Stats-Bubu#classement-des-modules) [![Nouveaux téléchargements ZIP sur 30 jours](https://raw.githubusercontent.com/lbuisson/Github-Stats-Bubu/main/badges/calendaria-30j.svg)](https://github.com/lbuisson/Github-Stats-Bubu#classement-des-modules)

[Statistiques et historique des téléchargements](https://github.com/lbuisson/Github-Stats-Bubu#readme) · Relevé quotidien des ZIP, mises à jour comprises.
<!-- /Github-Stats-Bubu -->

**Foundry VTT 14 · Calendaria 1.4.13 minimum · moteur contrôlé en 1.5.0 · Français · 29 décembre 2026**

[💗 Soutenir mon travail sur GitHub Sponsors](https://github.com/sponsors/lbuisson?utm_source=chatgpt.com)

[Manifeste Foundry](https://github.com/lbuisson/Polaris-Calendaria-Bubu/releases/latest/download/module.json)

[**Manuel du tableau de bord**](#manuel-du-tableau-de-bord) · [Première installation](#première-installation) · [Mise à jour](#mise-à-jour) · [Deuxième écran](#utiliser-un-deuxième-écran)

Pilotez votre partie depuis **Séance**. [Notez une arrivée](#voyages-et-carnet-de-bord), [comparez faits et rumeurs](#frise-et-dossiers-de-renseignement) et [suivez les permis](#permis-et-concessions) dans la même fenêtre.

[![Séance du 11 octobre 567. Le MJ consulte les échéances et les repères du mois.](docs/350-seance.jpg)](docs/350-seance.jpg)

*Le 11 octobre 567, la route de Horn est fermée (Ligue Rouge, PDF p. 28). La relève du 12 octobre est un exemple créé pour cette partie.*

| Votre situation | Parcours |
| --- | --- |
| Le module est absent du serveur | [Première installation](#première-installation) |
| Le module est installé et vous ouvrez un nouveau monde | [Activation dans le monde](#activation-dans-le-monde) |
| Vous utilisez déjà une version antérieure | [Mise à jour](#mise-à-jour) |
| Vous préparez une séance | [Prendre en main les cinq onglets](#les-cinq-onglets-du-mj) · [Programmer un rappel](#programmer-un-rappel-de-mission) · [Envoyer une gazette](#groupes-et-gazette-locale) |
| Une commande manque ou le calendrier reste inactif | [Dépannage](#dépannage) |

Le MJ retrouve les deux guides dans **Roue dentée → Paramètres de la partie → Polaris-Calendaria-Bubu → Première installation** ou **Mise à jour**.

[Journal des modifications](#journal-des-modifications) · [Notes de la version stable](https://github.com/lbuisson/Polaris-Calendaria-Bubu/releases/tag/v3.5.0)

## Première installation

### Installation sur le serveur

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

### Activation dans le monde

Répétez cette étape pour chaque monde concerné.

1. Dans **Mondes**, lancez le monde et connectez-vous comme MJ.
2. Ouvrez la roue dentée de la barre latérale, puis **Gestion des modules**.
3. Cochez **3DS:ATLAS**, **Calendaria** et **Polaris-Calendaria-Bubu**. Acceptez les dépendances proposées.
4. Cliquez sur **Sauvegarder les paramètres de Modules** et acceptez le rechargement.
5. Revenez dans **Roue dentée → Paramètres de la partie → Polaris-Calendaria-Bubu → Première installation**. Le guide doit indiquer que les trois modules sont actifs.

### Création et sélection du calendrier

1. Dans le guide, cliquez sur **Ouvrir le tableau de bord → Chronologie**. Si le calendrier est absent, cliquez une fois sur **Ajouter le calendrier** et attendez le message de confirmation. Si le calendrier existe déjà, passez directement à l’étape suivante.
2. Fermez la chronologie et ouvrez **Paramètres Calendaria** depuis le guide. Vous pouvez aussi suivre **Roue dentée → Paramètres de la partie → Calendaria → Paramètres Calendaria**.
3. Dans **Accueil → Calendrier Actif**, sélectionnez **Polaris — Alliance Azure**. Calendaria enregistre ce choix automatiquement. Cliquez sur **Recharger Maintenant** lorsque la fenêtre apparaît.
4. Rouvrez **Première installation**. La mention **Polaris — Alliance Azure actif** doit apparaître avec la date du monde. Vérifiez l’année avant d’importer les fêtes. Si nécessaire, réglez la date dans Calendaria avec le MJ responsable de la campagne.

Ajouter le calendrier enregistre sa définition. Le choisir dans Calendaria l’active pour le monde. Ces deux opérations ne créent aucune note.

### Premier import facultatif

Vous pouvez consulter les 393 entrées sans rien importer. Pour afficher des notes dans Calendaria, utilisez le compte du MJ principal de Calendaria et effectuez deux sélections séparées.

1. Dans **Ouvrir le tableau de bord → Chronologie**, choisissez **Dates précises**. Videz la recherche et les champs d’année et sélectionnez **Toutes les zones** pour voir les 112 entrées datées. Vous pouvez aussi filtrer la liste.
2. Cochez les lignes voulues ou **Tout cocher**. Choisissez **Importer les nouvelles notes → Prévisualiser**, relisez la sélection puis cliquez sur **Confirmer**. Attendez le bilan avant de fermer.
3. Pour les fêtes, choisissez **Fêtes annuelles**, puis une nation ou **Toutes les nations**. Effacez la recherche, cochez les fêtes et répétez la prévisualisation et la confirmation. Il y a 58 fêtes en tout.
4. Pour contrôler un import, ouvrez Calendaria avec le compte MJ. Si vous avez choisi les deux événements du **23 juin 567**, vérifiez que l’attaque de Fuego Liberdad et la trêve avec les Foreurs apparaissent séparément. Pour une fête, vérifiez l’année de départ puis la suivante.

Les notes sont secrètes par défaut dans l’interface. Lisez la [limite de confidentialité](#informations-des-joueurs) avant tout import. La vue **Tout consulter** permet uniquement la lecture. Les filtres modifient la sélection à cocher.

## Mise à jour

### Affichage du journal en jeu

Ouvrez le monde avec un compte MJ après la mise à jour. Une fenêtre présente les nouveautés de la version installée, ainsi que celles des versions sautées depuis votre dernière consultation. Si les dés Polaris 1.2.2 affichent également leur journal, fermez la première fenêtre pour lire la suivante. Elle s’ouvre une fois par version pour chaque MJ du monde, même si le calendrier Polaris n’est pas encore sélectionné. Les joueurs ne reçoivent aucune fenêtre.

Pour la rouvrir, utilisez **Roue dentée → Paramètres de la partie → Polaris-Calendaria-Bubu → Journal des modifications**. Les textes proviennent du README inclus dans le module. La fenêtre fonctionne hors ligne. Les liens externes restent facultatifs. L’accueil d’administration de Foundry sert à installer la mise à jour. Le journal apparaît ensuite à l’entrée dans le monde.

### Actualiser le logiciel dans Foundry

1. Notez la version actuelle et prévenez les joueurs avant de fermer le monde. Depuis la roue dentée, revenez à **Accueil de Foundry VTT** avec les droits d’administration.
2. Dans **Mondes**, faites un clic droit sur le monde concerné → **Créer une sauvegarde**. Confirmez et attendez la fin de la sauvegarde. Répétez pour les autres mondes concernés.
3. Ouvrez **Modules**, recherchez **Polaris-Calendaria-Bubu** et cliquez sur les **flèches circulaires** de sa fiche. L’infobulle indique **Effectuer la mise à jour si elle est disponible**. Cette commande cible uniquement le module sélectionné.
4. Attendez le résultat **Mis à jour** ou **À jour**. Vérifiez le numéro de version sur la fiche. Pour cette version, la fiche doit indiquer **3.5.0**. Le manifeste stable reste identique.
5. Relancez le monde en MJ. Vérifiez les trois modules dans **Gestion des modules**. Dans **Paramètres de la partie → Polaris-Calendaria-Bubu → Mise à jour**, vérifiez la version, le calendrier actif et la date. Contrôlez une note ou une échéance déjà connue dans Calendaria.

### Que faire de mes notes existantes ?

**Depuis la 3.4.1** — Conservez le calendrier et les notes. Si votre registre a déjà été repris, aucune opération supplémentaire. Sinon, suivez la procédure ci-dessous. Les anciens noms de groupe restent intacts. Renseignez l’escale lors de la prochaine modification. Les anciens réglages de l’horloge ne sont plus utilisés.

**Depuis la 3.4.0 ou une version antérieure** — Sauvegardez le monde, déconnectez les joueurs et ouvrez le tableau comme MJ principal de Calendaria. Si le bandeau **Ancien registre** apparaît, cliquez sur **Reprendre le registre**. Vérifiez les nombres, puis confirmez. Les listes sont copiées et relues dans le compendium du monde **Registre Polaris** réservé aux MJ, puis retirées de l’ancien journal. Le journal et ses autres données restent en place. Rechargez les sessions. En cas d’écart, conservez les deux supports et vérifiez les données avant toute autre intervention. Ne partagez pas ce compendium avec les joueurs. Les anciens clients et les sauvegardes peuvent conserver des données déjà reçues. Sans reprise, le registre reste consultable et ses écritures sont suspendues.

**Depuis la 3.3.0** — Conservez le carnet et suivez la reprise ci-dessus. Retrouvez vos traversées dans [Échéances → Carnet de bord](#voyages-et-carnet-de-bord). Ce bouton apparaît uniquement si un voyage est déjà enregistré. Les échéances et les notes restent en place sans réimportation.

**Depuis les versions 3.0.0 à 3.2.0, les versions 2.x ou la RC.1 (2.99.5 dans Foundry)** — Utilisez les mêmes flèches de mise à jour, sans désinstaller le module. Gardez le calendrier, les notes et les échéances. Il n’y a rien à réimporter. L’identifiant du module reste `polaris-calendaria` et celui du calendrier reste `custom-polaris`.

**Depuis la 1.0.0 ou la 1.0.1** — Passez directement à la version stable. Si vous aviez déjà importé les événements, vous pouvez compléter les dates de fin de cinq périodes.

1. Ouvrez **Chronologie → Périodes datées**, videz les filtres et cliquez sur **Tout cocher**.
2. Choisissez **Compléter les périodes 1.0.x → Prévisualiser**. Contrôlez les titres puis confirmez. Les notes anciennes reconnues conservent leur texte. Les notes annotées et les journaux enrichis ou à plusieurs pages sont écartés. Examinez les conflits signalés avant toute nouvelle tentative.
3. Vérifiez par exemple la fermeture de la route de Horn du **6 au 22 octobre 567** inclus. Si aucune note n’est éligible, vérifiez les dates et les titres existants avant de relancer un import.

**Actualiser les notes gérées** concerne les notes du monde. Pour mettre le logiciel à jour, utilisez les flèches circulaires à l’accueil de Foundry. Gardez le dossier `polaris-calendaria` et votre calendrier existant.

## Dépannage

| Symptôme | Vérification |
| --- | --- |
| Le module est installé mais sa page manque | Vérifiez les trois cases de **Gestion des modules** dans ce monde, sauvegardez et rechargez. Les guides sont réservés au MJ. |
| Le calendrier est déjà créé mais reste inactif | Dans **Paramètres Calendaria → Accueil → Calendrier Actif**, choisissez **Polaris — Alliance Azure** puis rechargez le monde. |
| Les flèches de mise à jour sont absentes | Vérifiez que vous êtes à l’accueil, dans **Modules**. Si la fiche affiche un cadenas, faites un clic droit et déverrouillez le module si vous souhaitez autoriser les mises à jour. |
| La prévisualisation est grisée | Utilisez **Dates précises** ou **Fêtes annuelles**, puis cochez au moins une ligne après avoir réglé les filtres. |
| Le bilan indique des notes ignorées | Vérifiez les doublons, les notes protégées et l’opération choisie. Une ancienne note renommée peut demander une vérification manuelle. |
| Les joueurs ne voient pas les notes | C’est le réglage initial. Vérifiez leur visibilité avec le MJ avant de partager des informations de campagne. |

[Documentation Foundry sur les modules](https://foundryvtt.com/article/modules/) · [Sauvegardes Foundry](https://foundryvtt.com/article/backups/)

## Manuel du tableau de bord

Les vues de Séance, des groupes, de l’Atlas et du carnet proviennent du monde de démonstration en **3.5.0** sous Foundry VTT 14.371 et Calendaria 1.5.0. Les autres illustrations montrent les commandes communes avec la 3.4.0. Cliquez sur les images pour les agrandir.

[Ouvrir le tableau](#ouvrir-le-tableau-de-bord) · [Les cinq onglets](#les-cinq-onglets-du-mj) · [Deuxième écran](#utiliser-un-deuxième-écran)

[Atlas et escale](#préparer-une-escale-à-horn) · [Mission](#programmer-un-rappel-de-mission) · [Avance du temps](#vérifier-une-avance-du-temps) · [Voyage et carnet](#voyages-et-carnet-de-bord) · [Permis](#permis-et-concessions) · [Frise](#frise-et-dossiers-de-renseignement) · [Gazette](#groupes-et-gazette-locale)

### Ouvrir le tableau de bord

1. Connectez-vous comme **MJ**. Ouvrez **Roue dentée → Paramètres de la partie → Polaris-Calendaria-Bubu → Ouvrir le tableau de bord**. Pour un accès direct, attribuez une touche à **Polaris · Ouvrir le tableau de bord** dans les raccourcis clavier de Foundry. Aucune touche n’est réservée par défaut.
2. Vérifiez la date et l’heure en haut à gauche. Si le tableau s’ouvre sur **Chronologie** et que le calendrier est inactif, [sélectionnez Polaris — Alliance Azure](#création-et-sélection-du-calendrier). La consultation ne nécessite aucun import.
3. En haut à droite, ouvrez **Zone ou escale**. Choisissez la région de l’équipage ou une [escale enregistrée](#groupes-et-gazette-locale). Les informations locales changent. Ce filtre ne change ni l’heure du monde ni la liste des rappels du MJ.

**Gardez le tableau sur l’écran du MJ.** Il contient des secrets de campagne. Pour montrer une information aux joueurs, utilisez la prévisualisation et vérifiez les destinataires avant l’envoi.

### Les cinq onglets du MJ

| Onglet | Que faire pendant la partie ? |
| --- | --- |
| **Séance** | Consultez les faits du jour, les rappels et les dépêches. **Repères du mois** indique les trois prochains faits ou fêtes du mois dans la zone, puis les faits dont le jour est inconnu. **Voir ce jour dans Calendaria** ouvre la date jouée sans avancer le temps ni importer de note. Ce bouton apparaît si la fonction est disponible. |
| **Chronologie** | La [frise](#frise-et-dossiers-de-renseignement) regroupe les renseignements privés. Dans le catalogue, recherchez un lieu ou un événement. Cliquez sur son titre pour lire la source. Les cases servent à [préparer un import](#premier-import-facultatif). |
| **Dépêches** | Adaptez une nouvelle dans **Texte à transmettre** ou réunissez plusieurs nouvelles dans une [gazette](#groupes-et-gazette-locale). |
| **Échéances** | [Inscrivez une arrivée](#voyages-et-carnet-de-bord) ou terminez une traversée existante. [Programmez une mission](#programmer-un-rappel-de-mission), un voyage, un quart, un soin ou un anniversaire. Pour un suivi régulier, utilisez les [modèles des ouvrages](#rappels-tirés-des-ouvrages). |
| **Atlas** | Choisissez **En cours dans la partie**, **Fêtes et usages** ou **Navigation**. Sélectionnez vous-même la fiche à prévisualiser. |

Changer d’onglet conserve les filtres de la chronologie. Changer de zone réinitialise les sélections d’import, les autorisations de circulation et les destinataires. Vérifiez-les à nouveau avant de confirmer une action.

### Préparer une escale à Horn

Gardez la date de votre campagne pour suivre ces étapes.

1. Sélectionnez **Ligue Rouge**, puis **Consulter la chronologie**. Choisissez **Périodes datées** et saisissez **Horn** dans la recherche.
2. Cliquez sur **Fermeture de la route de Horn**. La fiche couvre la période du **6 au 22 octobre 567 inclus**. Hors de ces dates, utilisez la chronologie pour la retrouver.
3. Ouvrez **Atlas → Navigation** et sélectionnez la fiche **Horn**. Pour comparer les conditions, indiquez la profondeur en mètres, par exemple **500**. Saisissez **0** pour la surface.

[![Atlas · Navigation dans la Ligue Rouge à 500 m. Les fiches de Horn, du fossé Pérou-Chili et du courant circumpolaire indiquent leurs sources.](docs/350-atlas.jpg)](docs/350-atlas.jpg)

### Programmer un rappel de mission

1. Dans **Séance**, cliquez sur **Gérer les échéances**. Choisissez **Mission**, laissez **Sans lien** ou sélectionnez le sujet concerné, puis saisissez l’intitulé *Briefing de l’équipage*.
2. Sous **Depuis maintenant**, saisissez **2**, choisissez **heures** et cliquez sur **Calculer**. À 18 h, le champ **Échéance** indique 20 h. Le calcul seul ne crée aucune note.
3. Pour enregistrer ce rendez-vous, cochez **Rappel MJ**, cliquez sur **Ajouter à Calendaria** puis sur **Confirmer**. La note secrète apparaît dans la liste. Cliquez sur **Note** pour l’ouvrir dans Calendaria et la modifier.
4. Revenez dans **Séance**. Vérifiez l’heure et le temps restant dans **Prochains rappels · MJ**.

<details>
<summary>Voir les valeurs du formulaire et la mission déjà enregistrée à 20 h</summary>

[![Mission · Durée de deux heures, Rappel MJ coché et briefing enregistré pour 20 h.](docs/340-echeances.jpg)](docs/340-echeances.jpg)

</details>

### Suivre un rendez-vous récurrent

Dans **Échéances**, ouvrez **Note** et modifiez la récurrence dans Calendaria. Après enregistrement, contrôlez la prochaine date dans **Séance**, puis utilisez **+1 j** pour prévisualiser les rappels. Cliquez sur **Annuler** pour laisser le temps inchangé.

Exemple de campagne — Le 11 octobre à 15 h, une relève annuelle du 12 septembre modifiée pour revenir le 12 de chaque mois à 10 h doit apparaître le 12 octobre. Les règles, exclusions et limites définies dans Calendaria restent la référence. Une note sans heure est traitée au début du jour. Une série terminée reste consultable dans **Échéances**. Si la recherche sur un peu plus de huit ans est infructueuse ou indisponible, ouvrez la note pour vérifier sa règle.

### Vérifier une avance du temps

Dans la barre du haut, cliquez sur **+1 h** ou **+1 j**. Lisez la date d’arrivée, les changements de période de la zone et les rappels franchis dans tout le monde.

Dans l’exemple, **+1 j** propose de passer au **23 octobre à 18 h**. La route de Horn arrive en fin de période et le briefing de 20 h serait dépassé. Pour jouer le briefing, cliquez sur **Annuler**, puis avancez deux fois de **+1 h** en confirmant chaque étape.

[![Aperçu de 24 heures · Le briefing de 20 h et la fin de la fermeture de Horn sont signalés avant confirmation.](docs/340-avance.jpg)](docs/340-avance.jpg)

**Annuler** laisse l’horloge à son heure de départ et conserve la note de mission. **Confirmer** avance l’heure pour toute la table via Calendaria.

### Voyages et carnet de bord

#### Inscrire une nouvelle arrivée

1. Ouvrez **Échéances**. Le formulaire s’affiche directement dans un monde neuf. Si un carnet existe déjà, choisissez **Notes et rappels**.
2. Choisissez **Voyage** et saisissez un intitulé, par exemple *Approche de Horn*. Laissez **Sans lien** ou choisissez le véhicule dans **Sujet**. Le choix du pont de destination apparaît seulement si le monde contient des scènes de station reconnues.
3. Choisissez la méthode de saisie selon les informations dont vous disposez.

   - **Arrivée connue ou départ futur** — Renseignez directement le jour, le mois, l’année et l’heure d’arrivée dans **Échéance**.
   - **Durée restante** — Utilisez **Depuis maintenant**. À 18 h, saisissez **150**, choisissez **min** et cliquez sur **Calculer**. Le formulaire affiche **20 h 30**. L’horloge reste à 18 h et aucune note n’est encore créée.

[![Voyage · À 18 h, les 150 minutes saisies donnent une arrivée à 20 h 30. Seul le briefing figure déjà dans la liste.](docs/340-voyage.jpg)](docs/340-voyage.jpg)

Pour enregistrer l’arrivée, vérifiez l’horaire, cochez **Rappel MJ** si vous souhaitez une alerte, puis cliquez sur **Ajouter à Calendaria → Confirmer**. La nouvelle ligne apparaît dans la liste. Cliquez sur **Note** pour modifier la note secrète dans Calendaria.

**Où calculer un trajet ?** Depuis la 3.4.0, le module ne propose plus le bouton *Itinéraires*. Si vous utilisez **Polaris-Voyages-Bubu**, reportez manuellement la date d’arrivée ou la durée restante. Le transfert automatique et la création de nouveaux carnets ne sont pas disponibles. Une échéance de voyage peut être créée sans module de navigation.

#### Reprendre une traversée de la 3.3.0

**Échéances → Carnet de bord** apparaît uniquement si le registre du monde contient déjà des traversées. Conservez ce registre lors de la mise à jour. Vous y retrouverez les escales, les horaires, les alertes et les observations.

[![Carnet de bord · Équinoxe vers Orca via Horn. Arrivée prévue le 19 octobre 567 à 13 h 30 et alerte de fermeture.](docs/350-carnet.jpg)](docs/350-carnet.jpg)

*Dans cet exemple, l’horaire du carnet reste théorique. La fermeture de la route de Horn oblige le MJ à revoir l’arrivée avant de créer le rappel.*

1. Dépliez la traversée. Les observations déjà enregistrées sont consultables. La saisie de nouveaux commentaires a été retirée. Les commandes de départ, d’interruption, de reprise et d’arrivée dépendent de l’état du voyage. Après **Arrivée réelle**, la traversée reste en lecture seule.
2. Tant que la traversée est ouverte et que son arrivée prévue n’est pas passée, cliquez sur **Préparer l’échéance d’arrivée**. La première confirmation remplace le brouillon du formulaire. Elle ne crée aucune note.
3. Vérifiez le véhicule et l’horaire dans **Notes et rappels**. Sélectionnez à nouveau le pont si nécessaire et cochez **Rappel MJ** si vous le souhaitez. Ces deux choix sont réinitialisés lors de la reprise.
4. Cliquez sur **Ajouter à Calendaria** puis sur **Confirmer** pour enregistrer l’échéance.

> **Confidentialité** — Dans les versions antérieures, un joueur peut recevoir les données du registre même si son interface masque le journal. Reprenez le registre hors présence des joueurs. En 3.5.0, le module enregistre les listes sans diffuser les documents aux autres clients. Les autres MJ relisent les données avec leurs propres droits. Gardez les informations sensibles hors des textes diffusés et des documents du monde.

### Permis et concessions

1. Dans **Échéances**, choisissez un sujet si nécessaire. Dépliez **Modèles des ouvrages**. Gardez **Sans groupe** ou sélectionnez un groupe ou une escale dans la liste créée via **Dépêches**. Seuls les MJ voient les alertes dans le chat.
2. Pour un **permis de séjour ordinaire**, partez de l’arrivée au port. Gardez les 15 jours habituels ou saisissez la durée délivrée. Le permis spécial annuel reste un modèle distinct. Aucun suivi ne s’impose pour un permis permanent.
3. Pour une **demande de concession**, partez de la date de dépôt. Les deux bornes à 6 et 24 semaines sont indicatives. Le MJ décide de l’issue du dossier. Les enchères mensuelles se suivent séparément.
4. Choisissez **Depuis maintenant** ou renseignez la date dans la partie supérieure et choisissez la seconde option. Pour recevoir une alerte un jour avant l’expiration, saisissez **24** dans **Préavis (heures)**. Zéro désactive le préavis. Cliquez sur **Activer le rappel** et vérifiez la confirmation.
5. Pour une prolongation accordée en jeu, indiquez le nombre de jours et cliquez sur **Prolonger**. **Reporter** décale les occurrences suivantes d’un suivi récurrent. Les périodes fixes restent protégées. **Terminer** clôt le suivi sans modifier de fiche.

[![Modèles des ouvrages · Permis ordinaire de 15 jours avec un préavis de 24 heures, avant activation.](docs/340-permis.jpg)](docs/340-permis.jpg)

### Frise et dossiers de renseignement

1. Ouvrez **Chronologie → Frise et dossiers**. Choisissez **Vue générale**, **Année** ou **Mois**. Les mois montrent les périodes qui les traversent, les repères mensuels explicites et les fêtes applicables. Les dates imprécises restent consultables en vue générale.
2. Combinez une zone, un ouvrage et un sujet. Saisissez un nom dans la recherche pour retrouver une personnalité, une organisation ou un lieu. Les filtres thématiques facilitent la lecture des titres et résumés, sans établir d’appartenance politique.
3. Recherchez **Valastor** en vue générale, toutes zones. L’événement du 30 juin 567 est suivi de deux périodes de diffusion, en octobre dans l’Hégémonie et en novembre dans la Ligue. **Azuria** montre deux versions d’un même incident. **Arbitrages** explique les divergences retenues.
4. Cliquez sur un repère lié pour lire une autre fiche, même hors du filtre. Les envois privés déjà consignés indiquent le texte et les destinataires. Ils ne prouvent pas la lecture du message. La frise ne diffuse rien. Revenez à **Catalogue et imports** pour retrouver la sélection de notes.

[![Frise · Recherche de Valastor toutes zones confondues, fait du 30 juin et périodes de diffusion.](docs/340-frise.jpg)](docs/340-frise.jpg)

### Utiliser un deuxième écran

1. Cliquez sur **Détacher** à droite de **+1 j**. Si aucune fenêtre ne s’ouvre, autorisez les fenêtres contextuelles pour votre instance Foundry et réessayez.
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

**Importer** ignore les notes déjà reconnues. **Actualiser** et **Retirer** ciblent uniquement les notes créées et identifiées par la nouvelle version. Le module protège les notes modifiées, les doublons ambigus et les journaux à plusieurs pages. Le retrait est définitif dans Calendaria. Les échéances personnelles restent séparées. Fermer la fenêtre suspend un import après la note en cours.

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
<summary>Voir l’aperçu privé du numéro d’octobre 567 avant envoi (informations réservées au MJ)</summary>

[![Aperçu privé du MJ · Une seule rumeur sélectionnée et Gamemaster comme seul destinataire avant envoi.](docs/340-gazette.jpg)](docs/340-gazette.jpg)

</details>

#### Suivre un équipage au fil des escales

1. Dans le bandeau **Zone ou escale**, choisissez une zone. Ouvrez **Dépêches → Groupes et escales · réglages MJ**.
2. Saisissez un nom de groupe permanent et, si vous le souhaitez, une escale. Choisissez la zone et cochez les comptes concernés. Cliquez sur **Enregistrer le groupe**.
3. Pour passer de Nazca à Horn, sélectionnez ce groupe dans le bandeau. Modifiez le port et la zone puis enregistrez. Le canal revient à **Secret · MJ**. Vérifiez le texte et les destinataires avant un nouvel envoi.
4. Consultez **Historique MJ**. Les envois antérieurs gardent leur libellé d’origine. Un changement de nom conserve le lien avec le groupe. Le bandeau des autres MJ connectés se met à jour à la réception du registre. Choisir une zone à la place du groupe permet de créer un équipage distinct.

[![Réglages du groupe et de son escale courante dans Dépêches.](docs/350-groupes.jpg)](docs/350-groupes.jpg)

Les brouillons des dépêches restent en mémoire par zone, escale et sujet jusqu’à la fermeture du tableau. Cliquez sur **Rétablir le texte** pour abandonner la modification. Les textes modifiés restent propres à la dépêche individuelle. La Gazette utilise les textes documentaires d’origine.

**Séance → Vue joueur · textes transmis** conserve le filtre du groupe sélectionné et reconstitue les textes transmis à un compte depuis le registre. La vue ne reproduit ni les messages retirés du registre, ni les communications manuelles. Elle ne confirme pas la lecture du chat.

**Historique MJ** garde les textes transmis, le lieu, les destinataires et la date. Un avertissement précède un nouvel envoi aux mêmes joueurs. **Marquer comme erreur** rectifie le registre sans effacer le chat. Conservez le compendium du monde **Registre Polaris** et son journal **Polaris · Registre du MJ**. Ne les partagez pas avec les joueurs et évitez toute modification manuelle. Les anciens envois manuels ne peuvent pas être reconstruits.

### Rappels tirés des ouvrages

Dans **Échéances**, choisissez un sujet et un intitulé éventuels. Ouvrez **Modèles des ouvrages**. Vérifiez la référence, les conditions et le rythme avant de cliquer sur **Activer le rappel**. **Depuis maintenant** ajoute un intervalle au temps courant. **Première échéance à la date saisie** utilise le prochain rendez-vous indiqué par le MJ. Les suivis sont conservés dans le registre privé du monde et utilisent l’heure de Calendaria sans créer une série de notes. Le bouton **Ajouter à Calendaria** conserve sa fonction de création de note indépendante.

| Modèle | Rythme |
| --- | --- |
| Séjour ordinaire en Hégémonie, demande de concession dans la Ligue | 15 jours en général, délai indicatif de 6 à 24 semaines |
| Caserne d’Équinoxe, accès protégés d’Ariane, mineurs de l’Union | 6 heures, 3 jours, 2 semaines |
| Enchères de la Ligue, vote du Parlement corallien, permis spécial hégémonien | Mensuel, annuel, annuel |
| Armure hydratante, blessures à risque par localisation, cyborg, tenue Véloce | 48 heures, 2 jours, 6 mois, 1 jour |
| Cerbère, marché de Murmures | Compte à rebours unique de 10 minutes, ouverture habituelle à 10 h |

Après confirmation de l’avance ou du bilan, les MJ voient les alertes dans le chat. Le message indique le modèle et la date. Consultez le tableau pour retrouver vos intitulés personnalisés. **Pause** suspend les rappels. **Reprendre** conserve le rythme et ignore le temps écoulé pendant la pause. **Terminer** arrête le suivi. En fin de mois, un quantième absent est ramené au dernier jour valide avant de retrouver son rang initial. Les sauts de temps regroupent les rappels. Un retour en arrière ne répète pas ceux déjà traités. Les personnages, leurs ressources et leurs jets ne sont jamais modifiés.

Dans **Séance**, comparez les nouvelles locales du mois et les prochaines échéances. Dans **Atlas**, choisissez une fiche et vérifiez le texte et les destinataires dans la prévisualisation.

### Informations des joueurs

Le canal initial est **Secret · MJ**. **Confidentiel** cible les comptes cochés. **Origine** utilise le pays d’origine du personnage affecté au compte, avec correspondance du libellé. Les MJ reçoivent aussi les envois ciblés. Sans destinataire valide, l’envoi est annulé. **Public** concerne toute la table. Relisez le message et les destinataires avant confirmation, notamment si vous partagez un événement historique.

**Attention aux secrets de campagne.** Dans Foundry 14.371 et Calendaria 1.5.0, les clients joueurs peuvent recevoir le contenu brut des chuchotements et des notes secrètes, même quand leur interface ne les affiche pas. Cette limite vaut aussi pour les gazettes et les alertes du chat. Utilisez des libellés neutres et vérifiez le texte avant envoi. Les fichiers installés et le dépôt public contiennent les résumés historiques et révèlent des éléments de *Domination*. Pour les secrets de campagne qui doivent rester exclusivement sur la machine du MJ, utilisez un support local séparé.

### Horloge et rappels

Utilisez le **HUD**, **MiniCal** ou **Time Keeper** de Calendaria pour suivre le temps. L’horloge flottante Polaris a été retirée. Les anciens réglages individuels restent inutilisés. Dans **Séance**, le MJ retrouve la prochaine relève et le rythme de la communauté si ces fonctions sont configurées.

Utilisez **+1 h** ou **+1 j** dans Polaris pour confirmer une avance jouée. L’aperçu porte sur les événements et les échéances reconnus par Polaris. Calendaria garde la main sur les rappels natifs de ses notes. Le MJ principal 3DS:ATLAS est responsable des opérations Polaris. En l’absence de cette fonction, le MJ actif Foundry prend le relais.

Après une avance externe qui franchit un suivi ou une dépêche surveillée, ouvrez le tableau du MJ principal. Choisissez **Traiter le bilan** pour envoyer et enregistrer les alertes, ou **Ignorer** pour une correction silencieuse. Les sauts externes ne déclenchent plus seuls ces alertes. Le bilan reste dans la session courante. Vérifiez-le avant une déconnexion, une nouvelle avance ou un changement de MJ. Un retour en arrière écarte le bilan en attente. Il ne réactive pas les alertes déjà traitées.

Ces deux commandes affichent les changements datés de la zone sélectionnée et les rappels du monde entier. Pour inclure toutes les régions, choisissez **Toutes les zones**. Vérifiez les occurrences multiples avant de confirmer. Une heure modifiée pendant la confirmation exige une nouvelle lecture. Seule la confirmation transmet l’avance à Calendaria pour toute la table.

Le MJ peut choisir le rythme d’une station, d’une grande cité, d’Équinoxe, de ses ambassades ou de la capitale du Corail. Renseignez les horaires de campagne pour les profils avec alternance. Le module ne modifie aucun éclairage de scène.

La **veille automatique** est facultative. Lors d’une avance confirmée dans Polaris ou du traitement du bilan, les MJ reçoivent les nouvelles dont le jour de diffusion est explicite. Le contrôle des doublons consulte le registre MJ et les anciens messages encore présents. Une rumeur datée seulement au mois reste au choix du MJ. Le chat des joueurs n’affiche aucune diffusion automatique.

### Personnages, véhicules et stations

Le module lit les fiches du monde et reconnaît les scènes marquées par Polaris Station. Une date de naissance exacte saisie par le MJ permet de calculer l’âge sans modifier la fiche. Une échéance de voyage peut associer le véhicule et une scène de destination.

Le MJ indique les durées. Le module ne change ni stocks, ni santé, ni expérience, ni règles de combat. Modifiez une échéance depuis sa note Calendaria.

### Versions anciennes

- **Depuis la 0.3.0** — Les données et l’identifiant du calendrier sont inchangés. Conservez vos notes et vos fêtes. Aucun nouvel import n’est nécessaire.
- **Depuis la 0.2.0** — Gardez le calendrier existant. Les six notes d’origine conservent leurs titres et leurs dates. Si elles sont intactes, un import historique complet ajoute 106 notes. Les notes déjà présentes ne sont pas réécrites.
- **Depuis la 0.1.1** — L’ancien ZIP contenait une définition JSON avec six événements dans les fêtes. Le nouveau calendrier utilise l’identifiant `custom-polaris` et crée les événements comme notes ponctuelles. Conservez une copie de votre calendrier. Si vous avez déjà importé les anciennes fêtes dans le calendrier cible, vérifiez-les avant l’import des six dates. Les anciennes fêtes ne sont ni supprimées ni converties automatiquement.

## Journal des modifications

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
