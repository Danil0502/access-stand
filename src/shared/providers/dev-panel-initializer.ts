'use client';

import { useEffect } from 'react';
import { useMockStore } from '@/shared/lib/use-mock-store';
import { useUser } from '@/shared/context/user-context';

export const MockStoreInitializer = () => {
  const user = useUser();
  const init = useMockStore((state) => state.init);

  useEffect(() => {
    if (user?.roles) {
      init(user.roles);
    }
  }, [user, init]);

  return null;
};
