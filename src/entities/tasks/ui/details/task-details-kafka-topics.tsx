import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/shared/ui/components/card';
import { Separator } from '@/shared/ui/components/separator';
import { KafkaTopicsDetailItem } from '@/entities/tasks';

interface KafkaTopicDetailProps {
  detail: KafkaTopicsDetailItem;
}

export const TaskDetailKafkaTopics: React.FC<KafkaTopicDetailProps> = ({ detail }) => {
  return (
    <div className="grid gap-4">
      {detail.value.map((kafka, index) => (
        <Card key={index} className="shadow-md rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <i className="fa-regular fa-circle-info text-primary"></i>
              Информация по топику
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            <div className="flex flex-wrap gap-y-3 gap-x-6">
              <div className="flex items-center gap-2 w-full">
                <i className="fa-regular fa-signature text-muted-foreground"></i>
                <span className="text-sm font-medium">Наименование топика:</span>
                <span className="text-sm">{kafka.fullTopicName}</span>
              </div>
              {kafka.block && (
                <div className="flex items-center gap-2">
                  <i className="fa-regular fa-cube text-muted-foreground"></i>
                  <span className="text-sm font-medium">Блок:</span>
                  <span className="text-sm">{kafka.block}</span>
                </div>
              )}
              {kafka.partitionCount && (
                <div className="flex items-center gap-2">
                  <i className="fa-regular fa-layer-group text-muted-foreground"></i>
                  <span className="text-sm font-medium">Партиции:</span>
                  <span className="text-sm">{kafka.partitionCount}</span>
                </div>
              )}
              {kafka.retentionPeriod && (
                <div className="flex items-center gap-2">
                  <i className="fa-regular fa-timer text-muted-foreground"></i>
                  <span className="text-sm font-medium">Время хранения:</span>
                  <span className="text-sm">{kafka.retentionPeriod} дней</span>
                </div>
              )}
              {kafka.messagesPerDay && (
                <div className="flex items-center gap-2">
                  <i className="fa-regular fa-message text-muted-foreground"></i>
                  <span className="text-sm font-medium">Сообщений:</span>
                  <span className="text-sm">{kafka.messagesPerDay}/день</span>
                </div>
              )}
              {kafka.messageSize && (
                <div className="flex items-center gap-2">
                  <i className="fa-regular fa-weight-scale text-muted-foreground"></i>
                  <span className="text-sm font-medium">Размер:</span>
                  <span className="text-sm">{kafka.messageSize} Кб</span>
                </div>
              )}
              {kafka.projectDescription && (
                <div className="flex items-center gap-2 w-full">
                  <i className="fa-regular fa-align-left text-muted-foreground"></i>
                  <span className="text-sm font-medium">Описание:</span>
                  <span className="text-sm">{kafka.projectDescription}</span>
                </div>
              )}
              {kafka.comment && (
                <div className="flex items-center gap-2 w-full">
                  <i className="fa-regular fa-quote-left text-muted-foreground"></i>
                  <span className="text-sm font-medium">Комментарий:</span>
                  <span className="text-sm">{kafka.comment}</span>
                </div>
              )}
            </div>
          </CardContent>
          {kafka.users && kafka.users.length > 0 && (
            <>
              <Separator />
              <CardFooter className="flex flex-col items-start gap-3 pt-3">
                <div className="flex items-center gap-2 text-base font-medium">
                  <i className="fa-regular fa-user-plus text-primary"></i>
                  Пользователи
                </div>
                <div className="grid gap-2 w-full">
                  {kafka.users.map((user, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <i className="fa-regular fa-user"></i>
                      {user.name}{' '}
                      <small className="text-xs text-muted-foreground">
                        (уровень доступа {user.accessLevel})
                      </small>
                    </div>
                  ))}
                </div>
              </CardFooter>
            </>
          )}
        </Card>
      ))}
    </div>
  );
};
