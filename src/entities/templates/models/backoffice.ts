export type BackOfficeRole = {
    id: number;
    name: string;
    tech_name?: string | null;
    access_level?: string | null;
    additional_info?: string | null;
};

export type BackOfficeTaskUser = {
    email: string;
    login: string;
};

export type BackOfficeTaskCreateParams = {
    comment?: string | null;
    roles: number[];
    users: BackOfficeTaskUser[];
};
