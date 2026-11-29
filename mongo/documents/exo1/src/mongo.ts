import { MongoClient } from "mongodb";

type ProductDocument = {
  name: string;
  price: number;
  categories: { id: string; name: string }[];
  stock: { quantity: number };
};

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection<ProductDocument>("products")

// Deux clés au même niveau valent un ET implicite, pas besoin de $and.
const result = await products.find({
  // MongoDB parcourt le tableau : il suffit qu'une des catégories soit "accessories".
  "categories.id": "accessories",
  // « au moins 20 » inclut 20, d'où $gte et pas $gt (sinon le Dock USB-C disparaît).
  "stock.quantity": { $gte: 20 },
}).toArray();

console.log(result);

await client.close()
