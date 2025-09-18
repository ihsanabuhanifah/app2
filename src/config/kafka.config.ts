import { KafkaOptions, Transport } from '@nestjs/microservices';

export const kafkaConfig: KafkaOptions = {
  transport: Transport.KAFKA,

  options: {
    client: {
      clientId: `backend-smkmq-app2`,
      brokers: [`localhost:9092`],
    },
    consumer: {
      groupId: `payment-group-1`,
    },
  },
};