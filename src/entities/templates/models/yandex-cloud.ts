import { TemplateSelectedUsers } from '@/entities/general';

export interface GetYandexCloudRoles {
  success: boolean;
  data: {
    id: number;
    name: string;
    tech_name: string;
  }[];
}

export interface GetYandexCloudFolders {
  success: boolean;
  data: {
    folder: string;
  }[];
}
export type postYandexCloudCreateAccountParams = {
  users: TemplateSelectedUsers[];
  comment?: string;
  folders: { roleName: string; accessLevel: number[] }[];
};

export type postYandexCloudCreateServiceAccountParams = {
  tech_user_name: string;
  tech_user_create: boolean;
  comment?: string;
  folders: { roleName: string; accessLevel: number[] }[];
};

export type postYandexCloudCreateFolderParams = {
  users: TemplateSelectedUsers[];
  comment?: string;
  folders: {
    block: string;
    team: string;
    env: number;
    name: string;
    network: boolean;
    availability_zones: string[];
    description: string;
  }[];
};

export interface GetYandexCloudEnv {
  success: boolean;
  data: {
    id: number;
    name: string;
    tech_name: string;
  }[];
}

export interface GetYandexCloudBlock {
  success: boolean;
  data: {
    id: number;
    name: string;
    tech_name: string;
  }[];
}
