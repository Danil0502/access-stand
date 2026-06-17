export type User =
  | {
      fullName: string;
      email: string;
      roles: string[];
    }
  | null
  | undefined;
