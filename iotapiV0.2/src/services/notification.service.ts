import {
  CONFLUENT_REGISTRY_URL,
  KAFKA_EMAIL_TOPIC_NAME,
  KAFKA_SMS_TOPIC_NAME,
  KAFKA_WHATSAPP_TOPIC_NAME,
} from '@src/config';
import { SchemaRegistry, SchemaType } from '@kafkajs/confluent-schema-registry';
import { emailRequestSchema, smsRequestSchema, whatsAppRequestSchema } from '@src/config/kafka';

import KafkaProducerFactory from '@src/config/kafka/kafka';
import Logger from '@src/common/logger/logger';

class NotificationService {
  private kafkaProducerFactory: KafkaProducerFactory;
  private registry = new SchemaRegistry({ host: CONFLUENT_REGISTRY_URL });
  private whatsAppSchemaId: number = 1;
  private smsSchemaId: number = 1;
  private emailSchemaId: number = 1;

  constructor(kafkaProducerFactory: KafkaProducerFactory = new KafkaProducerFactory()) {
    this.kafkaProducerFactory = kafkaProducerFactory;
    this.kafkaProducerFactory.start();
    this.registerSchemas();
  }

  private registerSchemas = async () => {
    try {
      const { id: whatsAppSchemaId } = await this.registry.register({
        schema: JSON.stringify(whatsAppRequestSchema),
        type: SchemaType.AVRO,
      });

      const { id: smsSchemaId } = await this.registry.register({
        schema: JSON.stringify(smsRequestSchema),
        type: SchemaType.AVRO,
      });

      const { id: emailSchemaId } = await this.registry.register({
        schema: JSON.stringify(emailRequestSchema),
        type: SchemaType.AVRO,
      });

      this.whatsAppSchemaId = whatsAppSchemaId;
      this.smsSchemaId = smsSchemaId;
      this.emailSchemaId = emailSchemaId;
    } catch (error: any) {
      Logger.error(`Failed to register schemas: ${error?.message}`);
    }
  };

  public async sendEmail(
    emailAddress: string[],
    subject: string,
    body: string,
    bccRecipients?: string[] | null,
  ): Promise<void> {
    try {
      const payload = { emailAddress, subject, body, bccRecipients };
      const encodedPayload = (await this.registry.encode(this.emailSchemaId, payload)) as unknown as Buffer;
      this.kafkaProducerFactory.send({ topic: KAFKA_EMAIL_TOPIC_NAME, messages: [{ value: encodedPayload }] });
    } catch (error: any) {
      Logger.error(`Failed to send email to ${emailAddress}: ${error?.message}`);
    }
  }

  public async sendWhatsApp(numbers: string[], message: string): Promise<void> {
    try {
      const payload = { whatsAppNumber: numbers, message: message };
      const encodedPayload = (await this.registry.encode(this.whatsAppSchemaId, payload)) as unknown as Buffer;
      this.kafkaProducerFactory.send({ topic: KAFKA_WHATSAPP_TOPIC_NAME, messages: [{ value: encodedPayload }] });
    } catch (error: any) {
      Logger.error(`Failed to whatsapp to ${numbers}: ${error?.message}`);
    }
  }

  public async sendTextMessage(numbers: string[], message: string): Promise<void> {
    try {
      const payload = { smsNumber: numbers, message: message };
      const encodedPayload = (await this.registry.encode(this.smsSchemaId, payload)) as unknown as Buffer;
      this.kafkaProducerFactory.send({ topic: KAFKA_SMS_TOPIC_NAME, messages: [{ value: encodedPayload }] });
    } catch (error: any) {
      Logger.error(`Failed to send sms to ${numbers}: ${error?.message}`);
    }
  }
}

export default new NotificationService();
