import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RecruiterLayout from '../../layouts/RecruiterLayout';
import PageContainer from '../../components/common/PageContainer';
import NotificationHeader from '../../components/common/notifications/NotificationHeader';
import NotificationFilter from '../../components/common/notifications/NotificationFilter';
import NotificationList from '../../components/common/notifications/NotificationList';
import DeleteConfirmationModal from '../../components/common/notifications/DeleteConfirmationModal';
import { 
  getNotifications, 
  getUnreadCount, 
  markNotificationRead, 
  markAllNotificationsRead, 
  deleteNotification 
} from '../../services/notificationService';
import { AlertCircle, RefreshCw, Clock, X } from 'lucide-react';

export default function Notifications() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const LIMIT = 10;

  // Filter state
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  // Helper to normalize backend notification envelopes
  const parseNotificationsResponse = (res) => {
    let list = [];
    let pages = 1;
    if (Array.isArray(res)) {
      list = res;
    } else if (res && typeof res === 'object') {
      const body = res.data !== undefined ? res.data : res;
      if (Array.isArray(body)) {
        list = body;
      } else if (body && typeof body === 'object') {
        list = body.notifications || body.data || [];
        pages = body.totalPages || body.pages || 1;
      }
    }
    return { list, pages };
  };

  const parseUnreadCount = (res) => {
    if (typeof res === 'number') return res;
    if (res && typeof res === 'object') {
      const body = res.data !== undefined ? res.data : res;
      if (typeof body === 'number') return body;
      if (body && typeof body === 'object') {
        if (body.count !== undefined) return body.count;
        if (body.unreadCount !== undefined) return body.unreadCount;
      }
    }
    return 0;
  };

  const loadInitialData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const [notifRes, unreadRes] = await Promise.all([
        getNotifications(1, LIMIT),
        getUnreadCount()
      ]);

      const { list, pages } = parseNotificationsResponse(notifRes);
      setNotifications(list);
      setTotalPages(pages);
      setCurrentPage(1);

      setUnreadCount(parseUnreadCount(unreadRes));
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to load notifications. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  const handleLoadMore = async () => {
    if (currentPage >= totalPages || loadingMore) return;
    try {
      setLoadingMore(true);
      const nextPage = currentPage + 1;
      const notifRes = await getNotifications(nextPage, LIMIT);
      const { list, pages } = parseNotificationsResponse(notifRes);
      
      setNotifications(prev => [...prev, ...list]);
      setTotalPages(pages);
      setCurrentPage(nextPage);
    } catch (err) {
      console.error('Failed to load more notifications:', err);
    } finally {
      setLoadingMore(false);
    }
  };

  const handleMarkRead = async (id) => {
    const target = notifications.find(n => n.id === id || n._id === id);
    if (!target) return;

    const wasRead = target.isRead;
    // Optimistic UI update
    setNotifications(prev =>
      prev.map(n => (n.id === id || n._id === id) ? { ...n, isRead: !n.isRead } : n)
    );
    if (wasRead) {
      setUnreadCount(prev => prev + 1);
    } else {
      setUnreadCount(prev => Math.max(0, prev - 1));
    }

    try {
      await markNotificationRead(id);
    } catch (err) {
      // Revert if API failed
      setNotifications(prev =>
        prev.map(n => (n.id === id || n._id === id) ? { ...n, isRead: wasRead } : n)
      );
      if (wasRead) {
        setUnreadCount(prev => Math.max(0, prev - 1));
      } else {
        setUnreadCount(prev => prev + 1);
      }
    }
  };

  const handleMarkAllRead = async () => {
    const previousNotifications = [...notifications];
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    setUnreadCount(0);

    try {
      await markAllNotificationsRead();
    } catch (err) {
      setNotifications(previousNotifications);
      const previousUnread = previousNotifications.filter(n => !n.isRead).length;
      setUnreadCount(previousUnread);
    }
  };

  const handleDeleteClick = (id) => {
    setDeleteTargetId(id);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;

    const previousNotifications = [...notifications];
    const target = notifications.find(n => n.id === deleteTargetId || n._id === deleteTargetId);
    
    setNotifications(prev => prev.filter(n => n.id !== deleteTargetId && n._id !== deleteTargetId));
    if (target && !target.isRead) {
      setUnreadCount(prev => Math.max(0, prev - 1));
    }
    setDeleteTargetId(null);

    try {
      await deleteNotification(deleteTargetId);
    } catch (err) {
      setNotifications(previousNotifications);
      if (target && !target.isRead) {
        setUnreadCount(prev => prev + 1);
      }
    }
  };

  const handleViewDetails = async (notif) => {
    const notifId = notif.id || notif._id;
    
    if (!notif.isRead) {
      await handleMarkRead(notifId);
    }

    const refId = notif.reference_id || notif.referenceId;
    if (refId) {
      // For recruiter, redirect to candidates/applications space
      navigate('/recruiter/candidates');
    } else {
      setSelectedNotification(notif);
    }
  };

  // Filter calculations
  const filteredNotifications = notifications.filter((notif) => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'UNREAD') return !notif.isRead;
    if (activeFilter === 'READ') return notif.isRead;
    return notif.type === activeFilter;
  });

  const filterCounts = {
    ALL: notifications.length,
    UNREAD: unreadCount,
    READ: notifications.filter(n => n.isRead).length,
    APPLICATION: notifications.filter(n => n.type === 'APPLICATION').length,
    INTERVIEW: notifications.filter(n => n.type === 'INTERVIEW').length,
    OFFER: notifications.filter(n => n.type === 'OFFER').length,
    SYSTEM: notifications.filter(n => n.type === 'SYSTEM').length
  };

  if (error) {
    return (
      <RecruiterLayout>
        <PageContainer>
          <NotificationHeader
            title="Notifications"
            subtitle="Stay updated with your latest recruiter activities."
            unreadCount={0}
          />
          <div className="card-soft rounded-3xl p-12 md:p-16 bg-surface/40 border border-destructive/20 flex flex-col items-center justify-center text-center fade-up max-w-lg mx-auto my-8">
            <div className="h-16 w-16 bg-destructive/10 rounded-full flex items-center justify-center mb-5 text-destructive border border-destructive/20">
              <AlertCircle size={28} />
            </div>
            <h3 className="text-lg font-semibold text-foreground/90 mb-2">Failed to load notifications</h3>
            <p className="text-sm text-foreground/60 max-w-sm mb-6 leading-relaxed">{error}</p>
            <button
              onClick={loadInitialData}
              className="btn-primary py-2.5 px-5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        </PageContainer>
      </RecruiterLayout>
    );
  }

  return (
    <RecruiterLayout>
      <PageContainer>
        <NotificationHeader
          title="Notifications"
          subtitle="Stay updated with your latest recruiter activities."
          unreadCount={unreadCount}
          onMarkAllRead={handleMarkAllRead}
        />

        <div className="space-y-6">
          <NotificationFilter
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            counts={filterCounts}
          />

          <NotificationList
            notifications={filteredNotifications}
            isLoading={isLoading}
            onMarkRead={handleMarkRead}
            onDelete={handleDeleteClick}
            onViewDetails={handleViewDetails}
          />

          {!isLoading && currentPage < totalPages && (
            <div className="flex justify-center mt-6">
              <button
                onClick={handleLoadMore}
                disabled={loadingMore}
                className="btn-outline px-6 py-2 text-xs font-semibold flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loadingMore ? 'Loading...' : 'Load More'}
              </button>
            </div>
          )}
        </div>

        <DeleteConfirmationModal
          isOpen={deleteTargetId !== null}
          onClose={() => setDeleteTargetId(null)}
          onConfirm={handleConfirmDelete}
        />

        {selectedNotification && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div 
              className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
              onClick={() => setSelectedNotification(null)}
            />
            <div 
              className="relative w-full max-w-lg card-soft bg-card border border-border p-6 shadow-2xl rounded-2xl animate-scale-in outline-none z-10"
              role="dialog"
              aria-modal="true"
            >
              <button 
                onClick={() => setSelectedNotification(null)}
                className="absolute top-4 right-4 text-foreground/40 hover:text-foreground hover:bg-surface-strong p-1.5 rounded-full transition-colors"
                aria-label="Close details"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">
                  {selectedNotification.type}
                </span>
                <span className="text-xs text-foreground/40 flex items-center gap-1">
                  <Clock size={12} /> {selectedNotification.time}
                </span>
              </div>

              <h2 className="text-xl font-semibold font-display text-foreground mb-2">
                {selectedNotification.title}
              </h2>
              
              <p className="text-sm text-foreground/70 leading-relaxed mb-6 bg-surface/50 p-4 rounded-xl border border-border/40">
                {selectedNotification.message}
              </p>

              {selectedNotification.details && typeof selectedNotification.details === 'object' && (
                <div className="mb-6">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground/50 mb-3">
                    Notification Details
                  </h4>
                  <div className="grid grid-cols-2 gap-3 bg-surface-strong/30 p-4 rounded-xl border border-border/30">
                    {Object.entries(selectedNotification.details).map(([key, value]) => (
                      <div key={key} className="space-y-1">
                        <span className="text-[10px] uppercase font-bold text-foreground/40 block">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </span>
                        <span className="text-xs font-medium text-foreground">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedNotification(null)}
                  className="px-5 py-2 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}
      </PageContainer>
    </RecruiterLayout>
  );
}
