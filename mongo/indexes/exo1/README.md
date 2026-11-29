# Index — Exercice : créer et utiliser un index

**Énoncé** : indexer le champ utilisé par `find({ "categories.id": "accessories" })`
et vérifier avec `explain()` que MongoDB l'utilise.

## Réponse

```ts
await products.createIndex({ "categories.id": 1 });
await products.find({ "categories.id": "accessories" }).explain("executionStats");
```

`categories` étant un tableau, MongoDB crée un **index multikey** (une entrée par élément).

Le script affiche le plan **avant** et **après** la création de l'index. Il supprime d'abord
les index existants, sinon après la première exécution on ne verrait plus jamais le COLLSCAN.

## Résultat attendu

| | Sans index | Avec index |
|---|---|---|
| stages | `COLLSCAN` | `FETCH` → `IXSCAN` |
| totalDocsExamined | 5 (toute la collection) | 3 |
| totalKeysExamined | 0 | 3 |
| nReturned | 3 | 3 |

Les 3 produits retournés : Clavier mécanique, Souris verticale, Dock USB-C.

## Lancer

```bash
docker compose down -v   # repartir du seed
docker compose up
```
