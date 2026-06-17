export type CorporatePortalUser = {
    email: string;
    login: string;
};

export type PostCorporatePortalTaskCreateParams = {
    comment: string | null;
    users: CorporatePortalUser[];
};