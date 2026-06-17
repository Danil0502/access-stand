'use client';

import * as React from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/components/alert';
import { AlertCircle } from 'lucide-react';

export interface EntityAlertDestructiveProps extends React.ComponentProps<typeof Alert> {
  errorMessage?: string;
}

export function EntityAlertDestructive({ errorMessage }: EntityAlertDestructiveProps) {
  return (
    <Alert variant="destructive">
      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <div>
        <AlertTitle>{errorMessage || 'Неизвестная ошибка'}</AlertTitle>
        <AlertDescription>
          <span>Попробуйте:</span>
          <ul className="list-inside list-disc text-sm">
            <li>Немного подождать и обновить страницу</li>
            <li>Сообщить о случившемся в канале Mattermost</li>
          </ul>
        </AlertDescription>
      </div>
    </Alert>
  );
}
