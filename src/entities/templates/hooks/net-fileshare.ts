import { useQuery, useMutation } from '@tanstack/react-query';
import { MessageString } from '@/shared/api';
import { getNetFileshareRoles, postNetFileshareTaskCreate } from '@/entities/templates';
import { GetNetFileshareRoles, PostNetFileshareTaskCreateParams } from '@/entities/templates';
import { mapNetFileshareRoles } from '@/entities/templates';
import { Select } from '@/shared/api';

export const useGetNetFileshareRoles = () =>
    useQuery<GetNetFileshareRoles, Error>({
        queryKey: ['getNetFileshareRoles'],
        queryFn: getNetFileshareRoles,
        retry: 1,
        refetchOnWindowFocus: false,
    });

export const useGetNetFileshareRolesSelect = () =>
    useQuery<GetNetFileshareRoles, Error, Select[]>({
        queryKey: ['getNetFileshareRolesSelect'],
        queryFn: getNetFileshareRoles,
        retry: 1,
        refetchOnWindowFocus: false,
        select: mapNetFileshareRoles,
    });

export const usePostNetFileshareTaskCreate = () =>
    useMutation<MessageString, Error, PostNetFileshareTaskCreateParams>({
        mutationFn: postNetFileshareTaskCreate,
    });
