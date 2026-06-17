import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/ui/components/card';
import { TaskDetailItem } from '@/entities/tasks';
import { RenderDetails } from '@/entities/tasks/ui/details/render-details';

interface ArrayDetailProps {
  detail: TaskDetailItem;
}

export const TaskDetailArray: React.FC<ArrayDetailProps> = ({ detail }) => {
  const arrayValue = detail.value as TaskDetailItem[];
  const isFlatArray = arrayValue.every((item) =>
    ['string', 'number', 'boolean'].includes(item.type)
  );

  if (isFlatArray) {
    const combinedValues = arrayValue.map((item) => item.value).join(', ');
    return (
      <div className="flex items-center gap-1">
        <span className="text-sm text-muted-foreground">{detail.label}:</span>
        <span className="text-sm">{combinedValues}</span>
      </div>
    );
  }

  return (
    <Card className="shadow-md rounded-2xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold">{detail.label}:</CardTitle>
      </CardHeader>
      <CardContent
        className={`grid gap-3 ${arrayValue.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'}`}
      >
        {arrayValue.map((item, index) => (
          <div key={index} className="rounded-lg border bg-amber-50 p-3">
            {Array.isArray(item.value) &&
              (item.value as TaskDetailItem[]).map((subItem, subIndex) => (
                <div key={subIndex} className="text-sm">
                  <RenderDetails detail={subItem} />
                </div>
              ))}
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
