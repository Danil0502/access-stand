import { useMutation } from '@tanstack/react-query';
import { MessageString } from '@/shared/api';
import { postApolarTaskCreate } from '@/entities/templates';
import { PostApolarTaskCreateParams } from '@/entities/templates';

export const usePostApolarTaskCreate = () =>
    useMutation<MessageString, Error, PostApolarTaskCreateParams>({
        mutationFn: postApolarTaskCreate,
    });
