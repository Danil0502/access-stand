import { useMutation } from '@tanstack/react-query';
import { MessageString } from '@/shared/api';
import { postOpentextSyncCreate, postOpentextSyncCreateParams } from '@/entities/templates';

export const usePostOpentextSyncCreate = () => {
    return useMutation<MessageString, Error, postOpentextSyncCreateParams>({
        mutationFn: postOpentextSyncCreate,
    });
};
