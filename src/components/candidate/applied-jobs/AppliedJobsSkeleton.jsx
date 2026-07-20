import React from 'react';

export default function AppliedJobsSkeleton() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="card-soft rounded-2xl p-5 bg-surface/30 animate-pulse border border-border/30">
          <div className="flex items-start justify-between mb-4">
            <div className="space-y-2 w-full max-w-[70%]">
              <div className="h-5 w-3/4 bg-border/20 rounded" />
              <div className="h-4 w-1/2 bg-border/15 rounded" />
            </div>
            <div className="h-6 w-20 bg-border/20 rounded-full" />
          </div>
          
          <div className="space-y-3 mb-5">
            <div className="flex gap-2">
              <div className="h-6 w-20 bg-border/15 rounded-md" />
              <div className="h-6 w-24 bg-border/15 rounded-md" />
            </div>
            <div className="h-4 w-full bg-border/15 rounded" />
            <div className="h-4 w-5/6 bg-border/15 rounded" />
          </div>

          <div className="pt-4 border-t border-border/20 flex justify-between items-center">
            <div className="h-4 w-24 bg-border/15 rounded" />
            <div className="h-9 w-28 bg-border/20 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}
