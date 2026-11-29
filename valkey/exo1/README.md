# Valkey — Exercice 1 : choisir une structure

| # | Besoin | Structure | Pourquoi |
|---|---|---|---|
| 1 | Nombre de vues d'un produit | **String** | `INCR` / `INCRBY` sont atomiques |
| 2 | Champs d'une session | **Hash** (+ TTL) | lire/modifier un champ sans réécrire le reste |
| 3 | 20 derniers produits consultés | **List** | l'ordre compte, `LTRIM` borne la taille |
| 4 | Savoir si un utilisateur est connecté | **Set** | `SISMEMBER` direct, pas de doublon |
| 5 | Classer les produits les plus consultés | **Sorted Set** | le score classe, `ZINCRBY` met à jour |
| 6 | Cache d'une fiche produit complète | **String JSON** (+ TTL) | la fiche est toujours lue en entier |

Le script met chaque choix en pratique et affiche le résultat.

## Écarts avec les slides (GLIDE 2.5.1)

- `zadd` attend `{ element, score }` et non `{ member, score }`.
- `expiry.type` attend `TimeUnit.Seconds` (qui vaut `"EX"`) : la chaîne brute ne passe pas le typage.
- `hgetall` renvoie une liste de `{ field, value }`, pas un objet.

## Résultat attendu

```js
{
  views: '11',
  session: { userId: 'user:1', cartId: 'cart:customer:1', locale: 'fr-FR' },
  recentProducts: [ 'product:4', 'product:2', 'product:1' ],
  isUser1Online: true,
  isUser3Online: false,
  topProducts: [
    { element: 'product:3', score: 980 },
    { element: 'product:1', score: 120 },
    { element: 'product:2', score: 43 }
  ],
  cachedProduct: { _id: 'product-1', name: 'Laptop Pro 14', ... }
}
```

## Lancer

```bash
docker compose down -v   # repartir du seed
docker compose up
```
