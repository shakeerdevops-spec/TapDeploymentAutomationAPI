import { MQTT_BROKER_PASSWORD, MQTT_BROKER_URL, MQTT_BROKER_USER_NAME, MQTT_RPI_START } from './config';
import mqtt, { MqttClient } from 'mqtt';

import { ConnectionManagementRepository } from './repositories';
import Logger from './common/logger/logger';
import MqttService from './services/mqtt.service';
import { getActiveClientIdsFromConnectionsAggregation as getClientIdsAggregation } from './aggregations';
import { getDefaultTopicsToBeSubscribedTo } from './utils/mqtt.utils';

class MQTTClient {
  private mqttService: MqttService;
  private client: MqttClient;
  private connectionsRepository: ConnectionManagementRepository;

  constructor(
    mqttService: MqttService = new MqttService(),
    connectionsRepository: ConnectionManagementRepository = new ConnectionManagementRepository(),
  ) {
    this.mqttService = mqttService;
    this.connectionsRepository = connectionsRepository;
    this.client = mqtt.connect(MQTT_BROKER_URL, {
      username: MQTT_BROKER_USER_NAME,
      password: MQTT_BROKER_PASSWORD,
    });

    this.handleMQTTEvents();
  }

  getMqttClient = (): MqttClient => {
    return this.client;
  };

  getNewMqttInstance = (): MqttClient => {
    const client = mqtt.connect(MQTT_BROKER_URL, {
      username: MQTT_BROKER_USER_NAME,
      password: MQTT_BROKER_PASSWORD,
    });
    return client;
  };

  private handleMQTTEvents = () => {
    this.client.on('connect', this.handleConnection);
    this.client.on('message', async (topic: string, message: Buffer) => {
      this.mqttService.handleMqttMessage(topic, message);
    });

    this.client.on('close', () => {
      Logger.warn('MQTT connection closed. Attempting to reconnect...');
    });

    this.client.on('error', (err: Error) => {
      Logger.error(`Error while publishing : ${err}`);
      this.reconnect();
    });
  };

  // Publishing data to the MQTT broker
  public publishData = (topicName: string, data: string | Buffer) => {
    this.client.publish(topicName, data, (err) => {
      if (err) {
        Logger.error(`Error while publishing : topicName : ${topicName} , err: ${err}`);
      } else {
        Logger.info(`Message published successfully : topicName : ${topicName} , data: ${data}`);
      }
    });
  };

  // Subscribe to topics and handle connection errors
  public subscribeToTopic = (topics: string[]) => {
    this.client.subscribe(topics, (err) => {
      if (err) {
        console.error('Failed to subscribe:', err);
      } else {
        console.log(`Subscribed to topics: ${topics}, ${MQTT_RPI_START}`);
      }
    });
  };

  private reconnect() {
    console.log('Reconnecting to MQTT broker...');
    this.client.reconnect();
  }

  private handleConnection = async () => {
    try {
      const aggregation = getClientIdsAggregation();
      const clientIds = (await this.connectionsRepository.aggregate(aggregation)) as unknown as { _id: string }[];
      const topics = getDefaultTopicsToBeSubscribedTo(clientIds);
      this.subscribeToTopic(topics);
    } catch (error) {
      Logger.error(`Error while connecting to MQTT broker: ${error}`);
    }
  };
}

export default new MQTTClient();
