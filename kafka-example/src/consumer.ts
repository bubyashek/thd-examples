import { config } from "./config";
import { ensureTopic, kafka } from "./kafka";

async function main(): Promise<void> {
  const consumer = kafka.consumer({ groupId: config.groupId });

  await ensureTopic();
  await consumer.connect();
  await consumer.subscribe({
    topic: config.topic,
    fromBeginning: config.consumerFromBeginning
  });

  console.log(`Consumer is listening topic "${config.topic}"`);
  console.log(`Consumer group: ${config.groupId}`);
  console.log("Press Ctrl+C to stop");

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const rawValue = message.value?.toString() ?? "";
      const parsedValue = parseJson(rawValue);

      console.log("\nMessage received from Kafka");
      console.log(`Topic: ${topic}`);
      console.log(`Partition: ${partition}`);
      console.log(`Offset: ${message.offset}`);
      console.log(`Key: ${message.key?.toString() ?? "<empty>"}`);
      console.log("Value:", parsedValue);
    }
  });

  const shutdown = async (): Promise<void> => {
    console.log("\nStopping consumer...");
    await consumer.disconnect();
    process.exit(0);
  };

  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
}

function parseJson(value: string): unknown {
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

main().catch((error: unknown) => {
  console.error("Consumer failed:", error);
  process.exit(1);
});
