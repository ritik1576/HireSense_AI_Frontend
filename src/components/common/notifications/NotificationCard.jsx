import React from 'react';
import { 
  Briefcase, CheckCircle2, Calendar, Award, 
  XCircle, FileText, Bell, Sparkles, UserCheck
} from 'lucide-react';
import NotificationActionMenu from './NotificationActionMenu';

export default function NotificationCard({ 
  notification, 
  onMarkRead, 
  onDelete, 
  onViewDetails 
}) {
  const { id, type, title, message, time, isRead } = notification;

  // Get type-specific styling and icons
  const getTypeConfig = (type) => {
    switch (type?.toUpperCase()) {
      case 'APPLICATION':
        return {
          icon: Briefcase,
          colorClasses: 'bg-emerald-50 text-emerald-600 border-emerald-100',
          badgeText: 'Application'
        };
      case 'SHORTLISTED':
        return {
          icon: Sparkles,
          colorClasses: 'bg-amber-50 text-amber-600 border-amber-100',
          badgeText: 'Shortlisted'
        };
      case 'INTERVIEW':
        return {
          icon: Calendar,
          colorClasses: 'bg-sky-50 text-sky-600 border-sky-100',
          badgeText: 'Interview'
        };
      case 'OFFER':
        return {
          icon: Award,
          colorClasses: 'bg-purple-50 text-purple-600 border-purple-100',
          badgeText: 'Offer'
        };
      case 'REJECTED':
        return {
          icon: XCircle,
          colorClasses: 'bg-rose-50 text-rose-600 border-rose-100',
          badgeText: 'Update'
        };
      case 'RESUME':
        return {
          icon: FileText,
          colorClasses: 'bg-teal-50 text-teal-600 border-teal-100',
          badgeText: 'Resume'
        };
      case 'SYSTEM':
      default:
        return {
          icon: Bell,
          colorClasses: 'bg-slate-50 text-slate-600 border-slate-100',
          badgeText: 'System'
        };
    }
  };

  const config = getTypeConfig(type);
  const Icon = config.icon;

  return (
    <div 
      className={`relative rounded-2xl p-5 border transition-all duration-300 flex items-start gap-4 hover:-translate-y-0.5 hover:shadow-md animate-fade-up ${
        isRead 
          ? 'bg-card/60 border-border/40 text-foreground/80' 
          : 'bg-card/95 border-primary/25 text-foreground shadow-sm'
      }`}
      style={{
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* Unread indicator dot */}
      {!isRead && (
        <span 
          className="absolute top-5 left-2 h-2.5 w-2.5 rounded-full bg-accent animate-pulse" 
          aria-hidden="true"
        />
      )}

      {/* Notification Icon Container */}
      <div className={`h-11 w-11 rounded-xl border flex items-center justify-center shrink-0 shadow-sm ${config.colorClasses}`}>
        <Icon size={20} />
      </div>

      {/* Notification Info */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-4">
          <div>
            <h3 className={`font-semibold text-sm leading-snug ${isRead ? 'text-foreground/75' : 'text-foreground font-semibold'}`}>
              {title}
            </h3>
            <span className="text-[10px] font-medium text-foreground/40 mt-0.5 block">
              {time}
            </span>
          </div>
        </div>

        <p className="text-xs text-foreground/60 mt-2 leading-relaxed">
          {message}
        </p>

        {/* Bottom Badge Row */}
        <div className="flex items-center gap-2 mt-3.5">
          <span className={`px-2.5 py-0.5 text-[10px] font-semibold rounded-full border ${config.colorClasses}`}>
            {config.badgeText}
          </span>
          {!isRead && (
            <span className="text-[9px] font-semibold uppercase tracking-wider text-accent animate-pulse">
              New
            </span>
          )}
        </div>
      </div>

      {/* Action Menu */}
      <NotificationActionMenu 
        isRead={isRead}
        onMarkRead={onMarkRead}
        onDelete={onDelete}
        onViewDetails={onViewDetails}
      />
    </div>
  );
}
