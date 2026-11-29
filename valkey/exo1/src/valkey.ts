import { GlideClient, TimeUnit } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

const viewsKey = "counter:product:1:views";
const sessionKey = "session:abc";
const recentKey = "recent:products:user:1";
const onlineKey = "online:users";
const leaderboardKey = "leaderboard:products";
const productCacheKey = "cache:product:1";

// tsx --watch relance le script à chaque sauvegarde, on repart donc d'un keyspace propre.
await valkey.del([viewsKey, sessionKey, recentKey, onlineKey, leaderboardKey, productCacheKey]);

// 1. String : INCR est atomique, deux visites simultanées ne peuvent pas écraser le compteur.
await valkey.incr(viewsKey);
await valkey.incrBy(viewsKey, 10);
const views = await valkey.get(viewsKey);

// 2. Hash : on peut changer un seul champ de la session sans relire ni réécrire le reste.
await valkey.hset(sessionKey, {
  userId: "user:1",
  cartId: "cart:customer:1",
  locale: "fr-FR",
});
// Une session abandonnée doit disparaître seule, d'où le TTL de 30 minutes.
await valkey.expire(sessionKey, 1800);
// GLIDE renvoie une liste de { field, value }, plus lisible une fois remise en objet.
const session = Object.fromEntries(
  (await valkey.hgetall(sessionKey)).map(({ field, value }) => [field, value]),
);

/**
 * Ajoute un produit en tête de l'historique d'un utilisateur et ne garde que les 20 derniers.
 * @param key Clé de la List d'historique.
 * @param productId Produit consulté, ex. "product:4".
 */
async function trackRecentProduct(key: string, productId: string) {
  // Sans ce LREM, revoir le même produit le ferait apparaître deux fois dans l'historique.
  await valkey.lrem(key, 0, productId);
  await valkey.lpush(key, [productId]);
  await valkey.ltrim(key, 0, 19);
}

// 3. List : l'ordre de consultation compte, et LTRIM empêche la liste de grossir indéfiniment.
for (const productId of ["product:1", "product:4", "product:2", "product:4"]) {
  await trackRecentProduct(recentKey, productId);
}
const recentProducts = await valkey.lrange(recentKey, 0, -1);

// 4. Set : SISMEMBER répond directement, et un utilisateur ne peut pas y figurer en double.
await valkey.sadd(onlineKey, ["user:1", "user:2"]);
const isUser1Online = await valkey.sismember(onlineKey, "user:1");
const isUser3Online = await valkey.sismember(onlineKey, "user:3");

// 5. Sorted Set : le score fait office de compteur et Valkey garde le classement trié en continu.
// Le slide écrit `member`, mais GLIDE 2.5.1 attend `element`, sinon la commande plante.
await valkey.zadd(leaderboardKey, [
  { element: "product:1", score: 120 },
  { element: "product:2", score: 42 },
  { element: "product:3", score: 980 },
]);
await valkey.zincrby(leaderboardKey, 1, "product:2");
const topProducts = await valkey.zrangeWithScores(
  leaderboardKey,
  { start: 0, end: 9 },
  // Le score le plus haut doit sortir en premier.
  { reverse: true },
);

// 6. String JSON : la fiche est toujours lue en entier, un seul GET suffit à la reconstruire.
const product = {
  _id: "product-1",
  name: "Laptop Pro 14",
  price: 1499,
  categories: [{ id: "computers", name: "Ordinateurs" }],
};
// Un cache ne doit pas vivre éternellement, sinon il finit par servir une fiche obsolète.
// TimeUnit.Seconds vaut "EX", mais le typage refuse la chaîne brute utilisée dans le slide.
await valkey.set(productCacheKey, JSON.stringify(product), {
  expiry: { type: TimeUnit.Seconds, count: 60 },
});
const cachedProduct = JSON.parse(String(await valkey.get(productCacheKey)));

console.dir({
  views,
  session,
  recentProducts,
  isUser1Online,
  isUser3Online,
  topProducts,
  cachedProduct,
}, { depth: null });

valkey.close();
