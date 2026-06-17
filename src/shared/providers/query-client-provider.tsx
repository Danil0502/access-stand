import React from 'react';
import { QueryClient, QueryClientProvider as BaseQueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export const QueryClientProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <BaseQueryClientProvider client={queryClient}>{children}</BaseQueryClientProvider>
);
