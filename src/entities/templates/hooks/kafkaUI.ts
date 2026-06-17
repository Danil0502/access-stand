import { useQuery } from '@tanstack/react-query';
import {
    getKafkaUiGroups,
    getKafkaUiTopics,
    mapKafkaUiGroups,
    mapKafkaUiTopics,
} from '@/entities/templates';
import { GetKafkaUiGroups, GetKafkaUiTopics } from '@/entities/templates';
import { Select } from '@/shared/api';

export const useGetKafkaUiGroups = () =>
    useQuery<GetKafkaUiGroups, Error, Select[]>({
        queryKey: ['kafkaUiGroups'],
        queryFn: getKafkaUiGroups,
        select: mapKafkaUiGroups,
        refetchOnWindowFocus: false,
        retry: 2,
    });

export const useGetKafkaUiTopics = () =>
    useQuery<GetKafkaUiTopics, Error, Select[]>({
        queryKey: ['kafkaUiTopics'],
        queryFn: getKafkaUiTopics,
        select: mapKafkaUiTopics,
        refetchOnWindowFocus: false,
        retry: 2,
    });
