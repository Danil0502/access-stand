// import { useQuery } from '@tanstack/react-query';
// import { getKafkaTopicsMock } from '@/__mocks__/templates/kafka/getKafkaTopicsMock';
// import { KafkaTopic, mapGetKafkaTopics } from '@/entities/templates';
// import { useMutation } from '@tanstack/react-query';
// import { postKafkaTaskCreateMock } from '@/__mocks__/templates/kafka/postKafkaTaskCreateMock';
// import { KafkaAccessPayload } from '@/entities/templates';
// import { ISelect } from '@/shared/api';

// export const useGetKafkaTopics = () => {
//   return useQuery<KafkaTopic[], Error, ISelect[]>({
//     queryKey: ['getKafkaTopics'],
//     queryFn: getKafkaTopicsMock,
//     refetchOnWindowFocus: false,
//     select: mapGetKafkaTopics,
//   });
// };

// export const usePostKafkaTaskCreate = () => {
//   return useMutation({
//     mutationFn: (payload: KafkaAccessPayload) => postKafkaTaskCreateMock(payload),
//   });
// };
