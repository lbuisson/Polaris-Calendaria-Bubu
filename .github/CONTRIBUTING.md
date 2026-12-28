# Publier une version de Polaris-Calendaria-Bubu

1. Mettre à jour la version, les liens de téléchargement et de journal dans `module.json`. Garder l’identifiant et le manifeste stable. L’adresse de `changelog` se termine par `/releases/tag/vX.Y.Z`.
2. Dans `README.md`, actualiser le titre, la date, le lien des notes et les exemples de mise à jour. Ajouter la nouvelle entrée en tête de **Journal des modifications** avant de créer le ZIP. Conserver les entrées précédentes, les badges et les crédits.
3. Décrire seulement les changements vérifiés. Utiliser **Nouveautés**, **Améliorations** ou **Corrections** selon la version. Indiquer explicitement si la mise à jour demande une intervention sur les notes.
4. Générer les notes embarquées depuis le README avec `python3 -B .github/journal.py --export`. Le contrôle du paquet refuse une version désynchronisée. Exécuter `python3 -B .github/test_journal.py` puis `python3 -B .github/journal.py` pour prévisualiser le texte. Exécuter les autres tests du README. Exclure les dossiers `.github` et `tests` de la distribution.
5. Publier sur GitHub la version stable avec le manifeste contrôlé à l’identique et le ZIP officiel. Les instructions propres à la publication peuvent être ajoutées en dehors des marqueurs du journal.
6. Contrôler le résultat dans [Actions](https://github.com/lbuisson/Polaris-Calendaria-Bubu/actions/workflows/journal.yml). Si un outil de publication ne déclenche pas l’événement, utiliser **Run workflow** sur **main**. Vérifier la fiche de la version et le lien du manifeste. Le traitement ne change que le texte de la dernière publication stable correspondante.

## Modèle à renseigner dans le README

```markdown
### X.Y.Z · jour mois année

**Nouveautés** — Changements visibles en partie.

**Pour le MJ** — Où trouver la fonction et comment la vérifier.

**Migration** — Version de départ et actions nécessaires ou absence de réimportation.

**Compatibilité** — Versions de Foundry VTT et de Calendaria, dépendances requises.
```

Avant de retirer une ancienne publication, appliquer la [procédure de statistiques](https://github.com/lbuisson/Github-Stats-Bubu/blob/main/MAINTENANCE.md).

Pour chaque version autorisée dans le fichier de livraison, le workflow Livraison Calendaria exécute la recette sur main, impose la version précédente, relit les fichiers du brouillon puis publie. Attendre la fin de chaque exécution avant d’avancer. Contrôler le journal et les deux fichiers. En cas de brouillon incomplet, le vérifier manuellement avant toute reprise. Pour une construction locale, utiliser `python3 -B .github/paquet.py ../livraison`.

## Versions de test locales

La série technique 2.99.x précède la 3.0.0 pour le comparateur de Foundry. Ces manifestes gardent l’URL stable, sans lien de livraison ni de publication fictive. Leur journal est embarqué et la synchronisation GitHub est bloquée. Ne pas publier ces ZIP sur le canal stable.

Avant la version publique, rétablir les liens de livraison et de journal versionnés, consolider les notes de développement dans le README et réexporter le journal. Refaire les contrôles du paquet et la recette en jeu avec deux comptes. Ajouter la correspondance avec la stable précédente dans livraison.yml pour chaque nouvelle version.
