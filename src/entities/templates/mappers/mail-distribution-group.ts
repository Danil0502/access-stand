import {PostMailDistributionGroupTaskCreateParams} from "@/entities/templates/models/mail-distribution-group";
import {MailDistributionGroupFormValues} from "@/features/templates/mail-distribution-group";

export function mapFormToApi(
    v: MailDistributionGroupFormValues
): PostMailDistributionGroupTaskCreateParams {
    return {
        sender_email: v.sender_email?.trim() || null,
        name: v.name,
        address: v.address,
        comment: v.comment?.trim() || null,
        access_mails: v.access_mails,
        users: v.users.map((u) => ({ email: u.email, login: u.login })),
    };
}
