import dotenv from "dotenv";

dotenv.config();

const parseBoolean = (value: string | undefined, defaultValue: boolean): boolean => {
  if (value === undefined) {
    return defaultValue;
  }

  return value.toLowerCase() === "true";
};

export const config = {
  brokers: (process.env.KAFKA_BROKERS ?? "localhost:29092")
    .split(",")
    .map((broker) => broker.trim())
    .filter(Boolean),
  clientId: process.env.KAFKA_CLIENT_ID ?? "kafka-example",
  topic: process.env.KAFKA_TOPIC ?? "demo.orders",
  groupId: process.env.KAFKA_GROUP_ID ?? "demo-orders-consumer",
  consumerFromBeginning: parseBoolean(process.env.CONSUMER_FROM_BEGINNING, true)
};
