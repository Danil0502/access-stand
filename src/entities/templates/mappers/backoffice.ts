import { BackOfficeFormValues } from '@/features/templates/backoffice';
import { BackOfficeTaskCreateParams } from '@/entities/templates';

export function mapBackOfficeFormToApi(values: BackOfficeFormValues): BackOfficeTaskCreateParams {
    return {
        comment: values.comment?.trim() ? values.comment.trim() : null,
        roles: values.roles.map(Number),
        users: values.users.map((u) => ({
            email: u.email.trim().toLowerCase(),
            login: u.login.trim(),
        })),
        ...(values.date_to !== '' && values.date_to != null ? { date_to: values.date_to } : {}),

    };
}
