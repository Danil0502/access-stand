import { useMutation } from '@tanstack/react-query';
import { MessageString } from '@/shared/api';
import { postLocalAdminTaskCreate, findLocalAdminHost } from '@/entities/templates';
import { PostLocalAdminTaskCreateParams } from '@/entities/templates';

export const usePostLocalAdminTaskCreate = () =>
    useMutation<MessageString, Error, PostLocalAdminTaskCreateParams>({
        mutationFn: postLocalAdminTaskCreate,
    });

export const useFindLocalAdminHost = () =>
    useMutation<string, Error, string>({
        mutationFn: findLocalAdminHost,
    });
