import { PostMailIncreaseLimitTaskCreateParams } from '@/entities/templates';
import { MailIncreaseLimitFormValues } from '@/features/templates/limit-mail-box';

export const mapMailIncreaseLimitFormToApi = (
    v: MailIncreaseLimitFormValues
): PostMailIncreaseLimitTaskCreateParams => ({
    changing_email: v.changing_email.trim(),
    comment: (v.comment?.trim() ?? '') === '' ? null : v.comment!.trim(),
});
