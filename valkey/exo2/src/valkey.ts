import { GlideClient, type PubSubMsg } from "@valkey/valkey-glide";

const connection = {
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
};

// Sans cette attente, on fermerait les clients avant que le message soit livré.
let resolveReceived: () => void;
const received = new Promise<void>((resolve) => {
  resolveReceived = resolve;
});

const subscriber = await GlideClient.createClient({
  ...connection,
  pubsubSubscriptions: {
    channelsAndPatterns: {},
    callback: (message: PubSubMsg, _context: unknown) => {
      console.log(message.channel);
      console.log(message.message);
      resolveReceived();
    },
    context: null,
  },
});

// En Pub/Sub, une connexion abonnée est réservée à l'écoute : on publie donc depuis un second client.
const publisher = await GlideClient.createClient(connection);

// Pub/Sub ne garde rien : publier avant la confirmation d'abonnement, c'est perdre le message.
await subscriber.subscribe(new Set(["notifications"]), 5000);

// Attention à l'ordre des arguments avec GLIDE : le message d'abord, le canal ensuite.
await publisher.publish("hello", "notifications");

await received;

publisher.close();
subscriber.close();
