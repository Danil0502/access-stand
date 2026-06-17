import axios, { AxiosInstance, AxiosResponse, AxiosRequestConfig } from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
const BASE_URL_ROOT = process.env.NEXT_PUBLIC_BACKEND_URL_ROOT;

export interface ApiInstanceConfig {
  path?: 'api' | 'root';
}

class ApiInstance {
  private axios: AxiosInstance;

  constructor(config?: ApiInstanceConfig) {
    const path = config?.path ?? 'api';

    const baseURL = path === 'root' ? BASE_URL_ROOT : BASE_URL;

    this.axios = axios.create({
      baseURL,
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async get<T>(endpoint: string, options: AxiosRequestConfig = {}): Promise<T> {
    const response: AxiosResponse<T> = await this.axios.get(endpoint, options);
    return response.data;
  }

  async post<T>(
    endpoint: string,
    data: any,
    options: AxiosRequestConfig = {},
  ): Promise<T> {
    const response: AxiosResponse<T> = await this.axios.post(
      endpoint,
      data,
      options,
    );

    return response.data;
  }

  async put<T>(
    endpoint: string,
    data: any,
    options: AxiosRequestConfig = {},
  ): Promise<T> {
    const response: AxiosResponse<T> = await this.axios.put(
      endpoint,
      data,
      options,
    );

    return response.data;
  }

  async delete<T>(
    endpoint: string,
    options: AxiosRequestConfig = {},
  ): Promise<T> {
    const response: AxiosResponse<T> = await this.axios.delete(
      endpoint,
      options,
    );

    return response.data;
  }
}

export const apiInstance = new ApiInstance();

export const rootApiInstance = new ApiInstance({
  path: 'root',
});