import { GetSearchUsersParams, GetUsers, UnifiedUser } from '../model/types';
import { getUsersSearchMain } from '../api';
import { useGetExtcompUsersSearchMapper, useGetUsersSearchMainMapper } from '../model/mapper';
import { useQuery } from '@tanstack/react-query';
import { getExtcompUserSearch, GetExtcompUserSearchResponse } from '@/entities/templates';

export const useGetUsers = (params: GetSearchUsersParams) => {
  return useQuery<GetUsers[], Error, UnifiedUser[]>({
    queryKey: ['getUserSearchMain', params],
    queryFn: () => getUsersSearchMain(params),
    refetchOnWindowFocus: false,
    enabled: !!params,
    retry: 2,
    select: (data) => data.map(useGetUsersSearchMainMapper),
  });
};

export const useGetExtcompUsers = (params: GetSearchUsersParams) => {
  const query = params.query ?? '';

  return useQuery<GetExtcompUserSearchResponse, Error, UnifiedUser[]>({
    queryKey: ['getExtcompUsers', params],
    queryFn: () => getExtcompUserSearch(query),
    enabled: query.trim().length >= 2,
    refetchOnWindowFocus: false,
    retry: 1,
    select: (response) =>
      response.data.filter((user) => !!user.login).map(useGetExtcompUsersSearchMapper),
  });
};
