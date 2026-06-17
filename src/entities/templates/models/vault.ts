export interface GetVaultProjects {
  success: boolean;
  teams: string[];
}

export interface GetVaultNamespaces {
  success: boolean;
  namespaces: string[];
}

export interface GetVaultSections {
  success: boolean;
  sections: GetVaultSectionsData[];
}

export interface GetVaultSectionsData {
  id: number;
  name: string;
}

export interface GetVaultRoles {
  success: boolean;
  roles: {
    id: number;
    name: string;
  }[];
}

export interface GetVaultEnvironments {
  success: boolean;
  environments: {
    id: number;
    name: string;
  }[];
}

export type postVaultCreateParams = {
  type: 'standalone' | 'kubernetes';
  team: string;
  k8s_namespaces?: string;
  standalone_application?: string;
  standalone_ip?: string[];
  standalone_secrets?: string;
  description?: string;
  vault_sections: number[];
  rights: number;
  environments?: number;
  vault_subsection?: string;
};
