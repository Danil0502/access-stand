import { useQuery, useMutation } from '@tanstack/react-query';
import { backOfficeApi } from '@/entities/templates';
import { BackOfficeTaskCreateParams } from '@/entities/templates';

export const backOfficeKeys = {
    roles: ['backoffice', 'roles'] as const,
};

export function useGetBackOfficeRoles() {
    return useQuery({
        queryKey: backOfficeKeys.roles,
        queryFn: () => backOfficeApi.getRoles(),
    });
}

export function useGetBackOfficeRolesSelect() {
    const q = useGetBackOfficeRoles();
    const options =
        q.data?.map((r) => ({
            label: r.name ?? String(r.id),
            value: r.id,
        })) ?? [];
    return { ...q, data: options };
}

export function usePostBackOfficeTaskCreate() {
    return useMutation({
        mutationFn: (payload: BackOfficeTaskCreateParams) =>
            backOfficeApi.createTask(payload),
    });
}
