import { TemplateSelectedUsers } from '@/entities/general';
import { Select } from '@/shared/api';

export type postKibanaElkCreateParams = {
  tech_users?: string[];
  clusters: number[];
  spaces?: string[];
  indexes?: string[];
  users?: TemplateSelectedUsers[];
};

export interface KibanaClusterSelect extends Select {
  tech_name: string;
}

export interface KibanaClusters {
  success: boolean;
  clusters: {
    id: number;
    name: string;
    tech_name: string;
  }[];
}

export interface KibanaSpaces {
  id: string;
  name: string;
}

export interface KibanaComment {
  success: boolean;
  message: string;
}

export type KibanaClusterId = {
  clusterId?: string;
  tech_name?: string;
};
