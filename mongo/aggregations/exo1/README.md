# Agrégations — Exercice 1 : filtrer et projeter

**Énoncé** : commandes `paid` créées depuis le 2026-09-01, au format
`{ commandId: string; customerId: string; linesCount: number }`.

## Réponse

```ts
[
  { $match: { status: "paid", createdAt: { $gte: new Date("2026-09-01") } } },
  {
    $project: {
      _id: 0,
      commandId: { $toString: "$_id" },
      customerId: "$customer.id",
      linesCount: { $size: "$lines" },
    },
  },
]
```

- `$toString` : les `_id` sont des `ObjectId` générés par MongoDB, or le type attendu est `string`.
- `$size` compte les éléments du tableau `lines`.

## Résultat attendu

4 commandes : customer-1 (2 lignes), customer-2 (1), customer-3 (3), customer-1 (1).
Exclues : la commande `paid` du 28/08 (trop tôt), la `pending` et la `cancelled`.

## Lancer

```bash
docker compose down -v   # repartir du seed
docker compose up
```
