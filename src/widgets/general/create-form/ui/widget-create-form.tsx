import { FeatureCreateForm } from '@/features/general/create-form/ui/feature-create-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card';

export const WidgetCreateForm = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Form</CardTitle>
      </CardHeader>
      <CardContent>
        <FeatureCreateForm />
      </CardContent>
    </Card>
  );
};
