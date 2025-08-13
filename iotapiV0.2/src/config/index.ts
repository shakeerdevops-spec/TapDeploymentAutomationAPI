import dotenv from 'dotenv';
import { z } from 'zod';

const NODE_ENV = process.env.NODE_ENV || 'dev';

const configFile = NODE_ENV !== 'prod' ? `./.env.${NODE_ENV}` : './.env';
dotenv.config({ path: configFile });

const configSchema = z.object({
  APP_NAME: z.string(),
  PROJECT_NAME: z.string(),
  APP_FULL_NAME: z.string().optional(),
  PORT: z.coerce.number().positive(),
  NODE_ENV: z.enum(['dev', 'prod', 'test']).default('dev'),
  APP_VERSION: z.string().default('1.0.0'),
  LOG_TAIL_TOKEN: z.string(),

  DB_HOST: z.string(),
  DB_USER: z.string(),
  DB_PASSWORD: z.string(),
  DB_NAME: z.string(),
  DB_PORT: z.coerce.number().optional(),

  APP_SECRET: z.string().default('APP_SECRET'),
  JWT_EXPIRY_TIME: z.string().default('1d'),
  SALT_ROUNDS: z.coerce.number().default(10),
  PREFERRED_CHARACTERS: z.string().default('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'),

  SMTP_HOST: z.string(),
  SMTP_PORT: z.coerce.number(),
  SMTP_USER: z.string(),
  SMTP_PASSWORD: z.string(),
  SMTP_SENDER: z.string(),

  UI_URL: z.string(),
  COPY_RIGHT: z.string(),
  OTP_EXPIRATION_TIME: z.coerce.number(),

  MQTT_BROKER_URL: z.string(),
  MQTT_READ_TOPIC: z.string(),
  MQTT_WRITE_TOPIC: z.string(),
  MQTT_RPI_START: z.string(),
  MQTT_BROKER_PASSWORD: z.string(),
  MQTT_BROKER_USER_NAME: z.string(),
  MQTT_GATEWAY_STATUS: z.string(),
  MQTT_DEVICE_STATUS: z.string(),
  MQTT_CONFIG_TOPIC: z.string(),

  KAFKA_BROKER_URL: z.string(),
  KAFKA_EMAIL_TOPIC_NAME: z.string(),
  KAFKA_WHATSAPP_TOPIC_NAME: z.string(),
  KAFKA_SMS_TOPIC_NAME: z.string(),
  CONFLUENT_REGISTRY_URL: z.string(),
  COMPANY_NAME: z.string(),

  GATEWAY_MAC_ID: z.number().default(123456789),
  CLICK_HOUSE_HOST: z.string(),
  CLICK_HOUSE_USER: z.string(),
  CLICK_HOUSE_PASSWORD: z.string(),
  CLICK_HOUSE_DATABASE: z.string(),

  THINGSBOARD_ADMIN_USERNAME: z.string(),
  THINGSBOARD_ADMIN_PASSWORD: z.string(),
  THINGSBOARD_API_BASE_URL: z.string(),
});

let validatedConfig;

try {
  validatedConfig = configSchema.parse(process.env);
} catch (error) {
  if (error instanceof z.ZodError) {
    console.error('Configuration validation error:', error.errors);
  } else {
    console.error('Unexpected error during configuration validation:', error);
  }
  process.exit(1); // Exit the process with a non-zero status code
}

const {
  APP_NAME,
  APP_FULL_NAME,
  PORT,
  NODE_ENV: ENV,
  APP_VERSION,
  LOG_TAIL_TOKEN,
  DB_HOST,
  DB_USER,
  DB_PASSWORD,
  DB_NAME,
  DB_PORT,
  APP_SECRET,
  SALT_ROUNDS,
  PREFERRED_CHARACTERS,
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASSWORD,
  SMTP_SENDER,
  UI_URL,
  COPY_RIGHT,
  OTP_EXPIRATION_TIME,
  MQTT_BROKER_URL,
  MQTT_READ_TOPIC,
  MQTT_RPI_START,
  MQTT_WRITE_TOPIC,
  MQTT_BROKER_PASSWORD,
  MQTT_BROKER_USER_NAME,
  MQTT_DEVICE_STATUS,
  MQTT_GATEWAY_STATUS,
  MQTT_CONFIG_TOPIC,

  KAFKA_BROKER_URL,
  KAFKA_EMAIL_TOPIC_NAME,
  KAFKA_WHATSAPP_TOPIC_NAME,
  KAFKA_SMS_TOPIC_NAME,
  CONFLUENT_REGISTRY_URL,
  JWT_EXPIRY_TIME,

  COMPANY_NAME,
  GATEWAY_MAC_ID,
  PROJECT_NAME,
  CLICK_HOUSE_HOST,
  CLICK_HOUSE_USER,
  CLICK_HOUSE_PASSWORD,
  CLICK_HOUSE_DATABASE,

  THINGSBOARD_API_BASE_URL,
  THINGSBOARD_ADMIN_PASSWORD,
  THINGSBOARD_ADMIN_USERNAME,
} = validatedConfig;

// Form Mongo URI using the validated config
const MONGO_URI = `mongodb://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}?authMechanism=DEFAULT&authSource=admin`;

// Export the configuration
export {
  APP_NAME,
  APP_FULL_NAME,
  PORT,
  ENV,
  APP_VERSION,
  LOG_TAIL_TOKEN,
  MONGO_URI,
  DB_NAME,
  APP_SECRET,
  SALT_ROUNDS,
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASSWORD,
  SMTP_SENDER,
  UI_URL,
  COPY_RIGHT,
  OTP_EXPIRATION_TIME,
  PREFERRED_CHARACTERS,
  MQTT_BROKER_URL,
  MQTT_READ_TOPIC,
  MQTT_RPI_START,
  MQTT_WRITE_TOPIC,
  MQTT_BROKER_PASSWORD,
  MQTT_BROKER_USER_NAME,
  MQTT_DEVICE_STATUS,
  MQTT_GATEWAY_STATUS,
  MQTT_CONFIG_TOPIC,
  KAFKA_BROKER_URL,
  KAFKA_EMAIL_TOPIC_NAME,
  KAFKA_WHATSAPP_TOPIC_NAME,
  KAFKA_SMS_TOPIC_NAME,
  CONFLUENT_REGISTRY_URL,
  JWT_EXPIRY_TIME,
  COMPANY_NAME,
  GATEWAY_MAC_ID,
  PROJECT_NAME,
  CLICK_HOUSE_HOST,
  CLICK_HOUSE_USER,
  CLICK_HOUSE_PASSWORD,
  CLICK_HOUSE_DATABASE,
  THINGSBOARD_API_BASE_URL,
  THINGSBOARD_ADMIN_PASSWORD,
  THINGSBOARD_ADMIN_USERNAME,
};
