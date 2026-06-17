import { useMutation, useQuery } from '@tanstack/react-query';

import {
  deleteApproverSubstitute,
  getApproverSubstituteById,
  getApproverSubstitutes,
  postApproverSubstitute,
  putApproverSubstitute,
} from '../api';

import {
  deleteApproverSubstituteMock,
  getApproverSubstituteByIdMock,
  getApproverSubstitutesMock,
  postApproverSubstituteMock,
  putApproverSubstituteMock,
} from '@/__mocks__/approver-substitutes/approver-substitutes.mock';

import {
  ApproverSubstituteMutationResponse,
  GetApproverSubstituteByIdDTO,
  GetApproverSubstitutesDTO,
  PostApproverSubstituteParams,
  PutApproverSubstituteParams,
} from '../index';

const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === 'true';

export const approverSubstitutesQueryKeys = {
  all: ['approver-substitutes'] as const,
  list: () => [...approverSubstitutesQueryKeys.all, 'list'] as const,
  detail: (id?: number) =>
    [...approverSubstitutesQueryKeys.all, 'detail', id] as const,
};

export const useGetApproverSubstitutes = (enabled = true) =>
  useQuery<GetApproverSubstitutesDTO, Error>({
    queryKey: approverSubstitutesQueryKeys.list(),
    queryFn: () => {
      if (USE_MOCKS) {
        return Promise.resolve(getApproverSubstitutesMock());
      }

      return getApproverSubstitutes();
    },
    enabled,
    refetchOnWindowFocus: false,
    retry: 2,
  });

export const useGetApproverSubstituteById = (id?: number) =>
  useQuery<GetApproverSubstituteByIdDTO, Error>({
    queryKey: approverSubstitutesQueryKeys.detail(id),
    queryFn: () => {
      if (USE_MOCKS) {
        return Promise.resolve(getApproverSubstituteByIdMock(Number(id)));
      }

      return getApproverSubstituteById(Number(id));
    },
    enabled: !!id,
    refetchOnWindowFocus: false,
    retry: 2,
  });

export const usePostApproverSubstitute = () =>
  useMutation<
    ApproverSubstituteMutationResponse,
    Error,
    PostApproverSubstituteParams
  >({
    mutationFn: (params) => {
      if (USE_MOCKS) {
        return Promise.resolve(postApproverSubstituteMock(params));
      }

      return postApproverSubstitute(params);
    },
  });

export const usePutApproverSubstitute = () =>
  useMutation<
    ApproverSubstituteMutationResponse,
    Error,
    PutApproverSubstituteParams
  >({
    mutationFn: (params) => {
      if (USE_MOCKS) {
        return Promise.resolve(putApproverSubstituteMock(params));
      }

      return putApproverSubstitute(params);
    },
  });

export const useDeleteApproverSubstitute = () =>
  useMutation<ApproverSubstituteMutationResponse, Error, number>({
    mutationFn: (id) => {
      if (USE_MOCKS) {
        return Promise.resolve(deleteApproverSubstituteMock(id));
      }

      return deleteApproverSubstitute(id);
    },
  });