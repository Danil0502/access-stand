
export type MailDistributionUser = {
    email: string;
    login: string;
};

export type PostMailDistributionGroupTaskCreateParams = {
    sender_email: string | null;
    name: string;
    address: string;
    comment: string | null;
    access_mails: string[];
    users: MailDistributionUser[];
    message?: string;
};
