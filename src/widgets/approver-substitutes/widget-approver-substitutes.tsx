import { FeatureApproverSubstitutes } from '@/features/approver-substitutes';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/ui/components/card';

type WidgetApproverSubstitutesProps = {
  title: string;
  description?: string;
};

export function WidgetApproverSubstitutes({
  title,
  description,
}: WidgetApproverSubstitutesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>

        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>

      <CardContent>
        <FeatureApproverSubstitutes />
      </CardContent>
    </Card>
  );
}