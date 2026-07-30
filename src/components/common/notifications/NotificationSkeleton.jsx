import React from 'react';

export default function NotificationSkeleton() {
  return (
    <div className="space-y-4 w-full" aria-label="Loading notifications" role="status" aria-live="polite">
      {[1, 2, 3].map((i) => (
        <div 
          key={i} 
          className="card-soft rounded-2xl p-5 bg-surface/50 border border-border/50 flex items-start gap-4 animate-pulse"
        >
          {/* Skeleton Icon */}
          <div className="h-10 w-10 rounded-full bg-foreground/10 shrink-0" />
          
          {/* Skeleton Content */}
          <div className="flex-1 space-y-3">
            <div className="flex justify-between items-start gap-4">
              {/* Skeleton Title */}
              <div className="h-4 bg-foreground/10 rounded-md w-1/3" />
              {/* Skeleton Time */}
              <div className="h-3 bg-foreground/10 rounded-md w-16" />
            </div>
            
            {/* Skeleton Message */}
            <div className="space-y-2">
              <div className="h-3 bg-foreground/10 rounded-md w-full" />
              <div className="h-3 bg-foreground/10 rounded-md w-4/5" />
            </div>

            {/* Skeleton Badge */}
            <div className="h-5 bg-foreground/10 rounded-full w-24 mt-2" />
          </div>
        </div>
      ))}
    </div>
  );
}
