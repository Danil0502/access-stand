import { apiInstance } from '@/shared/api';

import {
  ApproverSubstituteMutationResponse,
  GetApproverSubstituteByIdDTO,
  GetApproverSubstitutesDTO,
  PostApproverSubstituteParams,
  PutApproverSubstituteParams,
} from '../index';

const BASE_URL = '/approver-substitutes';

export const getApproverSubstitutes =
  (): Promise<GetApproverSubstitutesDTO> => {
    return apiInstance.get(BASE_URL);
  };

export const getApproverSubstituteById = (
  id: number,
): Promise<GetApproverSubstituteByIdDTO> => {
  return apiInstance.get(`${BASE_URL}/${id}`);
};

export const postApproverSubstitute = (
  params: PostApproverSubstituteParams,
): Promise<ApproverSubstituteMutationResponse> => {
  return apiInstance.post(BASE_URL, params);
};

export const putApproverSubstitute = ({
  id,
  substitute_user_id,
}: PutApproverSubstituteParams): Promise<ApproverSubstituteMutationResponse> => {
  return apiInstance.put(`${BASE_URL}/${id}`, {
    substitute_user_id,
  });
};

export const deleteApproverSubstitute = (
  id: number,
): Promise<ApproverSubstituteMutationResponse> => {
  return apiInstance.delete(`${BASE_URL}/${id}`);
};