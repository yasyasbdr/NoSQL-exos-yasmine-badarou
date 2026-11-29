# Documents — Exercice 1 : rechercher dans un document

**Énoncé** : récupérer les produits de la catégorie `accessories` ayant au moins 20 unités en stock.

## Réponse

```ts
products.find({
  "categories.id": "accessories",
  "stock.quantity": { $gte: 20 },
})
```

- `categories` est un tableau : `"categories.id"` matche dès qu'**un** élément a l'id `accessories`.
- Deux clés au même niveau = un **ET** implicite.
- « au moins 20 » → `$gte`. Avec `$gt`, le Dock USB-C (stock = 20) disparaîtrait.

## Résultat attendu

Clavier mécanique (50), Souris verticale (30), Dock USB-C (20).
La Webcam 4K est exclue (stock 8), l'Écran 27 pouces aussi (catégorie `screens`).

## Lancer

```bash
docker compose down -v   # repartir du seed
docker compose up
```
