import React from 'react';
import { CheckCheck } from 'lucide-react';
import NotificationBadge from './NotificationBadge';

export default function NotificationHeader({ title = "Notifications", subtitle = "Stay updated with your latest activities.", unreadCount = 0, onMarkAllRead }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-border/60">
      <div className="flex items-center gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl md:text-3xl text-primary font-semibold tracking-tight">
              {title}
            </h1>
            <NotificationBadge count={unreadCount} />
          </div>
          {subtitle && (
            <p className="text-sm text-foreground/60 mt-1 font-medium">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {unreadCount > 0 && (
        <button
          onClick={onMarkAllRead}
          className="btn-outline text-xs px-4 py-2 shrink-0 flex items-center gap-1.5 cursor-pointer"
        >
          <CheckCheck size={14} />
          <span>Mark All as Read</span>
        </button>
      )}
    </div>
  );
}
