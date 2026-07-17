import React from 'react';

export function CardSkeleton() {
  return (
    <div className="card-soft rounded-3xl p-6 bg-surface/40 border border-border/50 space-y-4 animate-pulse">
      <div className="flex justify-between items-center">
        <div className="h-10 w-10 bg-surface-strong rounded-full"></div>
        <div className="h-5 w-16 bg-surface-strong rounded-full"></div>
      </div>
      <div className="space-y-2">
        <div className="h-6 w-24 bg-surface-strong rounded"></div>
        <div className="h-4 w-40 bg-surface-strong rounded"></div>
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="card-soft rounded-3xl overflow-hidden bg-surface/30 border border-border/50 animate-pulse">
      <div className="px-6 py-5 border-b border-border/50 bg-surface/60 h-16 flex items-center justify-between">
        <div className="h-5 w-32 bg-surface-strong rounded"></div>
        <div className="h-5 w-20 bg-surface-strong rounded"></div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <tbody className="divide-y divide-border/40">
            {Array.from({ length: rows }).map((_, i) => (
              <tr key={i} className="h-16">
                <td className="px-6 py-4"><div className="h-4 w-28 bg-surface-strong rounded"></div></td>
                <td className="px-6 py-4"><div className="h-4 w-24 bg-surface-strong rounded"></div></td>
                <td className="px-6 py-4"><div className="h-4 w-16 bg-surface-strong rounded"></div></td>
                <td className="px-6 py-4"><div className="h-4 w-20 bg-surface-strong rounded"></div></td>
                <td className="px-6 py-4 text-right"><div className="h-8 w-16 bg-surface-strong rounded-lg ml-auto"></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="grid lg:grid-cols-[300px_1fr] gap-8 animate-pulse">
      <div className="card-soft rounded-3xl p-8 bg-surface/50 border border-border/50 text-center flex flex-col items-center h-fit space-y-4">
        <div className="h-32 w-32 bg-surface-strong rounded-full"></div>
        <div className="h-6 w-28 bg-surface-strong rounded"></div>
        <div className="h-4 w-40 bg-surface-strong rounded"></div>
        <div className="h-10 w-full bg-surface-strong rounded-xl"></div>
      </div>
      <div className="space-y-6">
        <div className="card-soft rounded-3xl p-8 bg-surface/50 border border-border/50 space-y-4">
          <div className="h-6 w-40 bg-surface-strong rounded"></div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="h-4 w-20 bg-surface-strong rounded"></div>
              <div className="h-10 w-full bg-surface-strong rounded-xl"></div>
            </div>
            <div className="space-y-2">
              <div className="h-4 w-20 bg-surface-strong rounded"></div>
              <div className="h-10 w-full bg-surface-strong rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoadingSkeleton({ type = 'card', rows }) {
  if (type === 'table') return <TableSkeleton rows={rows} />;
  if (type === 'profile') return <ProfileSkeleton />;
  return <CardSkeleton />;
}
