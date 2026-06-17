import { TemplateSelectedUsers } from '@/entities/general';

export interface GetOmnitrackerTimeTrackingMethods {
  success: boolean;
  data: {
    id: number;
    name: string;
  }[];
}

export type GetOmnitrackerRolesByIdParams = {
  id: number;
};

export interface GetOmnitrackerWorkGroupsType {
  success: boolean;
  data: {
    id: number;
    name: string;
    code: string;
  }[];
}

export interface GetOmnitrackerRolesById {
  success: boolean;
  data: {
    id: number;
    name: string;
    tech_name: string;
    access_level?: number | null;
    additional_info: {
      is_omnitracker_synced?: boolean;
      omnitracker_group_type_id?: number;
      omnitracker_synced_at?: string;
      omnitracker_original_name?: string;
    };
  }[];
}

export interface GetOmnitrackerRolesOperu {
  success: boolean;
  data: GetOmnitrackerRolesOperuData[];
}

export interface GetOmnitrackerRolesOperuData {
  id: number;
  name: string;
  tech_name: string;
}

export type PostOmnitrackerNewUserParams = {
  users: TemplateSelectedUsers[];
  groups: {
    groupId: number;
    roleId: number;
    accessLevel: number;
    operuRoleId?: number;
  }[];
  operu_roles?: (number | null)[];
  time_tracking_method: number;
  dont_get_omni_messages?: boolean;
};

export type PostOmnitrackerChangeUserParams = {
  users: TemplateSelectedUsers[];
  groups?: {
    groupId: number;
    roleId: number;
    accessLevel: number;
  }[];
  delete_groups?: {
    groupId: number;
    roleId: number;
  }[];
  operu_roles?: (number | null)[];
  dont_get_omni_messages?: boolean;
};
