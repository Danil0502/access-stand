import { useQuery } from '@tanstack/react-query';
import {
  getGitTopGroups,
  getGitSubgroups,
  getGitProjects,
  getGitFindByUrl,
  GetGitGroupsTop,
  GetGitSubgroups,
  GetGitProjects,
  GetGitFindByUrl,
  getGitFindByUrlParams,
  mapGetGitGroupsTop,
  mapGetGitSubgroups,
  mapGetGitProjects,
} from '@/entities/templates';
import { Select } from '@/shared/api';

export const useGetGitTopGroups = () =>
  useQuery<GetGitGroupsTop, Error, Select[]>({
    queryKey: ['getGitTopGroups'],
    queryFn: getGitTopGroups,
    refetchOnWindowFocus: false,
    enabled: true,
    retry: 2,
    select: mapGetGitGroupsTop,
  });

export const useGetGitSubgroups = (groupId?: string) =>
  useQuery<GetGitSubgroups, Error, Select[]>({
    queryKey: ['getGitSubgroups', groupId],
    queryFn: () => getGitSubgroups(groupId),
    refetchOnWindowFocus: false,
    enabled: !!groupId,
    retry: 2,
    select: mapGetGitSubgroups,
  });

export const useGetGitProjects = (groupId?: string) =>
  useQuery<GetGitProjects, Error, Select[]>({
    queryKey: ['getGitProjects', groupId],
    queryFn: () => getGitProjects(groupId),
    refetchOnWindowFocus: false,
    enabled: !!groupId,
    retry: 2,
    select: mapGetGitProjects,
  });

export const useGetGitFindByUrl = (params: getGitFindByUrlParams) =>
  useQuery<GetGitFindByUrl, Error>({
    queryKey: ['getGitFindByUrl', params],
    queryFn: () => getGitFindByUrl(params),
    refetchOnWindowFocus: false,
    enabled: false,
    retry: 2,
  });
