import { Select } from '@/shared/api';
import { GetWsmRoles, GetWsmMapping } from '@/entities/templates';

export const mapWsmRolesToSelect = (roles: GetWsmRoles): Select[] =>
    roles.map(r => ({ label: r.name, value: r.id }));

export const mapWsmRegionalCentersToSelect = (rcs: GetWsmMapping[]): Select[] =>
    rcs.map(rc => ({ label: rc.name, value: rc.id }));

export const mapWsmFilialsToSelect = (rc?: GetWsmMapping): Select[] =>
    rc ? rc.filials.map(f => ({ label: f.name, value: f.id })) : [];
