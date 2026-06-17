import { CorporatePortalFormValues } from '@/features/templates/corporate-portal';
import { PostCorporatePortalTaskCreateParams } from '@/entities/templates';

export const mapCorporatePortalFormToApi = (v: CorporatePortalFormValues): PostCorporatePortalTaskCreateParams => ({
    comment: v.comment?.trim() || null,
    users: v.users.map(u => ({ email: u.email, login: u.login })),
});