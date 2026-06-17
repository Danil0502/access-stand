import { useMutation } from '@tanstack/react-query';
import { MessageString } from '@/shared/api';
import { postMailIncreaseLimitTaskCreate } from '@/entities/templates';
import { PostMailIncreaseLimitTaskCreateParams } from '@/entities/templates';

export const usePostMailIncreaseLimitTaskCreate = () => {
    return useMutation<MessageString, Error, PostMailIncreaseLimitTaskCreateParams>({
        mutationFn: postMailIncreaseLimitTaskCreate,
    });
};
