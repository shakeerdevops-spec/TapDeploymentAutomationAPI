import { Kafka, Producer, TopicMessages } from 'kafkajs';

import { KAFKA_BROKER_URL } from '..';
import Logger from '@src/common/logger/logger';

export default class KafkaProducerFactory {
  private producer: Producer;

  constructor() {
    this.producer = this.createProducer();
  }

  public async start(): Promise<void> {
    try {
      await this.producer.connect();
    } catch (error) {
      console.log('Error connecting the producer: ', error);
    }
  }

  public async shutdown(): Promise<void> {
    await this.producer.disconnect();
  }

  public async send(topicMessages: TopicMessages): Promise<void> {
    try {
      await this.producer?.send(topicMessages);
    } catch (error: any) {
      console.log('🚀 ~ KafkaProducerFactory ~ send ~ error:', error);
      Logger.error(`KafkaProducerFactory ~ send ~ error: ${error?.message}`);
    }
  }

  private createProducer(): Producer {
    const kafka = new Kafka({
      brokers: [KAFKA_BROKER_URL],
    });
    return kafka.producer();
  }
}
