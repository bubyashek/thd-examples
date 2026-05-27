import { randomUUID } from "node:crypto";

import { config } from "./config";
import { ensureTopic, kafka } from "./kafka";

type OrderEvent = {
  id: string;
  type: "order.created";
  text: string;
  createdAt: string;
  source: string;
};

async function main(): Promise<void> {
  const messageText = process.argv.slice(2).join(" ") || "Order created";
  const producer = kafka.producer();

  await ensureTopic();
  await producer.connect();

  const event: OrderEvent = {
    id: randomUUID(),
    type: "order.created",
    text: messageText,
    createdAt: new Date().toISOString(),
    source: "kafka-example-producer"
  };

  try {
    const result = await producer.send({
      topic: config.topic,
      messages: [
        {
          key: event.id,
          value: JSON.stringify(event)
        }
      ]
    });

    console.log("Message sent to Kafka");
    console.log(`Topic: ${config.topic}`);
    console.log(`Key: ${event.id}`);
    console.log(`Text: ${event.text}`);
    console.log(`Metadata: ${JSON.stringify(result)}`);
  } finally {
    await producer.disconnect();
  }
}

main().catch((error: unknown) => {
  console.error("Producer failed:", error);
  process.exit(1);
});
