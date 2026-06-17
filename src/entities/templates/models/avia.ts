export interface GetAviaUserRoleDataParams {
  id: number;
  name: string;
  tech_name: string;
  access_level: string | null;
  additional_info?: {
    main_user_id: number;
    deputy_user_id: number;
    description?: string;
  };
}

export interface GetAviaRoleParams {
  success: boolean;
  data: GetAviaUserRoleDataParams[];
}

export interface PostAviaDspCreateParams {
  users: { email: string; login?: string }[];
  roles: number[];
  comment?: string;
}

export interface PostAviaDspRemoveParams {
  users: { email: string; login?: string }[];
  roles: number[];
  comment?: string;
}

export interface GetAviaUserRoleParams {
  success: boolean;
  data?: [GetAviaUserRoleDataParams[]];
}
