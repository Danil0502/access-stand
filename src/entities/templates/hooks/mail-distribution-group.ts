import { useMutation } from '@tanstack/react-query';

import {
    postMailDistributionGroupTaskCreate,
    PostMailDistributionGroupTaskCreateParams
} from "@/entities/templates";
import {MessageString} from "@/shared/api";

export const usePostMailDistributionGroupTaskCreate = () =>
    useMutation<MessageString, Error, PostMailDistributionGroupTaskCreateParams>({
        mutationFn: postMailDistributionGroupTaskCreate,
    });
