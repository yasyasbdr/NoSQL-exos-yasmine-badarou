# Agrégations — Exercice 2 : chiffre d'affaires par catégorie

**Énoncé** : chiffre d'affaires par catégorie pour les commandes `paid`.

## Réponse

```ts
[
  { $match: { status: "paid" } },
  { $unwind: "$lines" },
  {
    $project: {
      categoryId: "$lines.categoryId",
      lineTotal: { $multiply: ["$lines.quantity", "$lines.unitPrice"] },
    },
  },
  { $group: { _id: "$categoryId", revenue: { $sum: "$lineTotal" } } },
  { $sort: { revenue: -1 } },
]
```

- `$match` **avant** `$unwind` : on n'éclate pas les lignes des commandes qu'on va jeter.
- `$unwind` est nécessaire car une commande mélange plusieurs catégories.
- Le `$sort` final n'est pas demandé, il rend juste l'affichage stable.

## Résultat attendu

```js
[
  { _id: "computers",   revenue: 5996 },
  { _id: "accessories", revenue: 1209 },
  { _id: "ergonomics",  revenue: 236 },
]
```

> Dans le seed, `product-3` est rangé tantôt en `accessories`, tantôt en `ergonomics`.
> C'est justement l'effet du snapshot : chaque ligne garde la catégorie au moment de l'achat.

## Lancer

```bash
docker compose down -v   # repartir du seed
docker compose up
```
