import React from 'react';
import { Calendar, Clock, Video, MapPin, User, Eye, Edit2, Trash2, ShieldAlert } from 'lucide-react';
import InterviewStatusBadge from './InterviewStatusBadge';

export default function InterviewCard({ 
  interview, 
  onView, 
  onEdit, 
  onDelete, 
  isRecruiter = false 
}) {
  const isOnline = interview.type === 'ONLINE';

  return (
    <div className="group relative card-soft p-5 md:p-6 rounded-2xl bg-white/40 dark:bg-black/20 backdrop-blur-md border border-white/20 dark:border-white/10 hover:shadow-lg hover:scale-[1.01] hover:bg-white/60 dark:hover:bg-black/35 transition-all duration-300 flex flex-col justify-between gap-4">
      {/* Upper row: Stage/Status badges & Mode */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 flex-wrap">
          <InterviewStatusBadge type="stage" value={interview.stage} />
          <InterviewStatusBadge type="status" value={interview.status} />
        </div>
        <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-sm ${
          isOnline 
            ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400' 
            : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
        }`}>
          {interview.type}
        </span>
      </div>

      {/* Main Info */}
      <div className="space-y-2">
        <div>
          {/* Job Title */}
          <h4 className="font-bold text-foreground/90 text-lg group-hover:text-primary transition-colors line-clamp-1">
            {interview.role}
          </h4>
          {/* Company / Candidate Name */}
          <p className="text-sm font-semibold text-foreground/70">
            {isRecruiter ? interview.candidateName : interview.companyName}
          </p>
          {/* Interview Title */}
          {interview.title && (
            <p className="text-xs text-foreground/50 font-medium mt-0.5">
              {interview.title}
            </p>
          )}
        </div>

        {/* Date, Time & Duration */}
        <div className="grid grid-cols-2 gap-2 pt-1 text-xs text-foreground/60 font-medium">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-primary/70" />
            <span className="line-clamp-1">{interview.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-primary/70" />
            <span className="line-clamp-1">{interview.time} ({interview.duration} mins)</span>
          </div>
        </div>

        {/* Online/Offline visual indicator */}
        <div className="pt-2 text-xs text-foreground/65">
          {isOnline ? (
            <div className="flex flex-col gap-1.5">
              {interview.meetingLink ? (
                <a 
                  href={interview.meetingLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold shadow-xs hover:shadow-md transition-all cursor-pointer text-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Video size={14} />
                  Join Meeting
                </a>
              ) : (
                <div className="flex items-center gap-1.5 text-foreground/50 italic">
                  <Video size={14} />
                  <span>Link will be shared shortly</span>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 bg-amber-500/5 border border-amber-500/10 p-2 rounded-xl text-amber-700 dark:text-amber-400 font-medium">
              <MapPin size={14} className="shrink-0" />
              <span className="truncate">{interview.venue || 'Venue TBD'}</span>
            </div>
          )}
        </div>
      </div>

      {/* Footer / Actions */}
      <div className="pt-4 border-t border-foreground/5 flex items-center justify-between gap-2 mt-auto">
        {/* Interviewer Name */}
        <div className="flex items-center gap-1.5 min-w-0">
          <User size={14} className="text-foreground/40 shrink-0" />
          <span className="text-xs text-foreground/55 truncate">
            {interview.interviewerName}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => onView(interview)}
            className="p-2 rounded-lg hover:bg-primary/10 text-foreground/60 hover:text-primary transition-all duration-200"
            title="View Details"
          >
            <Eye size={15} />
          </button>

          {isRecruiter && (
            <>
              <button
                onClick={() => onEdit(interview)}
                className="p-2 rounded-lg hover:bg-amber-500/10 text-foreground/60 hover:text-amber-600 transition-all duration-200"
                title="Edit Interview"
              >
                <Edit2 size={15} />
              </button>
              <button
                onClick={() => onDelete(interview)}
                className="p-2 rounded-lg hover:bg-rose-500/10 text-foreground/60 hover:text-rose-600 transition-all duration-200"
                title="Cancel Interview"
              >
                <Trash2 size={15} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
