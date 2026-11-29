import { MongoClient } from "mongodb";

type CategoryRevenue = {
  _id: string;
  revenue: number;
};

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const commands = client.db("marketplace").collection("commands")

const result = await commands.aggregate<CategoryRevenue>([
  // On filtre avant le $unwind pour ne pas éclater les lignes de commandes qu'on va jeter.
  { $match: { status: "paid" } },
  // Une commande peut mélanger plusieurs catégories, il faut donc raisonner ligne par ligne.
  { $unwind: "$lines" },
  {
    $project: {
      categoryId: "$lines.categoryId",
      lineTotal: {
        $multiply: ["$lines.quantity", "$lines.unitPrice"],
      },
    },
  },
  {
    $group: {
      _id: "$categoryId",
      revenue: { $sum: "$lineTotal" },
    },
  },
  // $group ne garantit aucun ordre de sortie, on trie pour avoir un affichage stable.
  { $sort: { revenue: -1 } },
]).toArray();

console.log(result);

await client.close()
