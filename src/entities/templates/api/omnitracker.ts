import { apiInstance, MessageString } from '@/shared/api';
import {
  GetOmnitrackerRolesById,
  GetOmnitrackerRolesByIdParams,
  GetOmnitrackerRolesOperu,
  GetOmnitrackerTimeTrackingMethods,
  GetOmnitrackerWorkGroupsType,
  PostOmnitrackerChangeUserParams,
  PostOmnitrackerNewUserParams,
} from '@/entities/templates';

const BASE_URL = '/templates/omnitracker';

export const getOmnitrackerTimeTrackingMethods = (): Promise<GetOmnitrackerTimeTrackingMethods> => {
  return apiInstance.get(`${BASE_URL}/time-tracking-methods`);
};

export const getOmnitrackerWorkGroupsType = (): Promise<GetOmnitrackerWorkGroupsType> => {
  return apiInstance.get(`${BASE_URL}/work-groups-type`);
};

export const getOmnitrackerRolesById = (
  params: GetOmnitrackerRolesByIdParams
): Promise<GetOmnitrackerRolesById> => {
  return apiInstance.get(`${BASE_URL}/work-groups-type/${params.id}/roles`);
};

export const getOmnitrackerRolesOperu = (): Promise<GetOmnitrackerRolesOperu> => {
  return apiInstance.get(`${BASE_URL}/operu-roles`);
};

export const postOmnitrackerNewUser = (
  params: PostOmnitrackerNewUserParams
): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/new-user`, params);
};

export const postOmnitrackerChangeUser = (
  params: PostOmnitrackerChangeUserParams
): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/change-user-access`, params);
};
