export interface ThingsBoardJwtTokenResponse {
  token: string;
  refreshToken: string;
  expiresIn: number;
}

export interface ThingsBoardLoginPayload {
  username?: string;
  password?: string;
}

export interface ThingsBoardWidgetBundle {
  id: {
    id: string;
    entityType: 'WIDGET_BUNDLE';
  };
  createdTime: number;
  tenantId: {
    id: string;
    entityType: 'TENANT';
  };
  title: string;
  alias: string;
  image?: string;
  [key: string]: unknown;
}

export interface ThingsBoardWidgetType {
  id: {
    id: string;
    entityType: 'WIDGET_TYPE';
  };
  createdTime: number;
  tenantId: {
    id: string;
    entityType: 'TENANT';
  };
  bundleAlias: string;
  name: string;
  alias: string;
  descriptor: {
    image?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}
