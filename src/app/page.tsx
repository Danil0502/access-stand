import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card';
import { DefaultLayoutClient } from '@/shared/layouts/default-layout-client';
// import { WidgetDowntimeCurrent } from '@/widgets/services';

export const metadata: Metadata = {
  title: 'Портал доступов',
  description: 'Портал доступов',
};


export default function Page() {
  return (
    <DefaultLayoutClient>
      <div className="grid gap-3">
        <Card>
          <CardHeader>
            <CardTitle>Главная страница</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Главная страница</p>
          </CardContent>
        </Card>
        {/* <WidgetDowntimeCurrent actionButton={false} /> */}
      </div>
    </DefaultLayoutClient>
  );
}
