'use client';

import { useUser } from '@/shared/context/user-context';

export function useHasRoleClient(roles: string | string[]): boolean {
  const user = useUser();
  if (!user) return false;

  const required = Array.isArray(roles) ? roles : [roles];
  return user.roles.some((r: string) => required.includes(r));
}
