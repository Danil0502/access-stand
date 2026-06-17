export interface WsmRole {
    id: number;
    name: string;
    tech_name: string;
    access_level: string | null;
    additional_info: {
        wsm_id: number;
        description: string;
    } | null;
}

export type GetWsmRoles = WsmRole[];

export interface GetWsmMapping {
    id: number;
    name: string;
    filials: {
        id: number;
        name: string;
    }[];
}

export interface GetWsmUser {
    email: string;
    name: string;
    position: string;
    structure: string;
}

export interface PostWsmTaskCreateParams {
    users: { email: string }[];
    roles: { roleId: string }[];
    access: {
        id: number;
        regional_center: number;
        regional_center_name: string;
        filials: number[];
        filial_names: string[];
    }[];
}