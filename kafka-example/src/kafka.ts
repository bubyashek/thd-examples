import { Kafka } from "kafkajs";

import { config } from "./config";

export const kafka = new Kafka({
  clientId: config.clientId,
  brokers: config.brokers
});

export async function ensureTopic(): Promise<void> {
  const admin = kafka.admin();

  await admin.connect();

  try {
    await admin.createTopics({
      waitForLeaders: true,
      topics: [
        {
          topic: config.topic,
          numPartitions: 3,
          replicationFactor: 1
        }
      ]
    });
  } finally {
    await admin.disconnect();
  }
}
