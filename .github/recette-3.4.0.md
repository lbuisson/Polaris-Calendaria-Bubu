# Recette de Polaris-Calendaria-Bubu 3.4.0

28 décembre 2026 · Foundry VTT 14.371 · Calendaria 1.5.0 · 3DS:ATLAS 1.8.1 · système minimal et monde de test isolés.

## Passage depuis la 3.3.0

Le MJ a enregistré un voyage de test en 3.3.0 le 19 octobre 567 à 8 h, avec un départ réel, une observation et un avertissement pour le sud de Horn. Après arrêt de l’instance, le paquet local 3.4.0 a remplacé la 3.3.0. Le monde de test a redémarré avec ses données.

| Contrôle en jeu | Résultat |
| --- | --- |
| Journal du MJ | Ouverture automatique de la version 3.4.0, lien vers le tag correspondant, aucune nouvelle ouverture automatique au rechargement. Relecture réussie. |
| Carnet | Après initialisation de Calendaria, le MJ retrouve la traversée, l’observation, l’alerte et les commandes de poursuite. |
| Échéances | Les deux calculateurs nautiques ont disparu. Une durée de 150 minutes à partir de 8 h donne 10 h 30. Le registre reste identique. |
| Compte joueur distinct | Aucune fenêtre du MJ. Le registre est invisible dans l’interface avec des droits à zéro. Le client reçoit toutefois le texte de l’observation témoin. Ne pas y conserver de données sensibles. |

Le premier contrôle du calendrier a précédé la fin de son chargement. Le contrôle a réussi en attendant la disponibilité du calendrier actif. Le scénario de test a été corrigé pour tenir compte de cette initialisation asynchrone.

Les sessions MJ et joueur ont été ouvertes successivement. L’essai couvre le remplacement local du paquet. Le téléchargement par l’installateur public, les deux écrans physiques et une campagne Polaris complète ne font pas partie de cette recette. Après l’essai, la documentation et le texte du journal ont été complétés avec la limite de confidentialité observée. Le code fonctionnel reste identique.

## Contrôles automatisés

Les tests du dépôt couvrent aussi le cas du monde sans carnet, les voyages archivés, un véhicule absent, l’annulation de la reprise d’une échéance, les droits et les conflits de saisie. Le test d’échec volontaire du journal produit le message « Fenêtre non affichée » avant la seconde tentative réussie.
