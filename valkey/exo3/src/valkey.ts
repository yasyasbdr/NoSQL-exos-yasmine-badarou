import { GlideClient } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

const streamKey = "stream:events";

// Un Stream garde tout : sans ce DEL, chaque relance de tsx --watch ajouterait deux entrées.
await valkey.del([streamKey]);

/**
 * Ajoute un événement product.updated dans le stream.
 * @param productId Produit modifié, ex. "product:1".
 * @returns L'id généré par Valkey, qui sert ensuite de point de reprise pour la lecture.
 */
async function publishProductUpdated(productId: string) {
  return valkey.xadd(streamKey, [
    ["type", "product.updated"],
    ["productId", productId],
  ]);
}

await publishProductUpdated("product:1");
await publishProductUpdated("product:2");

// "0-0" lit depuis le début : on récupère aussi ce qui a été écrit avant la lecture.
const result = await valkey.xread({
  [streamKey]: "0-0",
});

// console.log s'arrête à deux niveaux d'imbrication, ce qui masquerait les champs des entrées.
console.dir(result, { depth: null });

valkey.close();
