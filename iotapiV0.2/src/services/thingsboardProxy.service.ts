import axios, { AxiosInstance, AxiosResponse } from 'axios';

import {
  ThingsBoardJwtTokenResponse,
  ThingsBoardLoginPayload,
  ThingsBoardWidgetBundle,
  ThingsBoardWidgetType,
} from '@src/interfaces/thingsBoard.interface';
import { THINGSBOARD_ADMIN_PASSWORD, THINGSBOARD_ADMIN_USERNAME, THINGSBOARD_API_BASE_URL } from '@src/config';

class ThingsBoardProxyService {
  private thingsboardAxios: AxiosInstance;
  private jwtToken: string | null = null;
  private tokenExpiresAt: number | null = null;

  constructor() {
    this.thingsboardAxios = axios.create({
      baseURL: THINGSBOARD_API_BASE_URL,
      timeout: 10000,
    });
  }

  public async loginToThingsBoard(): Promise<string> {
    if (this.jwtToken && this.tokenExpiresAt && Date.now() < this.tokenExpiresAt) {
      return this.jwtToken;
    }

    try {
      const response: AxiosResponse<ThingsBoardJwtTokenResponse> = await this.thingsboardAxios.post('/auth/login', {
        username: THINGSBOARD_ADMIN_USERNAME,
        password: THINGSBOARD_ADMIN_PASSWORD,
      } as ThingsBoardLoginPayload);

      this.jwtToken = response.data.token;
      this.tokenExpiresAt = Date.now() + response.data.expiresIn * 1000 - 5 * 60 * 1000;
      return this.jwtToken;
    } catch (error: unknown) {
      console.error('Failed to log in to ThingsBoard:', (error as any).response?.data || (error as Error).message);
      this.jwtToken = null;
      this.tokenExpiresAt = null;
      throw new Error('ThingsBoard authentication failed.');
    }
  }

  private async authenticatedGet<T>(path: string, params?: Record<string, any>): Promise<T> {
    let token: string;
    try {
      token = await this.loginToThingsBoard();
    } catch (error) {
      throw error;
    }

    try {
      const response: AxiosResponse<T> = await this.thingsboardAxios.get(path, {
        headers: {
          'X-Authorization': `Bearer ${token}`,
        },
        params,
      });
      return response.data;
    } catch (error: unknown) {
      console.error(
        `Failed to fetch ${path} from ThingsBoard:`,
        (error as any).response?.data || (error as Error).message,
      );
      if ((error as any).response?.status === 401) {
        console.warn('ThingsBoard token possibly expired. Clearing token and attempting re-login on next request.');
        this.jwtToken = null;
        this.tokenExpiresAt = null;
      }
      throw new Error(`Failed to fetch data from ThingsBoard API: ${path}`);
    }
  }

  public async getWidgetBundles(): Promise<ThingsBoardWidgetBundle[]> {
    const response = await this.authenticatedGet<ThingsBoardWidgetBundle[] | { data: ThingsBoardWidgetBundle[] }>(
      'widgetsBundles',
    );
    if (Array.isArray(response)) {
      return response;
    } else if (response && typeof response === 'object' && Array.isArray(response.data)) {
      return response.data;
    }
    console.warn('Unexpected ThingsBoard widgetBundles response format:', response);
    return [];
  }

  public async getWidgetTypesByBundleAlias(
    bundleAlias: string,
    extraParams?: Record<string, any>,
  ): Promise<ThingsBoardWidgetType[]> {
    const params = {
      widgetsBundleId: bundleAlias,
      ...extraParams,
    };

    const response = await this.authenticatedGet<ThingsBoardWidgetType[] | { data: ThingsBoardWidgetType[] }>(
      'widgetTypesInfos',
      params,
    );

    if (Array.isArray(response)) {
      return response;
    } else if (response && typeof response === 'object' && Array.isArray(response.data)) {
      return response.data;
    }
    console.warn('Unexpected ThingsBoard widgetTypes response format:', response);
    return [];
  }

  public async getThingsBoardImage(imagePath: string): Promise<AxiosResponse<ArrayBuffer>> {
    let token: string;
    try {
      token = await this.loginToThingsBoard();
    } catch (error) {
      throw error;
    }

    try {
      const response: AxiosResponse<ArrayBuffer> = await this.thingsboardAxios.get(imagePath, {
        headers: {
          'X-Authorization': `Bearer ${token}`,
        },
        responseType: 'arraybuffer',
      });
      return response;
    } catch (error: unknown) {
      console.error(
        `Failed to fetch image ${imagePath} from ThingsBoard:`,
        (error as any).response?.data || (error as Error).message,
      );
      if ((error as any).response?.status === 401) {
        console.warn('ThingsBoard token possibly expired during image fetch. Clearing token and attempting re-login.');
        this.jwtToken = null;
        this.tokenExpiresAt = null;
      }
      throw new Error(`Failed to fetch image from ThingsBoard: ${imagePath}`);
    }
  }
}

export default ThingsBoardProxyService;
