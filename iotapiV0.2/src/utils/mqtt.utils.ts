import { STATUSES, TOPICS, WS_TOPICS } from '@src/constants';

import DateFormatter from '@src/common/DateFormatter';
import { InsertTagValueDto } from '@src/validators';
import { MqttClient } from 'mqtt';
import { PROJECT_NAME } from '@src/config';
import mqttClient from '@src/mqttClient';

const getMqttReqData = (operation: string, reqBody: any, gatewayKey?: string, id?: string) => {
  return { operation, reqBody, gatewayKey, id };
};

const generateTopicName = (uniqueId: string, postSuffix: string) => {
  return `${PROJECT_NAME}/${uniqueId}/${postSuffix}`;
};

const publishMasterDataToGateway = (
  {
    clientId,
    topic,
    operation,
    reqData,
    gatewayKey,
    id,
  }: {
    clientId: string;
    topic: string;
    operation: string;
    reqData: any;
    gatewayKey: string;
    id: string;
  },
  mqttClientRef?: MqttClient,
) => {
  const topicName = generateTopicName(clientId, topic);
  const mqttData = getMqttReqData(operation, reqData, gatewayKey, id);
  if (mqttClientRef) {
    mqttClientRef.publish(topicName, JSON.stringify(mqttData));
  } else {
    mqttClient.publishData(topicName, JSON.stringify(mqttData));
  }
};

const getDefaultTopicsToBeSubscribedTo = (clientIds?: { _id: string }[]): string[] => {
  let topics: string[] = [TOPICS.CLIENT_CONNECTION_STATUS];

  clientIds?.forEach((item) => {
    const readTopics = generateTopicName(item._id.toString(), TOPICS.READ_DATA);
    const gatewayStatusTopic = generateTopicName(item._id.toString(), TOPICS.GATEWAY_STATUS);
    topics.push(readTopics, gatewayStatusTopic);
  });

  return topics;
};

const formateReceivedTagData = (data: InsertTagValueDto[]) => {
  const formattedData = data.map((ele: InsertTagValueDto) => {
    const date = DateFormatter.convertUtcToIst(ele.createdAt).split(' ')[1];
    return { ...ele, createdAt: date };
  });
  return formateWebsocketData(WS_TOPICS.LIVE_DATA, { status: STATUSES.ACTIVE, data: formattedData });
};

const formateWebsocketData = (topic: string, data: any) => {
  return {
    topic,
    data,
  };
};

export {
  getMqttReqData,
  generateTopicName,
  publishMasterDataToGateway,
  getDefaultTopicsToBeSubscribedTo,
  formateReceivedTagData,
  formateWebsocketData,
};
