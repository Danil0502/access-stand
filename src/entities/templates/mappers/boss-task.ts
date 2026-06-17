import type { GetBossRolesResponse, BossRole } from '@/entities/templates';
import type { Select } from '@/shared/api';

export const mapBossRolesToSelect = (data: GetBossRolesResponse): Select[] => {
    const roles: BossRole[] = Array.isArray(data) ? data : (data?.roles ?? []);
    return roles.map((r) => ({ value: r.id, label: r.name }));
};
