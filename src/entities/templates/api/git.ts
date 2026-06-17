import {
  GetGitFindByUrl,
  getGitFindByUrlParams,
  GetGitGroupsTop,
  GetGitProjects,
  GetGitSubgroups,
  postGitTaskCreateParams,
} from '@/entities/templates';
import { MessageString } from '@/shared/api';
import { apiInstance } from '@/shared/api';

const BASE_URL = '/templates/git';

export const getGitTopGroups = (): Promise<GetGitGroupsTop> => {
  return apiInstance.get(`${BASE_URL}/groups/top`);
};

export const getGitSubgroups = (groupId?: string): Promise<GetGitSubgroups> => {
  return apiInstance.get(`${BASE_URL}/groups/${groupId}/subgroups`);
};

export const getGitProjects = (groupId?: string): Promise<GetGitProjects> => {
  return apiInstance.get(`${BASE_URL}/groups/${groupId}/projects`);
};

export const getGitFindByUrl = (params: getGitFindByUrlParams): Promise<GetGitFindByUrl> => {
  return apiInstance.get(`${BASE_URL}/find-by-url`, { params });
};

export const postGitTaskCreate = (params: postGitTaskCreateParams): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
