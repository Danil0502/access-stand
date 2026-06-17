export interface postKaitenTaskParams {
  roles: {
    spaces: {
      roleId: string;
    }[];
  };
  users: {
    email: string;
    login?: string;
  }[];
}

export interface GetKaitenSpaces {
  success: boolean;
  data: {
    id: string;
    name: string;
  }[];
}
