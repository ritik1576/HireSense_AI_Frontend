import React from 'react';

export default function JobDetailSkeleton() {
  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Main Content Skeleton */}
      <div className="flex-1 space-y-6">
        {/* Header */}
        <div className="card-soft rounded-3xl p-6 md:p-8 animate-pulse border border-border/30 bg-surface/30">
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-xl bg-border/20 shrink-0" />
            <div className="space-y-3 w-full">
              <div className="h-7 w-3/4 max-w-sm bg-border/20 rounded-md" />
              <div className="h-5 w-1/2 max-w-xs bg-border/15 rounded-md" />
              <div className="flex gap-2 mt-4">
                <div className="h-6 w-20 bg-border/15 rounded-md" />
                <div className="h-6 w-24 bg-border/15 rounded-md" />
              </div>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="card-soft rounded-3xl p-6 md:p-8 animate-pulse border border-border/30 bg-surface/30">
          <div className="h-6 w-48 bg-border/20 rounded-md mb-6" />
          <div className="space-y-3">
            <div className="h-4 w-full bg-border/15 rounded" />
            <div className="h-4 w-full bg-border/15 rounded" />
            <div className="h-4 w-5/6 bg-border/15 rounded" />
            <div className="h-4 w-3/4 bg-border/15 rounded" />
            <br />
            <div className="h-4 w-full bg-border/15 rounded" />
            <div className="h-4 w-4/5 bg-border/15 rounded" />
          </div>
        </div>
      </div>

      {/* Sidebar Skeleton */}
      <div className="w-full lg:w-80 shrink-0 space-y-6 hidden lg:block">
        <div className="card-soft rounded-3xl p-6 animate-pulse border border-border/30 bg-surface/30">
          <div className="h-12 w-full bg-border/20 rounded-xl mb-6" />
          <div className="space-y-5">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex gap-3 items-center">
                <div className="w-10 h-10 rounded-lg bg-border/15 shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-3 w-16 bg-border/10 rounded" />
                  <div className="h-4 w-3/4 bg-border/15 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
