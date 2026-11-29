# Valkey — Exercice 2 : notification simple (Pub/Sub)

**Énoncé** : un subscriber abonné à `notifications` affiche chaque message, un publisher publie `hello`.

## Points d'attention

- **Deux clients distincts** : une connexion abonnée est réservée à l'écoute.
- **Attendre l'abonnement** (`subscribe(..., 5000)`) avant de publier : Pub/Sub ne conserve rien,
  un message publié avant l'abonnement est perdu.
- Avec GLIDE, `publish(message, channel)` : le message vient **avant** le canal.
- Le script attend la réception du message avant de fermer les clients.

## Résultat attendu

```
notifications
hello
```

## Lancer

```bash
docker compose down -v   # repartir du seed
docker compose up
```
