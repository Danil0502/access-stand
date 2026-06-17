import { useMutation } from '@tanstack/react-query';
import { MessageString } from '@/shared/api';
import {
    postVpnAccess,
    postVpnProlongation,
    postVpnClose,
} from '@/entities/templates';
import {
    PostVpnAccessParams,
    PostVpnProlongationParams,
    PostVpnCloseParams,
} from '@/entities/templates';

export const usePostVpnAccess = () =>
    useMutation<MessageString, Error, PostVpnAccessParams>({
        mutationFn: postVpnAccess,
    });

export const usePostVpnProlongation = () =>
    useMutation<MessageString, Error, PostVpnProlongationParams>({
        mutationFn: postVpnProlongation,
    });

export const usePostVpnClose = () =>
    useMutation<MessageString, Error, PostVpnCloseParams>({
        mutationFn: postVpnClose,
    });
