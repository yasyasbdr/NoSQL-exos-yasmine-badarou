import { MongoClient } from "mongodb";

type ProductSales = {
  _id: string;
  totalQuantity: number;
};

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const commands = client.db("marketplace").collection("commands")

const result = await commands.aggregate<ProductSales>([
  // Filtrer avant le $unwind réduit le nombre de documents que les étapes suivantes traitent.
  { $match: { status: "paid" } },
  { $unwind: "$lines" },
  {
    $group: {
      _id: "$lines.productId",
      totalQuantity: { $sum: "$lines.quantity" },
    },
  },
  // Le tri sur _id départage les ex aequo pour que le top 5 reste stable.
  { $sort: { totalQuantity: -1, _id: 1 } },
  { $limit: 5 },
]).toArray();

console.log(result);

await client.close()
