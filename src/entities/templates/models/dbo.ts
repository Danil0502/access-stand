import { TemplateSelectedUsers } from '@/entities/general';

export interface DboAction {
  id: number;
  action_name: string;
}

export interface DboRole {
  id: number;
  role_name: string;
}

export interface GetDboActions {
  actions: DboAction[];
  success: boolean;
  error?: string;
}

export interface GetDboRoles {
  roles: DboRole[];
  success: boolean;
  error?: string;
}

export interface GetDboHosts {
  hosts?: Array<{
    hostName: string;
    owner: {
      employee: string;
      position: string;
      department: string;
      email: string;
    };
    manager: {
      employee: string;
      position: string;
      department: string;
      email: string;
    };
    os: string;
    ip: string;
  }>;
  success: boolean;
  error?: string;
}

export type postDboTaskCreateParams = {
  action_id: number;
  users: TemplateSelectedUsers[];
  hosts: {
    name: string;
    role: number;
  }[];
  install_po?: boolean;
  clients_bank?: boolean;
  comment?: string;
};
