# Documents — Exercice 2 : attention aux tableaux

**Énoncé** : les produits possédant une variante coûtant moins de 1600 € **et** ayant du stock.

## Réponse

```ts
products.find({
  variants: {
    $elemMatch: { price: { $lt: 1600 }, stock: { $gt: 0 } },
  },
})
```

## Le piège

Sans `$elemMatch`, chaque condition est testée indépendamment sur le tableau :

```ts
{ "variants.price": { $lt: 1600 }, "variants.stock": { $gt: 0 } }
```

Le **Laptop Pro 14** remonte alors à tort : sa variante noire coûte 1499 € (mais stock 0)
et sa variante argent a du stock (mais coûte 1899 €). Aucune variante ne remplit les deux à la fois.
`$elemMatch` impose que **le même élément** satisfasse toutes les conditions.

## Résultat attendu

- Sans `$elemMatch` : Laptop Pro 14, Laptop Air 13, Laptop Essential
- Avec `$elemMatch` : **Laptop Air 13** (noir, 1299 €, stock 8) et **Laptop Essential** (1599 €, stock 3)

## Lancer

```bash
docker compose down -v   # repartir du seed
docker compose up
```
