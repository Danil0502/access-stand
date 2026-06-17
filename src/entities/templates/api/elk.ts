import { apiInstance, MessageString } from '@/shared/api';
import {
  KibanaClusterId,
  KibanaClusters,
  KibanaComment,
  KibanaSpaces,
  postKibanaElkCreateParams,
} from '@/entities/templates';

const BASE_URL = '/templates/kibana';

export const postKibanaElkCreate = (params: postKibanaElkCreateParams): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};

export const getKibanaClusters = (): Promise<KibanaClusters> => {
  return apiInstance.get(`${BASE_URL}/clusters`);
};

export const getKibanaIndexes = ({ clusterId }: KibanaClusterId): Promise<string[]> => {
  return apiInstance.get(`${BASE_URL}/${clusterId}/indexes`);
};

export const getKibanaSpaces = ({ clusterId }: KibanaClusterId): Promise<KibanaSpaces[]> => {
  return apiInstance.get(`${BASE_URL}/${clusterId}/spaces`);
};

export const getKibanaComment = (): Promise<KibanaComment> => {
  return apiInstance.get(`${BASE_URL}/comment`);
};
