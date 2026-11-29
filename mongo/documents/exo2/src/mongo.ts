import { MongoClient } from "mongodb";

type ProductDocument = {
  name: string;
  variants: { color: string; price: number; stock: number }[];
};

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection<ProductDocument>("products")

// Le piège : chaque condition peut être satisfaite par une variante différente du même produit.
// Le Laptop Pro 14 remonte ici alors que sa variante à 1499 € est en rupture.
const naiveResult = await products.find({
  "variants.price": { $lt: 1600 },
  "variants.stock": { $gt: 0 },
}).toArray();

// $elemMatch oblige une seule et même variante à remplir les deux conditions.
const result = await products.find({
  variants: {
    $elemMatch: {
      price: { $lt: 1600 },
      stock: { $gt: 0 },
    },
  },
}).toArray();

console.log("Sans $elemMatch :", naiveResult.map((product) => product.name));
console.dir(result, { depth: null });

await client.close()
