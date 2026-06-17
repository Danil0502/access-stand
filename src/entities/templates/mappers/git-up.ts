import { GitUpFormValues } from '@/features/templates/git-up';
import {GitUpTaskCreateParams} from "@/entities/templates";

export const mapGitUpFormToApi = (v: GitUpFormValues): GitUpTaskCreateParams => ({
    users: v.users.map(u => ({ email: u.email, login: u.login })),
    groups: v.groups.map(g => ({ name: g.name.trim() })),
});