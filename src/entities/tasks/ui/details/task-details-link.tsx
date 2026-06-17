import React from 'react';
import Link from 'next/link';
import { Button } from '@/shared/ui/components/button';
import { LinkDetailItem } from '@/entities/tasks';

interface LinkDetailProps {
  detail: LinkDetailItem;
}

export const TaskDetailLink: React.FC<LinkDetailProps> = ({ detail }) => {
  if (!detail.value || detail.value.length === 0) return null;

  return (
    <div className="flex items-center gap-1">
      <span className="text-sm text-muted-foreground">{detail.label}:</span>
      {detail.label && (
        <Button asChild variant="outline" size="sm">
          <Link href={detail.value} target="_blank" rel="noopener noreferrer">
            Перейти
          </Link>
        </Button>
      )}
    </div>
  );
};
