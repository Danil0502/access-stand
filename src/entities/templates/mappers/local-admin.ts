import { PostLocalAdminTaskCreateParams } from '@/entities/templates';
import {LocalAdminFormValues} from "@/features/templates/local-admin";

export const mapLocalAdminFormToApi = (
    v: LocalAdminFormValues
): PostLocalAdminTaskCreateParams => ({
    date: v.date,
    users: v.users.map(u => ({ email: u.email, login: u.login })),
    hosts: v.hosts.map(h => ({ roleName: h.name })),
});
