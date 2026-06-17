import { apiInstance } from '@/shared/api';

import {
  GetExtcompApproverSearchResponse,
  GetExtcompCompanySearchResponse,
  GetExtcompProjectsResponse,
  GetExtcompUserAccessParams,
  GetExtcompUserAccessResponse,
  GetExtcompUserSearchResponse,
  PostExtcompProjectCreateParams,
  PostExtcompProjectCreateResponse,
  PostExtcompTaskBlockParams,
  PostExtcompTaskCreateParams,
  PostExtcompTaskExtendParams,
  PostExtcompTaskModifyParams,
  PostExtcompTaskResetPasswordParams,
  PostExtcompTaskResetPkiQrParams,
  PutExtcompProjectApproverParams,
  PutExtcompProjectApproverResponse,
  ExtcompAccessType,
  ExtcompTaskResponse,
  ExtcompSimpleTaskResponse,
} from '../index';

const BASE_URL = '/extcomp';

export const getExtcompAccessTypes = (): Promise<ExtcompAccessType[]> => {
  return apiInstance.get(`${BASE_URL}/access-types`);
};

export const getExtcompCompanySearch = (
  query: string,
): Promise<GetExtcompCompanySearchResponse> => {
  return apiInstance.get(`${BASE_URL}/company-search/search`, {
    params: { query },
  });
};

export const getExtcompUserSearch = (
  query: string,
): Promise<GetExtcompUserSearchResponse> => {
  return apiInstance.get(`${BASE_URL}/user-search`, {
    params: { query },
  });
};

export const getExtcompApproverSearch = (
  query: string,
): Promise<GetExtcompApproverSearchResponse> => {
  return apiInstance.get(`${BASE_URL}/approver-search`, {
    params: { query },
  });
};

export const getExtcompUserAccess = ({
  login,
}: GetExtcompUserAccessParams): Promise<GetExtcompUserAccessResponse> => {
  return apiInstance.get(`${BASE_URL}/user-access`, {
    params: { login },
  });
};

export const getExtcompProjectsByCompany = (
  inn: string,
): Promise<GetExtcompProjectsResponse> => {
  return apiInstance.get(`${BASE_URL}/projects/by-company/${inn}`);
};

export const getExtcompProjectsAll = (): Promise<GetExtcompProjectsResponse> => {
  return apiInstance.get(`${BASE_URL}/projects/all`);
};

export const postExtcompProjectCreate = (
  params: PostExtcompProjectCreateParams,
): Promise<PostExtcompProjectCreateResponse> => {
  return apiInstance.post(`${BASE_URL}/projects`, params);
};

export const putExtcompProjectApprover = ({
  id,
  approver_login,
}: PutExtcompProjectApproverParams): Promise<PutExtcompProjectApproverResponse> => {
  return apiInstance.put(`${BASE_URL}/projects/${id}/approver`, {
    approver_login,
  });
};

export const postExtcompTaskCreate = (
  params: PostExtcompTaskCreateParams,
): Promise<ExtcompTaskResponse> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};

export const postExtcompTaskExtend = (
  params: PostExtcompTaskExtendParams,
): Promise<ExtcompTaskResponse> => {
  return apiInstance.post(`${BASE_URL}/task/extend`, params);
};

export const postExtcompTaskModify = (
  params: PostExtcompTaskModifyParams,
): Promise<ExtcompTaskResponse> => {
  return apiInstance.post(`${BASE_URL}/task/modify`, params);
};

export const postExtcompTaskBlock = (
  params: PostExtcompTaskBlockParams,
): Promise<ExtcompSimpleTaskResponse> => {
  return apiInstance.post(`${BASE_URL}/task/block`, params);
};

export const postExtcompTaskResetPassword = (
  params: PostExtcompTaskResetPasswordParams,
): Promise<ExtcompSimpleTaskResponse> => {
  return apiInstance.post(`${BASE_URL}/task/reset-password`, params);
};

export const postExtcompTaskResetPkiQr = (
  params: PostExtcompTaskResetPkiQrParams,
): Promise<ExtcompSimpleTaskResponse> => {
  return apiInstance.post(`${BASE_URL}/task/reset-pki-qr`, params);
};