import "dotenv/config";

const DEFAULT_RABBITMQ_URL = "amqp://guest:guest@localhost:5672";
const DEFAULT_QUEUE_NAME = "demo.tasks.example";
const DEFAULT_PROCESSING_DELAY_MS = 500;

function readNumber(value: string | undefined, fallback: number): number {
  if (!value) {
    return fallback;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export const config = {
  rabbitMqUrl: process.env.RABBITMQ_URL ?? DEFAULT_RABBITMQ_URL,
  queueName: process.env.RABBITMQ_QUEUE ?? DEFAULT_QUEUE_NAME,
  processingDelayMs: readNumber(
    process.env.PROCESSING_DELAY_MS,
    DEFAULT_PROCESSING_DELAY_MS,
  ),
};
