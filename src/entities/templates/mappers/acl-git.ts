import {
    AclAddInProjectFormValues,
    AclNewProjectFormValues,
} from '@/features/templates/acl-git';
import {
    PostAclAddInProjectParams,
    PostAclNewProjectParams,
} from '@/entities/templates';

export const mapAclNewFormToApi = (v: AclNewProjectFormValues): PostAclNewProjectParams => ({
    sender_email: v.sender_email?.trim() || null,
    info: {
        newProjectName: v.newProjectName,
        fileNameACL: v.fileNameACL,
        wikiLink: v.wikiLink,
    },
    roles: { block: v.blockRoleIds.map((id) => ({ roleId: id })) },
});

export const mapAclAddFormToApi = (v: AclAddInProjectFormValues): PostAclAddInProjectParams => ({
    sender_email: v.sender_email?.trim() || null,
    info: { fileNameACL: v.fileNameACL },
    roles: { projects: v.projectRoleIds.map((id) => ({ roleId: id })) },
});
