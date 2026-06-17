import { GetApprovers } from '@/entities/general';
import { apiInstance } from '@/shared/api/base';
import { MessageString } from '../models';
import { postCreateFormParams } from '@/features/general/create-form/model/type';

export const getRolesTest = (): Promise<GetApprovers[]> => {
  return apiInstance.get(`/okud/approvers/search`);
};

export const postCreateForm = (params: postCreateFormParams): Promise<MessageString> => {
  return apiInstance.post(`/task/create`, params);
};
