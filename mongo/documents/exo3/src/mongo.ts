import { MongoClient } from "mongodb";

type ProductDocument = {
  name: string;
  variants: { color: string; price: number; stock: number }[];
  stock: { quantity: number; reserved: number; warehouse: string };
};

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection<ProductDocument>("products")

// Le seed ne fixe pas d'_id (MongoDB génère des ObjectId), on cible donc le produit par son nom.
const filter = { name: "Laptop Pro 14" };

// `$set: { stock: { quantity: 8 } }` remplacerait tout l'objet et effacerait reserved/warehouse.
// La notation par point ne modifie que le champ visé.
await products.updateOne(filter, {
  $set: {
    "stock.quantity": 8,
  },
});

const result = await products.findOne(filter);

console.dir(result, { depth: null });

await client.close()
