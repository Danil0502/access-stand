
export type LocalAdminUser = {
    email: string;
    login: string;
};

export type LocalAdminHost = {
    roleName: string;
};

export type PostLocalAdminTaskCreateParams = {
    date: string;
    users: LocalAdminUser[];
    hosts: LocalAdminHost[];
};
