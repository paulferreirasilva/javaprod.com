# javaprod.com

Site d'une page, publié avec GitHub Pages.

## Modifier les textes

1. Ouvrir [contenu.json](contenu.json) sur GitHub et cliquer sur le crayon.
2. Modifier les textes entre guillemets, puis valider avec « Commit changes ».
3. Le site se met à jour tout seul en une ou deux minutes. L'onglet Actions montre l'avancement.

Si une virgule ou un guillemet manque, la publication échoue et le site en ligne ne change pas.

- `references` : missions récentes, au format `{ "titre": "…", "texte": "…" }`. La rubrique reste masquée tant que la liste est vide.
- `telephone` et `linkedin` : affichés dans le bloc contact s'ils sont remplis.

## Modifier le design

Tout est dans `build.mjs`. Pour voir le résultat sur son ordinateur : `node build.mjs`, puis ouvrir `index.html`.
