
export type BossUser = {
    email: string;
    login: string;
    fullname?: string | null;
};

export type PostBossTaskCreateParams = {
    comment?: string | null;
    roles: number[];
    users: BossUser[];
};

export type BossRole = {
    id: number;
    name: string;
};

export type GetBossRolesResponse =
    | BossRole[]
    | { roles: BossRole[] };
