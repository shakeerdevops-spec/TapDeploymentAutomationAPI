import { Router } from 'express';
import alarmHistoryRoutes from './alarmHistory.route';
import alarmManagementRoutes from './alarmManagement.route';
import { authCheck } from '@src/middlewares/authenticationMiddleware';
import authRoute from './auth.route';
import clientRoutes from './client.route';
import communicationProtocolRoutes from './communicationProtocol.route';
import connectionManagementRoutes from './connectionManagement.route';
import deviceRoutes from './device.route';
import downloadReportRoutes from './download.route';
import gatewayRoutes from './gateway.route';
import healthRoutes from './health.route';
import logRoutes from './log.route';
import machineRoutes from './machine.route';
import moduleRoutes from './module.route';
import notificationTypeRoutes from './notificationType.route';
import permissionRoutes from './permission.route';
import policyCategoryRoutes from './policyCategory.route';
import policyRoutes from './policy.route';
import registerTypeRoutes from './registerType.route';
import reportsConfigRoutes from './reportsConfig.route';
import reportsRoutes from './reports.route';
import rolePermissionRoutes from './rolePermission.route';
import roleRoutes from './role.route';
import tagDataTypeRoutes from './tagDataTypes.route';
import tagGroupRoutes from './tagGroups.route';
import tagHistoryRoutes from './tagHistory.route';
import tagRoutes from './tag.route';
import tagUnitsRoutes from './tagUnits.route';
import userGroupRoutes from './userGroups.route';
import userRoutes from './user.route';
import dashboardRoutes from './dashboard.route';
import widgetRoutes from './widget.route';
import thingsBoardProxyRoutes from './thingsBoardProxy.route';
import widgetBundleImage from './widgetBundleImage.route';
import widgetBundleInfo from './widgetBundleInfo.route';
const router = Router();

// Health check route
router.use('/health', healthRoutes);

router.use('/user', authCheck, userRoutes);
router.use('/communicationProtocol', authCheck, communicationProtocolRoutes);
router.use('/role', roleRoutes);
router.use('/client', authCheck, clientRoutes);

router.use('/gateway', authCheck, gatewayRoutes);

router.use('/device', authCheck, deviceRoutes);

router.use('/tagUnits', tagUnitsRoutes);
router.use('/tag', authCheck, tagRoutes);
router.use('/connectionManagement', authCheck, connectionManagementRoutes);
router.use('/notificationType', authCheck, notificationTypeRoutes);
router.use('/alarmManagement', authCheck, alarmManagementRoutes);

router.use('/auth', authRoute);
router.use('/tagHistory', authCheck, tagHistoryRoutes);
router.use('/reports', authCheck, reportsRoutes);
router.use('/download', downloadReportRoutes);
router.use('/alarmHistory', authCheck, alarmHistoryRoutes);
router.use('/permission', authCheck, permissionRoutes);
router.use('/reportsConfig', authCheck, reportsConfigRoutes);
router.use('/userGroup', authCheck, userGroupRoutes);
router.use('/tagDataTypes', authCheck, tagDataTypeRoutes);
router.use('/tagGroup', authCheck, tagGroupRoutes);
router.use('/module', authCheck, moduleRoutes);
router.use('/machine', authCheck, machineRoutes);
router.use('/rolePermission', authCheck, rolePermissionRoutes);
router.use('/log', authCheck, logRoutes);
router.use('/policy', policyRoutes);
router.use('/policyCategory', authCheck, policyCategoryRoutes);
router.use('/registerTypes', registerTypeRoutes);
router.use('/dashboard', authCheck, dashboardRoutes);
router.use('/widgets', authCheck, widgetRoutes);
router.use('/thingsboard', thingsBoardProxyRoutes);
router.use('/images', widgetBundleImage);
router.use('/widgetTypesInfos', widgetBundleInfo);
// You can add more routes here if needed

export { router as routes };
