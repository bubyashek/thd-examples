import type { ConsumeMessage } from "amqplib";

import { config } from "./config";
import { createRabbitMqChannel } from "./rabbit";

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function parseMessage(message: ConsumeMessage): unknown {
  const rawContent = message.content.toString("utf8");

  try {
    return JSON.parse(rawContent) as unknown;
  } catch {
    return rawContent;
  }
}

async function main(): Promise<void> {
  const client = await createRabbitMqChannel();
  let isClosing = false;

  const shutdown = async (): Promise<void> => {
    if (isClosing) {
      return;
    }

    isClosing = true;
    console.log("Closing RabbitMQ connection...");
    await client.close();
    process.exit(0);
  };

  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);

  await client.channel.prefetch(1);

  await client.channel.consume(config.queueName, async (message) => {
    if (!message) {
      return;
    }

    try {
      const payload = parseMessage(message);

      console.log(`Received message from "${config.queueName}":`);
      console.log(JSON.stringify(payload, null, 2));

      await sleep(config.processingDelayMs);
      client.channel.ack(message);

      console.log(`Acknowledged message ${message.properties.messageId ?? ""}`);
    } catch (error) {
      console.error("Consumer failed to process message:", error);
      client.channel.nack(message, false, false);
    }
  });

  console.log(`Waiting for messages in queue "${config.queueName}"...`);
  console.log("Press Ctrl+C to stop the consumer.");
}

main().catch((error: unknown) => {
  console.error("Consumer failed:", error);
  process.exit(1);
});
