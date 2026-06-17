export type ApolarUser = {
    email: string;
    login: string;
};

export type PostApolarTaskCreateParams = {
    comment: string | null;
    users: ApolarUser[];
};
