import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, MapPin, Briefcase, DollarSign, 
  Calendar, ChevronRight
} from 'lucide-react';

export default function AppliedJobCard({ application }) {
  // Application details
  const { status, created_at, Job } = application;
  const job = Job || {}; // Defensive

  // Job details
  const {
    id: jobId,
    title,
    employment_type,
    work_mode,
    location,
    salary_min,
    salary_max,
    Company,
    Recruiter,
    company_name
  } = job;

  const displayCompanyName = company_name || Company?.name || Recruiter?.company_name || 'Confidential Company';

  // Formatting helpers
  const formatSalary = (min, max) => {
    if (!min && !max) return 'Not Disclosed';
    if (min && !max) return `$${Number(min).toLocaleString()}+`;
    if (!min && max) return `Up to $${Number(max).toLocaleString()}`;
    return `$${Number(min).toLocaleString()} - $${Number(max).toLocaleString()}`;
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  };

  // Status mapping
  const statusStyles = {
    APPLIED: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    UNDER_REVIEW: 'bg-orange-500/10 text-orange-600 border-orange-500/20',
    SHORTLISTED: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
    INTERVIEW: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20',
    REJECTED: 'bg-red-500/10 text-red-600 border-red-500/20',
    HIRED: 'bg-green-500/10 text-green-600 border-green-500/20',
  };

  const badgeStyle = statusStyles[status] || statusStyles.APPLIED;
  const displayStatus = status ? status.replace('_', ' ') : 'APPLIED';

  return (
    <div className="card-soft rounded-2xl p-5 bg-surface/40 hover:bg-surface/60 transition-all duration-300 border border-border/50 hover:border-primary/30 group flex flex-col h-full">
      {/* Header */}
      <div className="flex justify-between items-start gap-4 mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate text-base group-hover:text-primary transition-colors">
            {title || 'Unknown Position'}
          </h3>
          <p className="text-sm text-foreground/60 truncate mt-0.5 font-medium flex items-center gap-1.5">
            <Building2 size={14} />
            {displayCompanyName}
          </p>
        </div>
        <span className={`shrink-0 border text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${badgeStyle}`}>
          {displayStatus}
        </span>
      </div>

      {/* Badges row: Work Mode, Employment Type */}
      <div className="flex flex-wrap gap-2 mb-5">
        {employment_type && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary/5 text-primary text-xs font-medium border border-primary/10">
            <Briefcase size={12} />
            {employment_type.replace('_', ' ')}
          </span>
        )}
        {work_mode && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-500/5 text-blue-600 text-xs font-medium border border-blue-500/10">
            <MapPin size={12} />
            {work_mode}
          </span>
        )}
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs text-foreground/70 mb-5 flex-1">
        <div className="flex items-center gap-2 truncate">
          <MapPin size={14} className="text-foreground/40 shrink-0" />
          <span className="truncate">{location || 'Remote/Anywhere'}</span>
        </div>
        
        <div className="flex items-center gap-2 truncate">
          <DollarSign size={14} className="text-foreground/40 shrink-0" />
          <span className="truncate font-medium">{formatSalary(salary_min, salary_max)}</span>
        </div>

        {created_at && (
          <div className="flex items-center gap-2 truncate col-span-2">
            <Calendar size={14} className="text-foreground/40 shrink-0" />
            <span className="truncate">Applied on {formatDate(created_at)}</span>
          </div>
        )}
      </div>

      {/* Footer / Action */}
      <div className="pt-4 border-t border-border/30 mt-auto flex items-center justify-between">
        <span className="text-[10px] text-foreground/40 uppercase tracking-wide font-semibold">
          App ID: #{application.id}
        </span>
        {jobId && (
          <Link 
            to={`/candidate/jobs/${jobId}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-focus transition-colors"
          >
            View Details
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        )}
      </div>
    </div>
  );
}
