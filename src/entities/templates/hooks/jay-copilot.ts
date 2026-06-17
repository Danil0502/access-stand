import { useQuery } from '@tanstack/react-query';
import {
  GetJayCopilotGroupCheck,
  getJayCopilotGroupCheck,
  postJayCopilotCreate,
  postJayCopilotCreateParams
} from '@/entities/templates';
import { useMutation } from '@tanstack/react-query';
import {MessageString} from "@/shared/api";

export const useGetJayCopilotGroupCheck = (login: string) => {
  return useQuery<GetJayCopilotGroupCheck, Error>({
    queryKey: ['getJayCopilotGroupCheck', login],
    queryFn: () => getJayCopilotGroupCheck(login),
    enabled: !!login,
    refetchOnWindowFocus: false,
    retry: 1,
  });
};

export const usePostJayCopilotCreate = () => {
  return useMutation<MessageString, Error, postJayCopilotCreateParams>({
    mutationFn: postJayCopilotCreate,
  });
};