import { TemplateSelectedUsers } from '@/entities/general';

export interface GetGitGroupsTop {
  data: {
    id: number;
    name: string;
  }[];
}

export interface GetGitProjects {
  data: {
    id: number;
    name: string;
  }[];
}

export interface GetGitSubgroups {
  data: {
    id: number;
    name: string;
  }[];
}

export interface getGitFindByUrlParams {
  url: string;
}

export interface GetGitFindByUrl {
  data: {
    type: string;
    id: number;
    name: string;
    full_path: string;
  };
}

export type postGitTaskCreateParams = {
  projects?: {
    roleId: number;
    accessLevel: number;
  }[];
  groups?: {
    roleId: number;
    accessLevel: number;
  }[];
  users: TemplateSelectedUsers[];
};
