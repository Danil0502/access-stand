import { apiInstance, MessageString } from '@/shared/api';
import {
  GetHadoopSchemas,
  GetHadoopTablesBySchemaID,
  postHadoopStoreParams,
} from '@/entities/templates';

const BASE_URL = '/templates/hadoop';

export const getHadoopSchemas = (): Promise<GetHadoopSchemas> => {
  return apiInstance.get(`${BASE_URL}/schemas`);
};

export const getHadoopTablesBySchemaID = (
  schemaId?: string
): Promise<GetHadoopTablesBySchemaID> => {
  return apiInstance.get(`${BASE_URL}/schemas/${schemaId}/tables`);
};

export const postHadoopStore = (params: postHadoopStoreParams): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
