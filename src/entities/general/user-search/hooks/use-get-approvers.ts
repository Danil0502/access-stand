import { useQuery } from '@tanstack/react-query';
import { GetApprovers, GetSearchUsersParams, UnifiedUser } from '../model/types';
import { getUsersSearchApprovers } from '../api';
import { useGetUsersSearchApproverMapper } from '../model/mapper';

export const useGetApprover = (params: GetSearchUsersParams) => {
  return useQuery<GetApprovers[], Error, UnifiedUser[]>({
    queryKey: ['getUserSearchApprovers', params],
    queryFn: () => getUsersSearchApprovers(params),
    refetchOnWindowFocus: false,
    enabled: !!params,
    retry: 2,
    select: (data) => data.map(useGetUsersSearchApproverMapper),
  });
};
