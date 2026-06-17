'use client';
import { createContext, useContext } from 'react';
import type { User } from '@/shared/lib';

const UserContext = createContext<User | null>(null);

export const UserProvider = UserContext.Provider;

export function useUser() {
  return useContext(UserContext);
}
