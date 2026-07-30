import React from 'react';

export default function InterviewSkeleton() {
  return (
    <div className="card-soft p-6 rounded-2xl bg-white/40 dark:bg-black/20 backdrop-blur-md border border-white/20 dark:border-white/10 animate-pulse space-y-4">
      <div className="flex items-center justify-between">
        <div className="h-4 bg-foreground/10 rounded-full w-1/4"></div>
        <div className="h-6 bg-foreground/10 rounded-full w-20"></div>
      </div>
      <div className="space-y-2">
        <div className="h-6 bg-foreground/15 rounded-md w-2/3"></div>
        <div className="h-4 bg-foreground/10 rounded-md w-1/2"></div>
      </div>
      <div className="pt-4 border-t border-foreground/5 flex justify-between items-center">
        <div className="flex gap-2">
          <div className="h-8 bg-foreground/10 rounded-full w-24"></div>
          <div className="h-8 bg-foreground/10 rounded-full w-24"></div>
        </div>
        <div className="h-4 bg-foreground/10 rounded-full w-16"></div>
      </div>
    </div>
  );
}
