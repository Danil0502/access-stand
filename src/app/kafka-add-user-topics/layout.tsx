import { DefaultLayoutClient } from '@/shared/layouts/default-layout-client';

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  return <DefaultLayoutClient>{children}</DefaultLayoutClient>;
}
