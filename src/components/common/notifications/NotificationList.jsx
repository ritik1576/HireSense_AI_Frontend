import React from 'react';
import NotificationCard from './NotificationCard';
import NotificationSkeleton from './NotificationSkeleton';
import NotificationEmptyState from './NotificationEmptyState';

export default function NotificationList({ 
  notifications = [], 
  isLoading = false, 
  onMarkRead, 
  onDelete, 
  onViewDetails 
}) {
  if (isLoading) {
    return <NotificationSkeleton />;
  }

  if (notifications.length === 0) {
    return <NotificationEmptyState />;
  }

  return (
    <div className="space-y-4">
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          notification={notification}
          onMarkRead={() => onMarkRead(notification.id)}
          onDelete={() => onDelete(notification.id)}
          onViewDetails={() => onViewDetails(notification)}
        />
      ))}
    </div>
  );
}
