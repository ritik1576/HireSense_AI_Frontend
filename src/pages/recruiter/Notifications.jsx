import React, { useState, useEffect } from 'react';
import RecruiterLayout from '../../layouts/RecruiterLayout';
import PageContainer from '../../components/common/PageContainer';
import NotificationHeader from '../../components/common/notifications/NotificationHeader';
import NotificationFilter from '../../components/common/notifications/NotificationFilter';
import NotificationList from '../../components/common/notifications/NotificationList';
import DeleteConfirmationModal from '../../components/common/notifications/DeleteConfirmationModal';
import { Eye, Clock, Calendar, Sparkles, Award, FileText, Briefcase, Bell, X } from 'lucide-react';

const RECRUITER_MOCK_DATA = [
  {
    id: 'r1',
    type: 'APPLICATION',
    title: 'New Application: Frontend Lead',
    message: 'Alex Rivera has applied for the Senior React Lead position. Profile matching index scored 94%.',
    time: '5 mins ago',
    isRead: false,
    details: {
      candidateName: 'Alex Rivera',
      experience: '8 Years',
      matchedScore: '94%',
      appliedRole: 'Senior React Lead'
    }
  },
  {
    id: 'r2',
    type: 'OFFER',
    title: 'Offer Accepted: Staff Architect',
    message: 'David K. has accepted your employment offer for Staff Infrastructure Architect! Document signing pending.',
    time: '1 hour ago',
    isRead: false,
    details: {
      candidate: 'David K.',
      package: '$190,000 + RSU',
      signStatus: 'Awaiting signature',
      targetStart: 'Sept 1, 2026'
    }
  },
  {
    id: 'r3',
    type: 'REJECTED',
    title: 'Offer Declined: Lead Designer',
    message: 'Lila Thorne has declined the offer for Lead Product Designer. Notes: "Accepted competing offer with fully remote setup."',
    time: '3 hours ago',
    isRead: false,
    details: {
      candidate: 'Lila Thorne',
      declineReason: 'Location preference / Remote flexibility',
      competingOffer: 'Confidential Startup'
    }
  },
  {
    id: 'r4',
    type: 'INTERVIEW',
    title: 'Interview Confirmed: Code Review',
    message: 'Candidate Mia Wong confirmed the Interview loop for Monday at 2:00 PM. Interviewers assigned.',
    time: '1 day ago',
    isRead: true,
    details: {
      candidate: 'Mia Wong',
      loopName: 'Frontend Code Review',
      assignedEngineers: 'Ken S., Lisa M.',
      scheduledTime: 'Monday, 2:00 PM'
    }
  },
  {
    id: 'r5',
    type: 'SHORTLISTED',
    title: 'AI Screening Shortlisted Candidate',
    message: 'AI agent completed resume matching. 5 candidates automated-shortlisted for Python Developer.',
    time: '2 days ago',
    isRead: true,
    details: {
      targetJob: 'Python Developer',
      cohortSize: '84 applicants',
      shortlistedCount: '5 high-match'
    }
  },
  {
    id: 'r6',
    type: 'RESUME',
    title: 'Bulk Resumes Upload Completed',
    message: 'Finished parsing 42 resumes from greenhouse_export_july.zip. 38 successfully added to candidates index.',
    time: '3 days ago',
    isRead: true,
    details: {
      source: 'Greenhouse Export ZIP',
      totalCount: '42 parsed',
      errors: '4 parsing failures'
    }
  },
  {
    id: 'r7',
    type: 'SYSTEM',
    title: 'API Rate Limits Warnings',
    message: 'Your custom ATS synchronization endpoint is approaching 90% of its hourly rate limit. Consider upgrading tiers.',
    time: '5 days ago',
    isRead: true,
    details: {
      currentUsage: '89.4% (894/1000)',
      resetTime: 'In 18 minutes',
      endpoint: '/api/v1/recruiter/sync'
    }
  }
];

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setNotifications(RECRUITER_MOCK_DATA);
      setIsLoading(false);
    }, 850);
    return () => clearTimeout(timer);
  }, []);

  // Filter calculations
  const filteredNotifications = notifications.filter((notif) => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'UNREAD') return !notif.isRead;
    if (activeFilter === 'READ') return notif.isRead;
    return notif.type === activeFilter;
  });

  // Calculate unread & type counts for the tabs
  const unreadCount = notifications.filter(n => !n.isRead).length;
  const readCount = notifications.filter(n => n.isRead).length;
  const applicationCount = notifications.filter(n => n.type === 'APPLICATION').length;
  const interviewCount = notifications.filter(n => n.type === 'INTERVIEW').length;
  const offerCount = notifications.filter(n => n.type === 'OFFER').length;
  const systemCount = notifications.filter(n => n.type === 'SYSTEM').length;

  const filterCounts = {
    ALL: notifications.length,
    UNREAD: unreadCount,
    READ: readCount,
    APPLICATION: applicationCount,
    INTERVIEW: interviewCount,
    OFFER: offerCount,
    SYSTEM: systemCount
  };

  // Actions
  const handleMarkRead = (id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, isRead: !n.isRead } : n)
    );
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleDeleteClick = (id) => {
    setDeleteTargetId(id);
  };

  const handleConfirmDelete = () => {
    if (deleteTargetId) {
      setNotifications(prev => prev.filter(n => n.id !== deleteTargetId));
      setDeleteTargetId(null);
    }
  };

  const handleViewDetails = (notif) => {
    setSelectedNotification(notif);
    // Auto mark as read on view
    if (!notif.isRead) {
      handleMarkRead(notif.id);
    }
  };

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
        </div>

        {/* Delete Confirmation Modal */}
        <DeleteConfirmationModal
          isOpen={deleteTargetId !== null}
          onClose={() => setDeleteTargetId(null)}
          onConfirm={handleConfirmDelete}
        />

        {/* Premium Details Modal */}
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

              {selectedNotification.details && (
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
