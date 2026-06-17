export type GitUpUser = { email: string; login: string };
export type GitUpGroup = { name: string };

export type GitUpTaskCreateParams = {
    users: GitUpUser[];
    groups: GitUpGroup[];
};
