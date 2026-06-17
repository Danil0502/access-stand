import { Skeleton } from '@/shared/ui/components/skeleton';
import React from 'react';

export const EntitySidebarLoading = () => {
  return (
    <div className="mt-2">
      {[...Array(3)].map((_, idx) => (
        <div key={`group1-${idx}`} className="flex items-center space-x-4 mb-4 ml-3">
          <Skeleton className="h-8 w-8 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-40" />
          </div>
        </div>
      ))}

      <Skeleton className="h-5 mb-2 mt-5 ml-2 w-35" />

      {[...Array(3)].map((_, idx) => (
        <div key={`group2-${idx}`} className="flex items-center space-x-4 mb-4 ml-3">
          <Skeleton className="h-8 w-8 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-40" />
          </div>
        </div>
      ))}
    </div>
  );
};
