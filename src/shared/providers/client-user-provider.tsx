'use client';
import { UserProvider } from '@/shared/context/user-context';
import type { User } from '@/shared/lib';

export const ClientUserProvider = ({
  user,
  children,
}: {
  user?: User | null;
  children: React.ReactNode;
}) => {
  return <UserProvider value={user}>{children}</UserProvider>;
};
