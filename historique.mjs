// Généré depuis le README par .github/journal.py --export.
export const versions = [
  {
    "version": "3.8.91",
    "date": "1er janvier 2027",
    "paragraphs": [
      "**Corrections** — Les confirmations d’import et de création d’échéance précisent les limites du masquage des notes dans Calendaria. Les envois privés de Polaris gardent leurs propres contrôles de destinataires.",
      "**Pour le MJ** — Vérifiez les intitulés et les noms liés avant de confirmer. Si une information doit rester confidentielle, consultez-la sans l’importer. Annuler conserve la sélection ou la saisie.",
      "**Migration** — Aucune transformation des notes existantes. Aucun réimport. Préversion réservée à une instance isolée.",
      "**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Vérification sur Calendaria 1.5.2. Aucun changement de dépendance."
    ]
  },
  {
    "version": "3.8.90",
    "date": "1er janvier 2027",
    "paragraphs": [
      "**Améliorations** — Préversion locale. Séance met les faits du jour et les prochains rappels en premier. Les informations mensuelles, les filtres détaillés et le formulaire de création se déplient à la demande. Les cinq onglets sont accessibles au clavier.",
      "**Corrections** — Changer de fiche Atlas ou de période de gazette rétablit le canal Secret · MJ. Modifier la sélection du catalogue rétablit l’import des nouvelles notes. Les commandes d’import disparaissent quand le MJ perd la main. Le retour depuis un ancien carnet ignore les mises à jour d’un formulaire déjà remplacé.",
      "**Pour le MJ** — Ouvrez Avancer… pour préparer un saut de temps. Dans Chronologie, consultez librement les fiches. Pour préparer un import, choisissez une catégorie puis cochez les lignes. Ouvrez Nouvelle échéance pour créer un rappel.",
      "**Migration** — Aucun réimport. Les notes, le registre et le carnet existant sont conservés. Réservez ce ZIP à une instance isolée.",
      "**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Contrôles automatisés avec le moteur 1.5.2. Aucune dépendance à Voyages."
    ]
  },
  {
    "version": "3.8.2",
    "date": "30 décembre 2026",
    "paragraphs": [
      "**Corrections** — Lorsqu’une dépêche ou une gazette arrivait dans le chat sans être enregistrée, le MJ pouvait la renvoyer sans avertissement. La tentative est maintenant conservée avant transmission. Le canal revient sur Secret · MJ après un incident.",
      "**Confidentialité** — Les envois privés de Dépêches, Gazette et Atlas utilisent une référence neutre dans le chat. Seuls les destinataires autorisés peuvent demander le texte au MJ connecté. Si nécessaire, utilisez Réessayer. Les anciens messages ne sont pas modifiés.",
      "**Pour le MJ** — Dans Séance, ouvrez Envoi à vérifier. Comparez le texte et les destinataires avec le chat, puis confirmez l’envoi ou abandonnez la tentative. Aucune retransmission automatique. En cas de doute, laissez la décision au prochain MJ principal.",
      "**Migration** — Gardez le calendrier, le registre, les suivis et les notes. Aucun réimport. Les envois interrompus avant la 3.8.2 ne peuvent pas être reconstitués.",
      "**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Aucune dépendance supplémentaire."
    ]
  },
  {
    "version": "3.8.1",
    "date": "30 décembre 2026",
    "paragraphs": [
      "**Corrections** — Les fenêtres de nouveautés du calendrier et du Septième Bol pouvaient rester bloquées lorsque les Dés étaient actifs avec Station ou le Septième Bol. Le calendrier attend aussi la fermeture du journal de secours de Station. La relecture du journal du scénario est à nouveau possible.",
      "**Pour le MJ** — À l’ouverture du monde, fermez chaque journal pour lire le suivant. Les nouveautés encore en attente s’affichent sans réinitialiser les versions déjà lues. Vous pouvez les relire dans les paramètres de chaque module.",
      "**Migration** — Aucune manipulation ni réimport. Le calendrier, l’heure du monde, les notes et les suivis sont conservés.",
      "**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Les Dés, Station et le Septième Bol restent facultatifs."
    ]
  },
  {
    "version": "3.8.0",
    "date": "30 décembre 2026",
    "paragraphs": [
      "**Nouveautés** — Jour joué et jour consulté restent distincts. La frise distingue les faits des diffusions régionales et signale les nouvelles connues seulement au mois. Les envois consignés sont consultables par groupe. La Chronique de Calendaria peut cibler un personnage, un véhicule ou un pont de station disponible.",
      "**Pour le MJ** — Ouvrez Chronologie → Consulter une date ou utilisez l’ancre Polaris dans le grand calendrier. Choisissez la date, la zone et le contenu. « Revenir au jour joué » replace la consultation sur la date actuelle. La consultation ne transmet rien aux joueurs.",
      "**Migration** — Gardez le calendrier, le registre, les suivis et les notes. Aucun réimport et aucune dépendance supplémentaire. Depuis une version antérieure à 3.7.0, terminez les bilans en attente avant mise à jour.",
      "**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Moteurs contrôlés en 1.4.13 et 1.5.0."
    ]
  },
  {
    "version": "3.7.2",
    "date": "30 décembre 2026",
    "paragraphs": [
      "**Améliorations** — Les alertes de suivi et les dépêches automatiques sont consultables dans Séance sans créer de message de chat. Les bilans précédents restent disponibles. Les partages volontaires et les rappels natifs de Calendaria gardent leur fonctionnement.",
      "**Corrections** — Une seule écriture enregistre le bilan et ses alertes. Le journal de version attend aussi la file commune utilisée par Station.",
      "**Pour le MJ** — Ouvrez Séance puis Alertes MJ après une ellipse. Utilisez des titres neutres pour les notes et les chuchotements, dont les données peuvent parvenir aux clients joueurs.",
      "**Migration** — Gardez le registre et les notes. Aucun réimport. Les anciens messages restent dans le chat. Avant de quitter une version antérieure à 3.7.0, terminez les bilans en attente.",
      "**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Moteurs contrôlés en 1.4.13 et 1.5.0."
    ]
  },
  {
    "version": "3.7.1",
    "date": "30 décembre 2026",
    "paragraphs": [
      "**Corrections** — Un retour partiel en arrière conserve les alertes toujours pertinentes. Un suivi modifié pendant la confirmation exige une nouvelle lecture. Après une interruption, le bilan distingue les quarts écoulés du préavis du quart suivant.",
      "**Pour le MJ** — Dans Séance, vérifiez la période corrigée. Si vous lisez « Envoi à vérifier », contrôlez les alertes avant de clore. Aucun renvoi automatique.",
      "**Migration** — Depuis la 3.7.0, gardez le registre et les notes, sans réimportation. Depuis la 3.6.1 ou une version antérieure, traitez les bilans encore en attente avant de quitter la partie.",
      "**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Moteurs contrôlés en 1.4.13 et 1.5.0."
    ]
  },
  {
    "version": "3.7.0",
    "date": "29 décembre 2026",
    "paragraphs": [
      "**Nouveautés** — Avant une avance, le tableau classe les notes Calendaria, les échéances Polaris et les changements de période par ordre chronologique. Les bilans des avances externes restent disponibles après reconnexion ou changement de MJ.",
      "**Pour le MJ** — Consultez Séance. Le MJ principal traite les alertes ou ignore une correction. Si la mention Envoi à vérifier apparaît, relisez le chat et les suivis avant de clore sans renvoi. Les effets du système déjà appliqués restent en place.",
      "**Migration** — Aucune réimportation. Traitez le bilan éventuel de la 3.6.1 avant de quitter le monde. Seuls les nouveaux bilans sont enregistrés durablement. Conservez les notes et le registre existants.",
      "**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Moteurs contrôlés en 1.4.13 et 1.5.0. Si une récurrence ne peut pas être lue, vérifiez-la dans la Chronique."
    ]
  },
  {
    "version": "3.6.1",
    "date": "29 décembre 2026",
    "paragraphs": [
      "**Corrections** — Les filtres des échéances suivent les liens actuels de la note Calendaria, même après retrait d’un navire ou d’un pont. Une avance demande une nouvelle confirmation si les rappels de la période ont changé.",
      "**Pour le MJ** — Dans Séance, ouvrez Aujourd’hui et demain dans Calendaria pour consulter la Chronique. Si la création d’une note est interrompue après son enregistrement, vérifiez la note existante avant de réessayer.",
      "**Migration** — Aucune réimportation. Conservez les notes et le registre. Les anciens liens restent disponibles si Calendaria ne fournit aucune liste de sujets.",
      "**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Contrôles sur les moteurs 1.4.13 et 1.5.0."
    ]
  },
  {
    "version": "3.6.0",
    "date": "29 décembre 2026",
    "paragraphs": [
      "**Améliorations** — Le catalogue précise les références et les dates déduites. La prévisualisation sépare les opérations prévues, les notes reconnues, les protections et les conflits. Les fêtes natives de même nom au même jour sont ignorées à la création.",
      "**Pour le MJ** — Dans Chronologie, vérifiez les rapprochements proposés avant de confirmer. Dans Échéances, les nouveaux suivis associés à un équipage suivent ses changements de nom et d’escale. Le nom initial reste consultable.",
      "**Migration** — Aucune réimportation. Conservez le calendrier et le registre. Pour un ancien suivi sans lien, choisissez l’équipage dans Modèles des ouvrages, puis utilisez Relier au groupe choisi. Les trois repères d’Iter Horribilis II restent facultatifs et consultables sans import. L’année 563 date la mutation de Werner Wernher.",
      "**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Vérifications des moteurs 1.4.13 et 1.5.0. Les rapprochements de fêtes portent sur la date de départ. Vérifiez les fêtes mobiles séparément."
    ]
  },
  {
    "version": "3.5.0",
    "date": "29 décembre 2026",
    "paragraphs": [
      "**Nouveautés** — Séance présente les prochains repères du mois, les dates imprécises et le rythme de la communauté. Voir ce jour dans Calendaria ouvre la date jouée. Un raccourci facultatif ouvre le tableau du MJ.",
      "**Corrections** — Les rappels et les aperçus suivent la règle en vigueur dans Calendaria. Les groupes conservent leur historique après un changement de nom ou d’escale.",
      "**Pour le MJ** — Utilisez les horloges natives de Calendaria. Le résumé en double, le tirage aléatoire de l’Atlas et la saisie libre du carnet ont été retirés. Les anciens voyages restent consultables et peuvent être terminés. Les chuchotements et les notes secrètes peuvent rester accessibles dans les données des clients joueurs.",
      "**Migration** — Sauvegardez le monde. Aucune réimportation des notes. Si le bandeau Ancien registre apparaît, déconnectez les joueurs puis utilisez Reprendre le registre avec le MJ principal et rechargez les sessions. Renseignez les escales lors de la prochaine modification des groupes.",
      "**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Polaris-Voyages-Bubu reste facultatif. Report manuel des arrivées."
    ]
  },
  {
    "version": "3.4.1",
    "date": "29 décembre 2026",
    "paragraphs": [
      "**Corrections** — Une correction de date externe ne clôt plus automatiquement un suivi Polaris. Le MJ principal de Calendaria traite les alertes. Les imports revérifient les notes avant écriture et signalent les conflits. Le registre est écrit sans diffuser son contenu aux clients joueurs.",
      "**Pour le MJ** — Depuis le tableau, choisissez Traiter le bilan ou Ignorer après un changement d’heure externe. Les avances confirmées dans Polaris conservent leurs alertes. Le bilan en attente est limité à la session en cours. Les alertes du chat omettent les intitulés personnalisés. Un client joueur peut recevoir les textes des chuchotements et des notes secrètes même si son interface les masque.",
      "**Migration** — Sauvegardez le monde et déconnectez les joueurs. Si le tableau le propose, utilisez Reprendre le registre puis rechargez les sessions. La reprise vérifie la copie dans le compendium réservé aux MJ avant de retirer les listes de l’ancien journal. Aucune réimportation des notes. Les données déjà reçues par les joueurs ne peuvent pas être rappelées.",
      "**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Polaris-Voyages-Bubu reste facultatif."
    ]
  },
  {
    "version": "3.4.0",
    "date": "28 décembre 2026",
    "paragraphs": [
      "**Améliorations** — Dans Échéances, le calcul nautique rapide et le planificateur par étapes ont été retirés. Les nouveaux voyages se programment comme des échéances, sans créer de carnet. Les mondes sans voyage enregistré ouvrent directement le formulaire des notes et rappels.",
      "**Pour le MJ** — Choisissez Voyage, puis indiquez une date d’arrivée ou une durée depuis maintenant. Depuis un ancien carnet, utilisez Préparer l’échéance d’arrivée pour reprendre un horaire prévu.",
      "**Migration** — Sauvegardez le monde puis utilisez les flèches de mise à jour dans Modules. Depuis la 3.3.0, gardez le registre privé. Les voyages existants restent consultables et les traversées ouvertes peuvent être terminées. Aucune réimportation, conversion ou suppression de données.",
      "**Compatibilité** — Foundry VTT 14, 3DS:ATLAS et Calendaria 1.4.13 minimum. Polaris-Voyages-Bubu reste facultatif. Reportez manuellement les horaires calculés, sans transfert automatique.",
      "**Limite connue** — Le carnet est masqué dans l’interface des joueurs. Leur client peut néanmoins recevoir le texte des observations. Gardez les informations sensibles hors du registre."
    ]
  },
  {
    "version": "3.3.0",
    "date": "28 décembre 2026",
    "paragraphs": [
      "**Nouveautés** — Planifiez un voyage par étapes. Le calcul distingue navigation et arrêts, signale les périodes historiques des secteurs déclarés et permet de tenir un carnet privé des traversées.",
      "**Pour le MJ** — Dans Échéances → Itinéraires, indiquez le port de départ, chaque destination, les milles et les nœuds. Vérifiez les alertes et choisissez entre la préparation d’une note et l’enregistrement au carnet.",
      "**Migration** — Sauvegardez le monde, puis actualisez le module depuis Foundry. Les notes, le registre privé et le calendrier existants restent en place sans réimportation.",
      "**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS. Les contrôles portent sur les moteurs Calendaria 1.4.13 et 1.5.0."
    ]
  },
  {
    "version": "3.2.0",
    "date": "28 décembre 2026",
    "paragraphs": [
      "**Nouveautés** — La frise privée rapproche les faits, les versions officielles, les rumeurs et les envois enregistrés. Comparez les dates de circulation sans attribuer de jour fictif aux nouvelles du mois.",
      "**Pour le MJ** — Dans Chronologie → Frise et dossiers, recherchez Valastor ou Azuria. Utilisez les repères liés pour parcourir un dossier. Revenez dans Catalogue et imports pour gérer les notes.",
      "**Migration** — Sauvegardez le monde, puis actualisez le module depuis Foundry. Les notes, le registre privé et le calendrier existants restent en place sans réimportation.",
      "**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS. Les contrôles portent sur les moteurs Calendaria 1.4.13 et 1.5.0."
    ]
  },
  {
    "version": "3.1.0",
    "date": "28 décembre 2026",
    "paragraphs": [
      "**Nouveautés** — Deux nouveaux modèles portent le total à quatorze. Le permis de séjour ordinaire et la demande de concession distinguent une expiration d’un délai indicatif. Ajoutez un préavis, un groupe ou une escale et reportez les suivis compatibles.",
      "**Pour le MJ** — Ouvrez Échéances → Modèles des ouvrages. Vérifiez le départ et le préavis avant d’activer le suivi. Une prolongation reste une décision du MJ.",
      "**Migration** — Sauvegardez le monde, puis actualisez le module depuis Foundry. Les notes, le registre privé et le calendrier existants restent en place sans réimportation.",
      "**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS. Les contrôles portent sur les moteurs Calendaria 1.4.13 et 1.5.0."
    ]
  },
  {
    "version": "3.0.0",
    "date": "27 décembre 2026",
    "paragraphs": [
      "**Nouveautés** — Le tableau de bord réunit Séance, Chronologie, Dépêches, Échéances et Atlas. Consultez les sources à côté des événements, prévisualisez les envois et vérifiez les rappels concernés avant de faire avancer le temps.",
      "**Pour le MJ** — Dans les paramètres du module, ouvrez le tableau de bord. Cliquez sur Détacher pour le déplacer sur un deuxième écran, puis sur Rattacher pour revenir dans Foundry. Autorisez les fenêtres contextuelles du site si nécessaire. Dans Séance, la vue joueur récapitule les transmissions enregistrées pour le compte choisi.",
      "**Pour les joueurs** — Activez l’horloge flottante dans vos paramètres. Déplacez-la ou réduisez-la selon la place disponible. Le module mémorise vos réglages.",
      "**Corrections** — L’horloge réapparaît dès que Calendaria est prêt. Après chaque transmission, le canal redevient privé et la sélection des destinataires individuels est effacée. Les journaux du calendrier et des dés Polaris 1.2.2 s’affichent à tour de rôle.",
      "**Migration** — Sauvegardez le monde puis utilisez les flèches de mise à jour dans Modules. Depuis la 2.3.1 ou la RC.1 (2.99.5), gardez le calendrier, les notes et les échéances sans réimportation.",
      "**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS requis. Interface testée avec Foundry 14.371, Calendaria 1.5.0 et 3DS:ATLAS 1.8.1."
    ]
  },
  {
    "version": "2.3.1",
    "date": "27 décembre 2026",
    "paragraphs": [
      "**Corrections** — Le journal s’ouvre au lancement du monde pour chaque MJ, une fois par version. La première ouverture présente aussi les nouveautés de la 2.3.0.",
      "**Pour le MJ** — Retrouvez la fenêtre dans **Paramètres de la partie → Polaris-Calendaria-Bubu → Journal des modifications**. Les notes sont incluses dans le module et restent lisibles hors ligne.",
      "**Migration** — Depuis la 2.3.0, aucune réimportation. Vos notes, vos rappels et votre registre sont conservés.",
      "**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS. Manifeste de mise à jour inchangé."
    ]
  },
  {
    "version": "2.3.0",
    "date": "27 décembre 2026",
    "paragraphs": [
      "**Nouveautés** — Douze modèles de rappels privés couvrent les relèves, les accès, les soins, les équipements, les échéances administratives et deux situations de scénario. Les sauts de temps regroupent les occurrences. Les rappels peuvent être terminés et les cycles mis en pause.",
      "**Améliorations** — 31 fêtes gagnent un usage documenté. La préparation MJ réunit nouvelles du mois et prochaines échéances. La vue locale distingue la réouverture d’Oursa de la révolte. Les deux guides Foundry donnent accès au journal de la version installée.",
      "**Pour le MJ** — Dans Échéances, ouvrez Modèles des ouvrages, choisissez le sujet et le départ, puis confirmez. Les alertes utilisent le temps du monde et restent réservées aux MJ.",
      "**Migration** — Depuis la 2.0.0 ou une version 2.x ultérieure, conservez vos notes et vos échéances. Aucun nouvel import requis. Les rappels sont facultatifs. Gardez le registre créé en 2.2.0.",
      "**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS. Moteur de Calendaria 1.5.0 contrôlé. Manifeste stable inchangé."
    ]
  },
  {
    "version": "2.2.0",
    "date": "27 décembre 2026",
    "paragraphs": [
      "**Nouveautés** — 45 dépêches au total. Treize sujets du circuit de la Ligue, une rumeur polarienne et deux versions de l’explosion d’Azuria rejoignent le catalogue. Groupes, escales, circulation régionale et historique des envois sont disponibles dans Dépêches et Gazette.",
      "**Pour le MJ** — Enregistrez le nom, la zone et les membres d’une escale. Vérifiez le canal et les destinataires dans l’aperçu. Le choix Origine reste indépendant de l’escale.",
      "**Migration** — Depuis la 2.0.0 ou une version 2.x ultérieure, conservez vos notes et vos échéances. Aucun nouvel import requis. Le registre privé est créé à la première utilisation.",
      "**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS. Moteur de Calendaria 1.5.0 contrôlé. Manifeste stable inchangé."
    ]
  },
  {
    "version": "2.1.0",
    "date": "27 décembre 2026",
    "paragraphs": [
      "**Corrections** — Les filtres appliquent les bornes des fêtes et distinguent mieux le lieu de la source. Les nouvelles mensuelles attendent le choix du MJ. Les fêtes secrètes d’Amazonia sont masquées dans les sélections partageables.",
      "**Nouveautés** — Klan et Béring rejoignent la chronologie. La vue locale présente le contexte du mois, dont la réouverture d’Oursa.",
      "**Pour le MJ** — Dans Fêtes et navigation, choisissez En cours dans la partie. Utilisez les cases de confirmation pour autoriser une révélation.",
      "**Migration** — Depuis la 2.0.0 ou une version 2.x ultérieure, conservez vos notes et vos échéances. Aucun nouvel import requis.",
      "**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et 3DS:ATLAS. Moteur de Calendaria 1.5.0 contrôlé. Manifeste stable inchangé."
    ]
  },
  {
    "version": "2.0.1",
    "date": "26 décembre 2026",
    "paragraphs": [
      "**Nouveautés** — Deux guides sont disponibles pour le MJ dans **Roue dentée → Paramètres de la partie → Polaris-Calendaria-Bubu**. Ils affichent les versions installées, l’état du calendrier et la date lorsqu’il est actif.",
      "**Pour le MJ** — Choisissez **Première installation** ou **Mise à jour**. Depuis le guide, accédez directement à la chronologie ou aux paramètres de Calendaria. Le bouton **Vérifier à nouveau** actualise le diagnostic sans modifier vos notes.",
      "**Migration** — Depuis la 2.0.0, gardez le calendrier, les notes et les échéances. Aucun nouvel import n’est nécessaire. Depuis la 1.0.x, prévisualisez **Compléter les périodes 1.0.x** pour ajouter les dates de fin aux cinq périodes concernées.",
      "**Compatibilité** — Foundry VTT 14, Calendaria 1.4.13 minimum et sa dépendance 3DS:ATLAS. Les identifiants du module et du calendrier restent inchangés."
    ]
  },
  {
    "version": "2.0.0",
    "date": "26 décembre 2026",
    "paragraphs": [
      "- Le MJ peut associer les échéances aux fiches des personnages, aux véhicules et aux ponts de station.\n- Les périodes historiques couvrent les jours de début et de fin. La chronologie distingue 107 journées et 5 périodes parmi les 112 entrées datées."
    ]
  },
  {
    "version": "1.5.0",
    "date": "26 décembre 2026",
    "paragraphs": [
      "- Préparation d’une gazette avec les rubriques choisies par le MJ et ajout d’une horloge synchronisée avec Calendaria."
    ]
  },
  {
    "version": "1.4.0",
    "date": "26 décembre 2026",
    "paragraphs": [
      "- Planification des échéances et des anniversaires dans Calendaria."
    ]
  },
  {
    "version": "1.3.0",
    "date": "26 décembre 2026",
    "paragraphs": [
      "- Consultation des fêtes de six nations et des conditions marines documentées dans les ouvrages de Polaris."
    ]
  },
  {
    "version": "1.2.0",
    "date": "26 décembre 2026",
    "paragraphs": [
      "- Les dépêches distinguent la date du fait, sa diffusion et les destinataires choisis par le MJ."
    ]
  },
  {
    "version": "1.1.0",
    "date": "26 décembre 2026",
    "paragraphs": [
      "- Prise en charge des périodes historiques et des imports sélectifs. Les notes modifiées sont protégées."
    ]
  },
  {
    "version": "1.0.1",
    "date": "26 décembre 2026",
    "paragraphs": [
      "- Le module prend le nom **Polaris-Calendaria-Bubu**. Les archives installables sont distribuées avec les publications GitHub."
    ]
  },
  {
    "version": "1.0.0",
    "date": "22 décembre 2026",
    "paragraphs": [
      "- Première version stable. Le MJ peut rechercher parmi 391 entrées et importer séparément les dates historiques et les fêtes annuelles."
    ]
  },
  {
    "version": "0.3.0",
    "date": "20 décembre 2026",
    "paragraphs": [
      "- Extension de la chronologie aux suppléments avec 112 dates précises et 58 fêtes nationales."
    ]
  },
  {
    "version": "0.2.0",
    "date": "20 décembre 2026",
    "paragraphs": [
      "- Le calendrier propose 102 repères chronologiques et six notes historiques."
    ]
  }
];
