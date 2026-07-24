import React, { useState, useEffect } from 'react';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import NotificationHeader from '../../components/common/notifications/NotificationHeader';
import NotificationFilter from '../../components/common/notifications/NotificationFilter';
import NotificationList from '../../components/common/notifications/NotificationList';
import DeleteConfirmationModal from '../../components/common/notifications/DeleteConfirmationModal';
import { Eye, Clock, Calendar, Sparkles, Award, FileText, Briefcase, Bell, X } from 'lucide-react';

const CANDIDATE_MOCK_DATA = [
  {
    id: 'c1',
    type: 'OFFER',
    title: 'Job Offer Received from Google',
    message: 'Congratulations! You have received a formal job offer for the Senior Frontend Engineer position. Please review the details and respond by July 30.',
    time: '2 hours ago',
    isRead: false,
    details: {
      salary: '$165,000 / year',
      equity: '0.05% Options',
      location: 'Mountain View, CA (Hybrid)',
      startDate: 'August 15, 2026'
    }
  },
  {
    id: 'c2',
    type: 'INTERVIEW',
    title: 'Technical Interview Scheduled',
    message: 'Your system design interview with Stripe has been scheduled for tomorrow at 10:00 AM (EST). An invite link has been sent to your email.',
    time: '4 hours ago',
    isRead: false,
    details: {
      interviewer: 'Sarah Jenkins (Staff Engineer)',
      duration: '60 minutes',
      format: 'Google Meet',
      focus: 'System Architecture & Web Performance'
    }
  },
  {
    id: 'c3',
    type: 'SHORTLISTED',
    title: 'Application Shortlisted at Vercel',
    message: 'Great news! Your application for the Developer Relations Engineer position has been shortlisted. The recruitment team will reach out shortly.',
    time: '1 day ago',
    isRead: true,
    details: {
      department: 'Developer Relations',
      applicantsCount: '1,200+',
      status: 'Ready for recruiter screening'
    }
  },
  {
    id: 'c4',
    type: 'APPLICATION',
    title: 'Application Submitted successfully',
    message: 'Your application for Frontend Engineer at Figma has been successfully received. We will keep you updated on the hiring status.',
    time: '2 days ago',
    isRead: true,
    details: {
      jobId: 'FIG-2026-88',
      appliedDate: 'July 22, 2026',
      portal: 'HireSense One-Click'
    }
  },
  {
    id: 'c5',
    type: 'RESUME',
    title: 'AI Resume Score Updated',
    message: 'Your newly uploaded resume has been parsed by HireSense AI. Your score matching index is now 92% for React developers.',
    time: '3 days ago',
    isRead: true,
    details: {
      parserVersion: 'v4.1-neural',
      score: '92/100',
      topSkillsMatched: ['TypeScript', 'Next.js', 'Web Performance']
    }
  },
  {
    id: 'c6',
    type: 'SYSTEM',
    title: 'Scheduled System Maintenance',
    message: 'HireSense will undergo scheduled database optimizations on Sunday, July 26, between 02:00 AM and 04:00 AM UTC. Portals may be temporarily offline.',
    time: '4 days ago',
    isRead: true,
    details: {
      downtime: '2 hours max',
      impact: 'Read-only access to resume parser',
      supportContact: 'support@hiresense.ai'
    }
  },
  {
    id: 'c7',
    type: 'REJECTED',
    title: 'Application Update: DesignCo',
    message: 'Thank you for your interest in the Product Designer role. We decided to move forward with another candidate whose experience matches our current needs.',
    time: '1 week ago',
    isRead: true,
    details: {
      role: 'Product Designer',
      cohortCount: '250',
      reason: 'Role requirements shifted towards senior leadership background'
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
      setNotifications(CANDIDATE_MOCK_DATA);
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
    <CandidateLayout>
      <PageContainer>
        <NotificationHeader
          title="Notifications"
          subtitle="Stay updated with your latest candidate activities."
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
    </CandidateLayout>
  );
}
