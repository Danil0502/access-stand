import { getUserServer } from '@/shared/lib/get-user.server';
import { ClientUserProvider } from './client-user-provider';

export default async function UserProviderWrapper({ children }: { children: React.ReactNode }) {
  const user = await getUserServer();
  return <ClientUserProvider user={user}>{children}</ClientUserProvider>;
}
