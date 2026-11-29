# Agrégations — Exercice 3 : top produits vendus

**Énoncé** : les 5 produits les plus vendus parmi les commandes `paid`.

## Réponse

```ts
[
  { $match: { status: "paid" } },
  { $unwind: "$lines" },
  { $group: { _id: "$lines.productId", totalQuantity: { $sum: "$lines.quantity" } } },
  { $sort: { totalQuantity: -1, _id: 1 } },
  { $limit: 5 },
]
```

Le tri secondaire sur `_id` départage les ex aequo : sans lui, l'ordre (et donc le top 5)
pourrait varier d'une exécution à l'autre.

## Résultat attendu

```js
[
  { _id: "product-2", totalQuantity: 8 },
  { _id: "product-3", totalQuantity: 7 },
  { _id: "product-1", totalQuantity: 4 },
]
```

Le seed ne contient que 3 produits, d'où 3 résultats malgré le `$limit: 5`.

## Lancer

```bash
docker compose down -v   # repartir du seed
docker compose up
```
