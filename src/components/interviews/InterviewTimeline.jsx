import React from 'react';
import { Calendar, CheckCircle2, User, HelpCircle, FileText } from 'lucide-react';

export default function InterviewTimeline({ logs = [] }) {
  if (!logs || logs.length === 0) {
    return (
      <div className="text-sm text-foreground/50 italic py-4">
        No activities or history recorded yet.
      </div>
    );
  }

  const getLogIcon = (status) => {
    switch (status) {
      case 'SCHEDULED': return <Calendar size={14} className="text-sky-600 dark:text-sky-400" />;
      case 'RESCHEDULED': return <HelpCircle size={14} className="text-amber-600 dark:text-amber-400" />;
      case 'ONGOING': return <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />;
      case 'COMPLETED': return <CheckCircle2 size={14} className="text-green-600 dark:text-green-400" />;
      default: return <FileText size={14} className="text-foreground/50" />;
    }
  };

  return (
    <div className="relative border-l-2 border-foreground/10 pl-6 space-y-6 ml-3 py-2">
      {logs.map((log, idx) => (
        <div key={log.id || idx} className="relative group">
          {/* Timeline Dot Indicator */}
          <div className="absolute -left-[35px] top-1.5 h-6 w-6 rounded-full bg-white dark:bg-neutral-900 border-2 border-foreground/15 flex items-center justify-center shadow-xs group-hover:border-primary transition-colors">
            {getLogIcon(log.status)}
          </div>

          {/* Log content */}
          <div className="space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-x-2">
              <span className="text-sm font-semibold text-foreground/80">
                {log.title || `Status changed to ${log.status}`}
              </span>
              <span className="text-xs text-foreground/45 font-medium whitespace-nowrap">
                {log.timestamp}
              </span>
            </div>
            
            <p className="text-xs text-foreground/55 flex items-center gap-1 font-medium">
              <User size={12} />
              <span>By {log.by || 'System Agent'}</span>
            </p>

            {log.comment && (
              <p className="text-xs text-foreground/65 bg-foreground/5 p-2 rounded-lg border border-foreground/5 mt-1 max-w-lg leading-relaxed">
                {log.comment}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
