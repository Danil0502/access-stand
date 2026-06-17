import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/ui/components/card';
import { Separator } from '@/shared/ui/components/separator';
import { KafkaUserDetailItem } from '@/entities/tasks';

interface KafkaUsersDetailProps {
  detail: KafkaUserDetailItem;
}

export const TaskDetailKafkaUsers: React.FC<KafkaUsersDetailProps> = ({ detail }) => {
  return (
    <Card className="shadow-md rounded-2xl">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg">
          <i className="fa-regular fa-user-plus text-primary"></i>
          Информация по новым пользователям
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {detail.value.map((user, index) => (
          <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
            <i className="fa-regular fa-user text-muted-foreground"></i>
            <span className="text-sm font-medium">{user.name}</span>
            <small className="text-xs text-muted-foreground">
              (уровень доступа {user.accessLevel})
            </small>
            {user.ip && <span className="text-xs text-muted-foreground">/ IP: {user.ip}</span>}
            {index !== detail.value.length - 1 && <Separator className="my-1" />}
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
