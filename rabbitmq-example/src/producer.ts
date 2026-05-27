import { randomUUID } from "node:crypto";

import { config } from "./config";
import { createRabbitMqConfirmChannel } from "./rabbit";

interface DemoTask {
  id: string;
  text: string;
  createdAt: string;
  source: "producer";
}

function createTask(): DemoTask {
  const text =
    process.argv.slice(2).join(" ").trim() || "Hello from TypeScript producer";

  return {
    id: randomUUID(),
    text,
    createdAt: new Date().toISOString(),
    source: "producer",
  };
}

async function main(): Promise<void> {
  const client = await createRabbitMqConfirmChannel();
  const task = createTask();

  client.channel.sendToQueue(
    config.queueName,
    Buffer.from(JSON.stringify(task)),
    {
      contentType: "application/json",
      deliveryMode: 2,
      messageId: task.id,
      persistent: true,
      timestamp: Date.now(),
    },
  );

  await client.channel.waitForConfirms();
  await client.close();

  console.log(`Sent task ${task.id} to queue "${config.queueName}"`);
  console.log(JSON.stringify(task, null, 2));
}

main().catch((error: unknown) => {
  console.error("Producer failed:", error);
  process.exit(1);
});
