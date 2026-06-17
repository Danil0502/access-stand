import { ApolarFormValues } from '@/features/templates/apolar';
import { PostApolarTaskCreateParams } from '@/entities/templates';

export const mapApolarFormToApi = (v: ApolarFormValues): PostApolarTaskCreateParams => ({
    comment: v.comment?.trim() || null,
    users: v.users.map(u => ({ email: u.email, login: u.login })),
});
