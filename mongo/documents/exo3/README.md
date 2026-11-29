# Documents — Exercice 3 : modifier un document imbriqué

**Énoncé** : passer uniquement `stock.quantity` à 8.

## Quel document obtient-on avec la requête proposée ?

```ts
{ $set: { stock: { quantity: 8 } } }
```

`$set` remplace **toute la valeur** du champ `stock` par le nouvel objet. On obtient :

```js
{ _id: ..., name: "Laptop Pro 14", variants: [...], stock: { quantity: 8 } }
```

`reserved` et `warehouse` sont **perdus**.

## Correction

```ts
{ $set: { "stock.quantity": 8 } }
```

La notation par point cible le champ imbriqué : seul `quantity` change.

## Résultat attendu

```js
stock: { quantity: 8, reserved: 3, warehouse: "PAR" }
```

> Le seed ne définit pas d'`_id` : MongoDB génère des `ObjectId`. Le filtre `{ _id: "product-1" }`
> du slide ne trouverait donc rien, on cible le produit par son `name`.

## Lancer

```bash
docker compose down -v   # repartir du seed
docker compose up
```
