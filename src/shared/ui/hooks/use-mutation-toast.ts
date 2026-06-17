import { useMutation, UseMutationOptions, useQueryClient, QueryKey } from '@tanstack/react-query';
import { toast } from 'sonner';
import React from 'react';

type BackendResponse = {
  success?: boolean | 'success' | 'false';
  status?: boolean | 'success' | 'false';
  message: string | string[] | { [key: string]: string }[];
};

type MutationFn<TVariables, TData extends BackendResponse> = (
  variables: TVariables
) => Promise<TData>;

function formatMessage(message: BackendResponse['message']) {
  if (typeof message === 'string') return message;
  if (Array.isArray(message)) {
    return message
      .map((item) => {
        if (typeof item === 'string') return item;
        if (typeof item === 'object') return Object.values(item).join(', ');
        return '';
      })
      .join('\n');
  }
  return 'Произошла неизвестная ошибка';
}

interface UseMutationToastOptions<TData, TError, TVariables>
  extends UseMutationOptions<TData, TError, TVariables> {
  resetForm?: () => void;
  successDuration?: number;
  errorDuration?: number;
  invalidateKeys?: QueryKey[];
}

export function useMutationToast<
  TData extends BackendResponse,
  TError = unknown,
  TVariables = void,
>(
  mutationFn: MutationFn<TVariables, TData>,
  options?: UseMutationToastOptions<TData, TError, TVariables>
) {
  const queryClient = useQueryClient();

  const {
    resetForm,
    successDuration = 5000,
    errorDuration = 10000,
    invalidateKeys = [],
    onSuccess,
    onError,
    ...rest
  } = options ?? {};

  return useMutation<TData, TError, TVariables>({
    mutationFn: async (variables) => {
      const toastId = toast.loading('Загрузка...');
      try {
        const response = await mutationFn(variables);
        const isSuccess = response.success === true || response.status === 'success';

        if (isSuccess) {
          toast.success(formatMessage(response.message), {
            id: toastId,
            duration: successDuration,
            style: {
              '--normal-bg':
                'color-mix(in oklab, light-dark(var(--color-green-600), var(--color-green-400)) 10%, var(--background))',
              '--normal-text': 'light-dark(var(--color-green-600), var(--color-green-400))',
              '--normal-border': 'light-dark(var(--color-green-600), var(--color-green-400))',
            } as React.CSSProperties,
          });
        } else {
          toast.error(formatMessage(response.message), {
            id: toastId,
            duration: errorDuration,
            style: {
              '--normal-bg':
                'color-mix(in oklab, light-dark(var(--color-amber-600), var(--color-amber-400)) 10%, var(--background))',
              '--normal-text': 'light-dark(var(--color-amber-600), var(--color-amber-400))',
              '--normal-border': 'light-dark(var(--color-amber-600), var(--color-amber-400))',
            } as React.CSSProperties,
          });
        }

        return response;
      } catch (error: any) {
        toast.error('Произошла ошибка: ' + (error?.response?.data?.message ?? error.message), {
          id: toastId,
          duration: errorDuration,
          style: {
            '--normal-bg': 'color-mix(in oklab, var(--destructive) 10%, var(--background))',
            '--normal-text': 'var(--destructive)',
            '--normal-border': 'var(--destructive)',
          } as React.CSSProperties,
        });
        throw error;
      }
    },
    onSuccess: async (data, variables, context) => {
      const isSuccess =
        data.success === true ||
        data.success === 'success' ||
        data.status === true ||
        data.status === 'success';
      if (isSuccess && typeof resetForm === 'function') resetForm();
      await Promise.all(
        invalidateKeys.map((key) => queryClient.invalidateQueries({ queryKey: key }))
      );
      onSuccess?.(data, variables, context);
    },
    onError: (error, variables, context) => {
      onError?.(error, variables, context);
    },
    ...rest,
  });
}
