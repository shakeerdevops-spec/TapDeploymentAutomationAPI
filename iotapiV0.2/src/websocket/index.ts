import { STATUSES, TOPICS, WS_TOPICS } from '@src/constants';
import { formateReceivedTagData, formateWebsocketData } from '@src/utils/mqtt.utils';

import { GatewayRepository } from '@src/repositories';
import Logger from '@src/common/logger/logger';
import { PROJECT_NAME } from '@src/config';
import { Server } from 'http';
import { WebSocketServer } from 'ws';
import mqttClient from '../mqttClient';

const connectToWebsocket = (server: Server): WebSocketServer => {
  const wss = new WebSocketServer({ server });

  let connections: any = {};
  let mqttClients: any = {};

  wss.on('connection', function connection(ws, req) {
    let clientId = '';
    clientId = req.url?.split('/')[1] as string;
    let connectionId = clientId + new Date().getTime();
    connections[connectionId] = ws;

    const mqttClientRef = mqttClient.getNewMqttInstance();
    mqttClients[connectionId] = mqttClientRef;
    mqttClients[connectionId].subscribe([
      `${PROJECT_NAME}/${clientId}/${TOPICS.READ_DATA}`,
      TOPICS.CLIENT_CONNECTION_STATUS,
    ]);

    ws.on('error', console.error);

    ws.on('open', function open() {
      Logger.info('Websocket connection established');
    });

    ws.on('close', () => {
      Logger.info(`Client ${clientId} disconnected`);
      const connection = connections[connectionId] as unknown as WebSocket;
      if (connection) {
        connection.close();
      }
      delete connections[connectionId]; // remove the connection from the object
      mqttClients[connectionId].end();
    });

    ws.on('message', function message(data) {
      console.log('🚀 ~ message ~ data:', data.toString());
    });

    mqttClients[connectionId].on('message', async (topic: string, message: Buffer) => {
      const receivedData = JSON.parse(message.toString());

      switch (topic) {
        case `${PROJECT_NAME}/${clientId}/${TOPICS.READ_DATA}`: {
          let formattedData: Object = {};
          if (receivedData?.status === STATUSES.ACTIVE) {
            formattedData = formateReceivedTagData(receivedData.data);
          } else {
            formattedData = formateWebsocketData(WS_TOPICS.LIVE_DATA, receivedData);
          }
          connections[connectionId]?.send(JSON.stringify(formattedData));
          break;
        }

        case TOPICS.CLIENT_CONNECTION_STATUS: {
          const gatewayRepository = new GatewayRepository();
          const gateway = await gatewayRepository.find({ gatewayKey: receivedData.gatewayKey });
          if (gateway.length > 0) {
            const actualClientId = gateway[0].clientId as unknown as string;
            if (clientId === actualClientId.toString()) {
              const data = formateWebsocketData(WS_TOPICS.GATEWAY_STATUS, {
                gatewayId: gateway[0].id,
                status: receivedData.status === STATUSES.CONNECTED ? STATUSES.ONLINE : STATUSES.OFFLINE,
              });
              connections[connectionId]?.send(JSON.stringify(data));
            }
          }
          break;
        }
      }
    });
  });

  return wss;
};

export default connectToWebsocket;
