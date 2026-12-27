# Recette de Polaris-Calendaria-Bubu 3.0.0

27 décembre 2026 · Foundry VTT 14.371 · Polaris 3.1 0.84.0 · Calendaria 1.5.0 · 3DS:ATLAS 1.8.1 · Dice So Nice 7.0.1 · Polaris-Dices-Bubu 1.2.2

## Essais en monde isolé

La commande de mise à jour individuelle de Foundry a installé la 3.0.0 depuis la 2.3.1. Le manifeste de test pointait vers un miroir local pour ne pas solliciter les téléchargements publics. Les 20 fichiers installés correspondent octet pour octet au ZIP de livraison, y compris le manifeste qui pointe vers GitHub.

| Parcours | Résultat observé |
| --- | --- |
| MJ ayant déjà lu les notes de la 2.3.1 | Le journal apparaît au lancement avec la 3.0.0 dépliée, 16 entrées et le lien vers v3.0.0. |
| Rechargement puis reconnexion | Aucune ouverture automatique supplémentaire. Le bouton Journal des modifications rouvre la fenêtre. |
| Deuxième MJ, deux journaux à lire | Le journal des dés apparaît seul. Sa fermeture ouvre celui du calendrier. |
| Joueur | Aucun des deux journaux ne s’ouvre. |
| Tableau de bord | Les cinq onglets sont présents. Détacher ouvre une fenêtre indépendante. Rattacher la referme et ramène le tableau dans le monde. |

Le journal d’erreurs du serveur de recette est vide. Le déplacement physique entre deux moniteurs de résolutions différentes reste un contrôle matériel. La consultation sans accès à GitHub repose sur les textes inclus dans le ZIP et a été testée en simulation sans réseau externe.

## Contrôles automatisés

Les 14 suites JavaScript et les 5 tests Python ont réussi. Ils couvrent notamment 124 233 dates avec Calendaria 1.5.0, les imports répétés, les destinataires, les échéances, le changement de version depuis la RC.1 (2.99.5), les versions sautées, le rendu du journal et la reprise après un échec d’affichage. Les 16 entrées du README correspondent à l’historique embarqué. La fiche de publication reprend la même entrée 3.0.0.

Les données historiques et le calendrier sont identiques à ceux de la 2.3.1. Entre la RC.1 et le paquet stable, seuls le README, le guide, le manifeste, le journal et son historique ont changé.
