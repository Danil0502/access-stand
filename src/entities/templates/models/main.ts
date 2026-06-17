export interface GetTemplatesList {
  status: string;
  data: Array<{
    id: number;
    name: string;
    description: string;
    tags: string[];
    link: string;
  }>;
}

export interface EntitiesMainBlock {
  name: string;
  description: string;
}
