# NOSQL-support

Exercices du cours « Bases de données NoSQL ». Chaque dossier se lance avec `docker compose up`
et contient un README avec l'énoncé, la réponse et le résultat attendu.

## MongoDB

| Dossier | Notion |
|---|---|
| [`mongo/documents/exo1`](mongo/documents/exo1) | Filtrer dans un tableau et un objet imbriqué |
| [`mongo/documents/exo2`](mongo/documents/exo2) | `$elemMatch` : plusieurs conditions sur le même élément |
| [`mongo/documents/exo3`](mongo/documents/exo3) | `$set` sur un sous-objet vs notation par point |
| [`mongo/indexes/exo1`](mongo/indexes/exo1) | Index multikey et lecture d'`explain()` |
| [`mongo/aggregations/exo1`](mongo/aggregations/exo1) | `$match` + `$project` |
| [`mongo/aggregations/exo2`](mongo/aggregations/exo2) | Chiffre d'affaires par catégorie (`$unwind`, `$group`) |
| [`mongo/aggregations/exo3`](mongo/aggregations/exo3) | Top produits vendus (`$sort`, `$limit`) |
| [`mongo/cluster`](mongo/cluster) | Replica Set et Change Streams (démo du cours) |

## Valkey

| Dossier | Notion |
|---|---|
| [`valkey/exo1`](valkey/exo1) | Choisir la bonne structure (String, Hash, List, Set, Sorted Set) |
| [`valkey/exo2`](valkey/exo2) | Pub/Sub : notification simple |
| [`valkey/exo3`](valkey/exo3) | Streams : écrire puis relire depuis `0-0` |
