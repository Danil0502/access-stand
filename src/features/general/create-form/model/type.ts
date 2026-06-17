import { TemplateSelectedUsers } from "@/entities/general";

export type postCreateFormParams = {
  users: TemplateSelectedUsers[];
  fullName: string;
  fullName2: string;
  fullName3: string;
  comment: string;
  date: string;
  roles: TemplateSelectedUsers[];
  combobox: number[];
};
