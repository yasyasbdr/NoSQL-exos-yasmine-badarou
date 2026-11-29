import { MongoClient, type Document } from "mongodb";

type ProductDocument = {
  _id: string;
  name: string;
  price: number;
  categories: { id: string; name: string }[];
};

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection<ProductDocument>("products")

const filter = { "categories.id": "accessories" };

/**
 * Liste les étapes d'un plan d'exécution, de la plus haute à la plus basse.
 * @param plan Nœud de plan issu de explain().
 * @returns Les noms d'étapes, ex. ["FETCH", "IXSCAN"].
 */
function planStages(plan: Document | undefined): string[] {
  if (!plan) {
    return [];
  }

  return [
    plan.stage,
    ...planStages(plan.inputStage),
    ...(plan.inputStages ?? []).flatMap(planStages),
  ].filter(Boolean);
}

/**
 * Exécute explain() sur la recherche par catégorie et en garde les indicateurs du cours.
 * @param label Nom affiché pour distinguer l'avant et l'après index.
 */
async function explainSearch(label: string) {
  const plan = await products.find(filter).explain("executionStats");
  const winningPlan = plan.queryPlanner.winningPlan;

  console.log(label, {
    // Avec le moteur SBE, le plan lisible est rangé sous queryPlan au lieu d'être à la racine.
    stages: planStages(winningPlan.queryPlan ?? winningPlan),
    totalDocsExamined: plan.executionStats.totalDocsExamined,
    totalKeysExamined: plan.executionStats.totalKeysExamined,
    nReturned: plan.executionStats.nReturned,
  });
}

// L'index survit aux relances de tsx --watch : on le retire pour revoir le COLLSCAN.
await products.dropIndexes();
await explainSearch("Sans index");

// Index multikey : MongoDB crée une entrée par élément du tableau categories.
await products.createIndex({ "categories.id": 1 });

const result = await products.find(filter).toArray();
console.log(result);

await explainSearch("Avec index");

await client.close()
