import { useMutation } from '@tanstack/react-query';
import { MessageString } from '@/shared/api';
import {
    postAclNewProject,
    postAclAddInProject,
    postAclServiceCheck,
} from '@/entities/templates';
import {
    PostAclNewProjectParams,
    PostAclAddInProjectParams,
    AclServiceCheckResponse,
} from '@/entities/templates';

export const usePostAclNewProject = () =>
    useMutation<MessageString, Error, PostAclNewProjectParams>({
        mutationFn: postAclNewProject,
    });

export const usePostAclAddInProject = () =>
    useMutation<MessageString, Error, PostAclAddInProjectParams>({
        mutationFn: postAclAddInProject,
    });

export const usePostAclServiceCheck = () =>
    useMutation<AclServiceCheckResponse, Error, void>({
        mutationFn: postAclServiceCheck as any,
    });
