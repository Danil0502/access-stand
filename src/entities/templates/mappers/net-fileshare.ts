import {GetNetFileshareRoles, PostNetFileshareTaskCreateParams} from '@/entities/templates';
import { Select } from '@/shared/api';
import {NetFileshareFormValues} from "@/features/templates/net-fileshare";

export const mapNetFileshareRoles = (data: GetNetFileshareRoles): Select[] =>
    (data?.data ?? []).map(r => ({ label: r.name, value: r.id }));

export const mapNetFileshareFormToApi = (
    v: NetFileshareFormValues
): PostNetFileshareTaskCreateParams => ({
    disk_path: v.disk_path,
    role: Number(v.role),
    comment: v.comment?.trim() || null,
    users: v.users.map(u => ({ email: u.email, login: u.login })),
});
