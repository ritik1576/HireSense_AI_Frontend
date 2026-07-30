import React from 'react';
import { X, Calendar, Clock, Video, MapPin, User, FileText, ClipboardList } from 'lucide-react';
import InterviewStatusBadge from './InterviewStatusBadge';
import InterviewTimeline from './InterviewTimeline';

export default function InterviewDetailsModal({ isOpen, onClose, interview }) {
  if (!isOpen || !interview) return null;

  const isOnline = interview.type === 'ONLINE';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-neutral-900/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto card-soft bg-white/90 dark:bg-neutral-900/90 backdrop-blur-lg border border-white/30 dark:border-neutral-800/50 shadow-2xl rounded-3xl p-6 md:p-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-6 top-6 p-1.5 rounded-full hover:bg-foreground/5 text-foreground/50 hover:text-foreground transition-colors"
        >
          <X size={18} />
        </button>

        {/* Header section */}
        <div className="space-y-4 pr-8">
          <div className="flex flex-wrap items-center gap-2">
            <InterviewStatusBadge type="stage" value={interview.stage} />
            <InterviewStatusBadge type="status" value={interview.status} />
          </div>
          
          <div>
            <h2 className="text-2xl font-bold font-display text-primary leading-tight">
              {interview.role}
            </h2>
            <p className="text-base text-foreground/75 font-medium mt-1">
              {interview.candidateName || interview.companyName}
            </p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-foreground/5">
          {/* Time & Type details */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-primary/10 text-primary mt-0.5">
                <Calendar size={18} />
              </div>
              <div>
                <p className="text-xs text-foreground/55 font-medium">Date</p>
                <p className="text-sm font-semibold text-foreground/90">{interview.date}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-primary/10 text-primary mt-0.5">
                <Clock size={18} />
              </div>
              <div>
                <p className="text-xs text-foreground/55 font-medium">Time</p>
                <p className="text-sm font-semibold text-foreground/90">{interview.time}</p>
              </div>
            </div>

            {isOnline ? (
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 mt-0.5">
                  <Video size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground/55 font-medium">Meeting Link</p>
                  {interview.meetingLink ? (
                    <a 
                      href={interview.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-sky-600 dark:text-sky-400 hover:underline break-all block"
                    >
                      {interview.meetingLink}
                    </a>
                  ) : (
                    <p className="text-sm text-foreground/45 italic">Link will be shared shortly</p>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 mt-0.5">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-foreground/55 font-medium">Venue</p>
                  <p className="text-sm font-semibold text-foreground/90">{interview.venue || 'TBD'}</p>
                </div>
              </div>
            )}
          </div>

          {/* Interviewer details */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-primary/10 text-primary mt-0.5">
                <User size={18} />
              </div>
              <div>
                <p className="text-xs text-foreground/55 font-medium">Interviewer</p>
                <p className="text-sm font-semibold text-foreground/90">{interview.interviewerName}</p>
                <p className="text-xs text-foreground/50">{interview.interviewerRole || 'Technical Expert'}</p>
              </div>
            </div>

            {interview.duration && (
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-primary/10 text-primary mt-0.5">
                  <ClipboardList size={18} />
                </div>
                <div>
                  <p className="text-xs text-foreground/55 font-medium">Duration</p>
                  <p className="text-sm font-semibold text-foreground/90">{interview.duration} mins</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Notes Section */}
        {interview.notes && (
          <div className="mt-6 p-4 rounded-2xl bg-foreground/5 border border-foreground/5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground/70 uppercase tracking-wider">
              <FileText size={14} className="text-primary" />
              <span>Notes & Preparation Instructions</span>
            </div>
            <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">
              {interview.notes}
            </p>
          </div>
        )}

        {/* Vertical status logs / timeline in details modal */}
        <div className="mt-8 pt-6 border-t border-foreground/5">
          <h3 className="text-sm font-bold text-foreground/85 uppercase tracking-wider mb-4 flex items-center gap-2">
            <ClipboardList size={16} className="text-primary" />
            Interview History logs
          </h3>
          <InterviewTimeline logs={interview.history || []} />
        </div>
      </div>
    </div>
  );
}
