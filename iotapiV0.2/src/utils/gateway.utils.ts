import { CRUD_OPERATIONS, TOPICS } from '@src/constants';

import { GatewayRepository } from '@src/repositories';
import { PROJECT_NAME } from '@src/config';
import mqttClient from '@src/mqttClient';

const configureGateway = async (
  data: { clientId: string; gatewayId: string; gatewayKey: string },
  gatewayRepository: GatewayRepository,
) => {
  const { gatewayKey, ...reqBody } = data;
  const mqttData = { operation: CRUD_OPERATIONS.CREATE, reqBody, gatewayKey };
  // subscribe to read topic for this client to read tags data
  mqttClient.subscribeToTopic([`${PROJECT_NAME}/${data.clientId}/${TOPICS.READ_DATA}`]);

  const mqttClientRef = mqttClient.getNewMqttInstance();
  mqttClientRef.publish(TOPICS.COMMON_CONFIG, JSON.stringify(mqttData));

  const response = new Promise((resolve) => {
    let isConfigured = false;
    const topicName = `${PROJECT_NAME}/${gatewayKey}/${TOPICS.CONFIGURE_STATUS}`;
    mqttClientRef.subscribe(topicName);
    mqttClientRef.on('message', async (topic: string, message: Buffer) => {
      const receivedData = JSON.parse(message.toString());
      if (topic === topicName) {
        if (receivedData?.gatewayKey === gatewayKey && receivedData.status === true) {
          isConfigured = true;
          resolve({ status: true });
        } else {
          resolve({ status: false });
        }
      }
    });
    setTimeout(() => {
      if (!isConfigured) {
        resolve({ status: false });
      }
    }, 10000);
  }).then(async (resp) => {
    const response = resp as { status: boolean };
    mqttClientRef.end();
    if (response.status === true) {
      await gatewayRepository.update(data.gatewayId, { isConfigured: true, isActive: true });
      return true;
    } else {
      return false;
    }
  });

  return response;
};

export { configureGateway };
