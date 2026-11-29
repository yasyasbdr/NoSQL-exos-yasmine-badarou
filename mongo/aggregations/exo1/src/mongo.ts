import { MongoClient } from "mongodb";

type PaidCommandSummary = {
  commandId: string;
  customerId: string;
  linesCount: number;
};

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const commands = client.db("marketplace").collection("commands")

const result = await commands.aggregate<PaidCommandSummary>([
  {
    $match: {
      status: "paid",
      // Minuit UTC : une commande passée dans la journée du 1er est bien incluse.
      createdAt: { $gte: new Date("2026-09-01") },
    },
  },
  {
    $project: {
      _id: 0,
      // Le seed laisse MongoDB générer des ObjectId, or le résultat attendu veut une string.
      commandId: { $toString: "$_id" },
      customerId: "$customer.id",
      linesCount: { $size: "$lines" },
    },
  },
]).toArray();

console.log(result);

await client.close()
