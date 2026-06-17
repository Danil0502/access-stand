import { useMutation } from '@tanstack/react-query';
import { MessageString } from '@/shared/api';
import { postUsbCreate, postUsbCreateParams } from '@/entities/templates';

export const usePostUsbCreate = () => {
    return useMutation<MessageString, Error, postUsbCreateParams>({
        mutationFn: postUsbCreate,
    });
};
