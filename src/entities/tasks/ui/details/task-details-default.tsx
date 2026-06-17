import { JsonCard } from '@/shared/ui/components/json-viewer';
import React from 'react';

interface DefaultDetailProps {
  detail: any;
}

export const TaskDetailDefault: React.FC<DefaultDetailProps> = ({ detail }) => (
  <>
    <div className="text-sm">
      <span className="text-muted-foreground">{detail.label}:</span>
      <div className="font-mono whitespace-pre-wrap break-words max-h-[60vh] max-w-[580px] overflow-auto">
        <JsonCard value={detail.value} />
      </div>
    </div>
  </>
);
