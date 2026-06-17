import { useQuery } from '@tanstack/react-query';

import {
  getExtcompAccessTypes,
  getExtcompApproverSearch,
  getExtcompCompanySearch,
  getExtcompProjectsAll,
  getExtcompProjectsByCompany,
  getExtcompUserAccess,
  getExtcompUserSearch,
} from '../index';

import {
  GetExtcompApproverSearchResponse,
  GetExtcompCompanySearchResponse,
  GetExtcompProjectsResponse,
  GetExtcompUserAccessResponse,
  GetExtcompUserSearchResponse,
  ExtcompAccessType,
} from '../index';

export const useGetExtcompAccessTypes = () =>
  useQuery<ExtcompAccessType[], Error>({
    queryKey: ['getExtcompAccessTypes'],
    queryFn: getExtcompAccessTypes,
    refetchOnWindowFocus: false,
    retry: 2,
  });

export const useGetExtcompCompanySearch = (
  query: string,
  enabled = query.trim().length >= 2,
) =>
  useQuery<GetExtcompCompanySearchResponse, Error>({
    queryKey: ['getExtcompCompanySearch', query],
    queryFn: () => getExtcompCompanySearch(query),
    enabled,
    refetchOnWindowFocus: false,
    retry: 1,
  });

export const useGetExtcompUserSearch = (
  query: string,
  enabled = query.trim().length >= 2,
) =>
  useQuery<GetExtcompUserSearchResponse, Error>({
    queryKey: ['getExtcompUserSearch', query],
    queryFn: () => getExtcompUserSearch(query),
    enabled,
    refetchOnWindowFocus: false,
    retry: 1,
  });

export const useGetExtcompApproverSearch = (
  query: string,
  enabled = query.trim().length >= 2,
) =>
  useQuery<GetExtcompApproverSearchResponse, Error>({
    queryKey: ['getExtcompApproverSearch', query],
    queryFn: () => getExtcompApproverSearch(query),
    enabled,
    refetchOnWindowFocus: false,
    retry: 1,
  });

export const useGetExtcompUserAccess = (
  login?: string | null,
  enabled = !!login,
) =>
  useQuery<GetExtcompUserAccessResponse, Error>({
    queryKey: ['getExtcompUserAccess', login],
    queryFn: () => getExtcompUserAccess({ login: login as string }),
    enabled,
    refetchOnWindowFocus: false,
    retry: 1,
  });

export const useGetExtcompProjectsByCompany = (
  inn?: string | null,
  enabled = !!inn && inn.length === 10,
) =>
  useQuery<GetExtcompProjectsResponse, Error>({
    queryKey: ['getExtcompProjectsByCompany', inn],
    queryFn: () => getExtcompProjectsByCompany(inn as string),
    enabled,
    refetchOnWindowFocus: false,
    retry: 1, 
  });

export const useGetExtcompProjectsAll = () =>
  useQuery<GetExtcompProjectsResponse, Error>({
    queryKey: ['getExtcompProjectsAll'],
    queryFn: getExtcompProjectsAll,
    refetchOnWindowFocus: false,
    retry: 2,
  });
  