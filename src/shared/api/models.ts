export interface MessageString {
  success: boolean;
  message: string;
}

export interface MessageArray {
  success: boolean;
  message: [];
}

export interface Select {
  label: string | number;
  value: string | number;
  prefix: string;
}

export interface ISelect {
  label: string | number;
  value: string | number;
}

export type RolesEntity = {
  id: string | number;
  title: string;
  subtitle?: string;
  avatarUrl?: string | null;
};
