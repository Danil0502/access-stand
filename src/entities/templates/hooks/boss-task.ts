import { useQuery } from '@tanstack/react-query';
import type { Select } from '@/shared/api';
import { bossApi, mapBossRolesToSelect, GetBossRolesResponse } from '@/entities/templates';

export const useGetBossRolesSelect = () =>
    useQuery<GetBossRolesResponse, Error, Select[]>({
        queryKey: ['bossRoles'],
        queryFn: bossApi.getRoles,
        select: mapBossRolesToSelect,
        refetchOnWindowFocus: false,
        retry: 2,
        staleTime: 5 * 60 * 1000,
    });
