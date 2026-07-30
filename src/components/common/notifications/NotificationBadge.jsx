import React from 'react';

export default function NotificationBadge({ count, className = '' }) {
  if (!count || count <= 0) return null;

  return (
    <span
      className={`inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-[10px] font-bold text-white bg-accent rounded-full shadow-sm animate-scale-in select-none ${className}`}
      aria-label={`${count} unread notifications`}
    >
      {count > 99 ? '99+' : count}
    </span>
  );
}
