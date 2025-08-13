import { CONNECTION_MANAGEMENT_RESPONSE_MESSAGES, TOPICS } from '@src/constants';
import { IConnectionManagement, IUser } from '@src/interfaces';

import { ConnectionManagementRepository } from '@src/repositories';
import { MqttClient } from 'mqtt';
import { PROJECT_NAME } from '@src/config';

const handleConnectionStatusCheck = async (
  {
    user,
    connectionId,
    connectionManagementRepository,
    connectionDetails,
  }: {
    user: IUser;
    connectionId: string;
    connectionManagementRepository: ConnectionManagementRepository;
    connectionDetails: IConnectionManagement | null;
  },
  mqttClientRef: MqttClient,
) => {
  const response = new Promise((resolve) => {
    const deviceStatusTopicName = `${PROJECT_NAME}/${user.clientId}/${TOPICS.DEVICE_STATUS}`;
    let isConnected = false;
    mqttClientRef.subscribe([deviceStatusTopicName]);
    mqttClientRef.on('message', async (topic: string, message: Buffer) => {
      const receivedData = JSON.parse(message.toString());
      if (topic === deviceStatusTopicName) {
        if (receivedData?.id === connectionId && receivedData.status === true) {
          isConnected = true;
          resolve({ status: true });
        } else {
          resolve({ status: false });
        }
      }
    });
    setTimeout(() => {
      if (!isConnected) {
        resolve({ status: false });
      }
    }, 5000);
  }).then(async (resp) => {
    const response = resp as { status: boolean };
    mqttClientRef.end();
    if (response.status === true) {
      connectionManagementRepository.update(connectionId, {
        isConnected: true,
      });
      return { status: true, message: CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.CONNECTION_SUCCESS };
    } else {
      if (connectionDetails?.isConnected) {
        connectionManagementRepository.update(connectionId, {
          isConnected: false,
        });
      }
      return { status: false, message: CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.CONNECTION_FAILED };
    }
  });

  return response;
};

export { handleConnectionStatusCheck };
