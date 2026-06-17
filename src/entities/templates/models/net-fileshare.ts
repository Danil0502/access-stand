export type NetFileshareRole = {
    id: number;
    name: string;
    tech_name: string;
    access_level: string | null;
    additional_info: string | null;
};

export type GetNetFileshareRoles = {
    success: boolean;
    data: NetFileshareRole[];
};

export type NetFileshareUser = {
    email: string;
    login: string;
};

export type PostNetFileshareTaskCreateParams = {
    disk_path: string;
    role: number;
    comment: string | null;
    users: NetFileshareUser[];
};