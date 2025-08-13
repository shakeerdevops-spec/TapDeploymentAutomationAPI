import AlarmHistoryModel from './alarmHistory.model';
import AlarmManagementModel from './alarmManagement.model';
import Client from './client.model';
import CommunicationProtocolModel from './communicationProtocol.model';
import ConnectionManagementModel from './connectionManagement.model';
import Device from './device.model';
import Gateway from './gateway.model';
import Log from './log.model';
import Machine from './machine.model';
import Module from './module.model';
import NotificationTypeModel from './notificationType.model';
import { ObjectId } from 'mongodb';
import Otp from './otp.model';
import Permission from './permission.model';
import Policy from './policy.model';
import PolicyCategory from './policyCategory.model';
import RegisterType from './registerType.model';
import ReportsConfigModel from './reportsConfig.model';
import Role from './role.model';
import RolePermission from './rolePermission.model';
import Tag from './tag.model';
import TagDataTypesModel from './tagDataTypes.model';
import TagGroupsModel from './tagGroups.model';
import TagHistory from './tagHistory.model';
import TagUnitsModel from './tagUnits.model';
import User from './user.model';
import UserGroupsModel from './userGroups.model';
import DashboardModel from './dashboard.model';
import WidgetModal from './widgets.modal';

export {
  User,
  Role,
  Client,
  ObjectId,
  Gateway,
  Device,
  CommunicationProtocolModel,
  TagUnitsModel,
  Tag,
  AlarmManagementModel,
  ConnectionManagementModel,
  NotificationTypeModel,
  TagHistory,
  AlarmHistoryModel,
  Permission,
  ReportsConfigModel,
  UserGroupsModel,
  TagDataTypesModel,
  TagGroupsModel,
  Module,
  Machine,
  RolePermission,
  Otp,
  Log,
  Policy,
  PolicyCategory,
  RegisterType,
  DashboardModel,
  WidgetModal,
};
