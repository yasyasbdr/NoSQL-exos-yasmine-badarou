# Valkey — Exercice 3 : écrire et lire un Stream

**Énoncé** : ajouter deux événements `product.updated` (product:1 et product:2) dans `stream:events`,
puis lire le stream depuis `0-0` et afficher le résultat brut.

## Points d'attention

- `XADD` renvoie l'id généré (`<timestamp ms>-<séquence>`) : c'est le point de reprise de lecture.
- `0-0` = lire depuis le début, donc on récupère aussi ce qui a été écrit avant la lecture.
  C'est la différence clé avec Pub/Sub.
- Le stream est vidé au démarrage : il conserve tout, et `tsx --watch` relance le script à chaque sauvegarde.
- `console.dir(..., { depth: null })` affiche toute l'imbrication.

## Résultat attendu

```js
[
  {
    key: 'stream:events',
    value: {
      '1795980738880-0': [ [ 'type', 'product.updated' ], [ 'productId', 'product:1' ] ],
      '1795980738881-0': [ [ 'type', 'product.updated' ], [ 'productId', 'product:2' ] ]
    }
  }
]
```

> Avec GLIDE 2.5.1, les entrées sont un objet indexé par id, pas un tableau de `{ key, value }`
> comme dans le slide. Les ids changent à chaque exécution.

## Lancer

```bash
docker compose down -v   # repartir du seed
docker compose up
```
