import {
  connect,
  type Channel,
  type ChannelModel,
  type ConfirmChannel,
} from "amqplib";

import { config } from "./config";

type RabbitChannel = Channel | ConfirmChannel;

export interface RabbitMqClient<TChannel extends RabbitChannel = Channel> {
  connection: ChannelModel;
  channel: TChannel;
  close: () => Promise<void>;
}

async function createClient<TChannel extends RabbitChannel>(
  createChannel: (connection: ChannelModel) => Promise<TChannel>,
): Promise<RabbitMqClient<TChannel>> {
  const connection = await connect(config.rabbitMqUrl);
  const channel = await createChannel(connection);

  await channel.assertQueue(config.queueName, {
    durable: true,
  });

  connection.on("error", (error: Error) => {
    console.error("RabbitMQ connection error:", error.message);
  });

  return {
    connection,
    channel,
    close: async () => {
      await channel.close();
      await connection.close();
    },
  };
}

export function createRabbitMqChannel(): Promise<RabbitMqClient<Channel>> {
  return createClient((connection) => connection.createChannel());
}

export function createRabbitMqConfirmChannel(): Promise<
  RabbitMqClient<ConfirmChannel>
> {
  return createClient((connection) => connection.createConfirmChannel());
}
