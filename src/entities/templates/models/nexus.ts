export type GetNexusRepository = {
  success: boolean;
  types: {
    id: number;
    name: string;
  }[];
};

export interface postNexusTaskCreateParams {
  repositories: {
    name: string;
    type: number;
    tech_user: {
      name: string;
      create: boolean;
    };
  }[];
}
