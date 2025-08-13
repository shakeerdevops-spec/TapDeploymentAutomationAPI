const COMMON_VALIDATION_MESSAGES = {
  REQUIRE_UPDATE_FIELDS: 'At least one field is required to update',
};

const DEVICE_STATUS_TYPE_ENUM = [false, true];
const STATUSES = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  CONNECTED: 'connected',
  DISCONNECTED: 'disconnected',
  ONLINE: 'online',
  OFFLINE: 'offline',
};
const STATUS_TYPE_ENUM: [string, ...string[]] = [STATUSES.ACTIVE, STATUSES.INACTIVE];
const DEVICE_STATUSES = {
  CONNECTED: true,
  NOT_CONNECTED: false,
};

const ROLES = {
  ADMIN: 'Admin',
};

const PASSPORT_STRATEGIES = {
  LOCAL: 'local',
  JWT: 'jwt',
};

const NOTIFICATION_TYPES = {
  EMAIL: 'Email',
  WHATSAPP: 'WhatsApp',
  SMS: 'SMS',
};

const YEAR_QUARTERS = ['Quarter-1', 'Quarter-2', 'Quarter-3', 'Quarter-4'];

const DOWNLOAD_FORMATS = {
  PDF: 'pdf',
  XLSX: 'xlsx',
  CSV: 'csv',
};

const DOWNLOAD_DIR_PATH = '../downloads';

const DOWNLOAD_FILE_NAMES = {
  TAGS_REPORT: 'Tags_Report',
  ALARM_HISTORY: 'Alarm_History',
};
const LOG_MODULES = {
  USER: 'User',
  TAG: 'Tag',
};

const LOG_ACTIONS = {
  CREATE: 'Create',
  UPDATE: 'Update',
  DELETE: 'Delete',
  LOGIN: 'Login',
  ACCOUNT_LOCKED: 'Account Locked',
  LOGOUT: 'Logout',
  FORGOT_PASSWORD: 'Forgot Password',
  RESET_PASSWORD: 'Reset Password',
  WRITE: 'Write',
};

export {
  COMMON_VALIDATION_MESSAGES,
  STATUSES,
  STATUS_TYPE_ENUM,
  ROLES,
  PASSPORT_STRATEGIES,
  NOTIFICATION_TYPES,
  YEAR_QUARTERS,
  DOWNLOAD_FORMATS,
  DOWNLOAD_DIR_PATH,
  DOWNLOAD_FILE_NAMES,
  DEVICE_STATUSES,
  DEVICE_STATUS_TYPE_ENUM,
  LOG_ACTIONS,
  LOG_MODULES,
};
