export type AclRoleRef = { roleId: number };

export type PostAclNewProjectParams = {
    sender_email: string | null;
    info: {
        newProjectName: string;
        fileNameACL: string;
        wikiLink: string;
    };
    roles: {
        block: AclRoleRef[];
    };
};

export type PostAclAddInProjectParams = {
    sender_email: string | null;
    info: {
        fileNameACL: string;
    };
    roles: {
        projects: AclRoleRef[];
    };
};

export type AclServiceCheckResponse = string;
