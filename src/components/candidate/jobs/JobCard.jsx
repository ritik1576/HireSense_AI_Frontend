import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, MapPin, Briefcase, DollarSign, 
  Clock, GraduationCap, Users, Calendar, Sparkles, ChevronRight, Bookmark
} from 'lucide-react';

export default function JobCard({ job, isSaved = false, onToggleSave }) {
  const {
    id,
    title,
    employment_type,
    work_mode,
    location,
    salary_min,
    salary_max,
    experience_required,
    education_required,
    vacancies,
    status,
    created_at,
    Recruiter, // Assume populated association
    Company,   // Or Company association
    JobSkills, // Or skills array
    skills,
    company_name, // Flat fallback
    company_logo, // Flat fallback
  } = job;

  const jobId = job.id ?? job.job_id;

  console.log("Saved Job:", job);
  console.log("Resolved Job ID:", jobId);

  if (!jobId) {
    console.warn("JobCard: Missing job ID for job", job);
  }

  // Derive company name and logo
  const displayCompanyName = company_name || Company?.name || Recruiter?.company_name || 'Confidential Company';
  const displayCompanyLogo = company_logo || Company?.logo_url || Recruiter?.company_logo_url;
  
  // Derive skills count
  const skillsCount = (JobSkills?.length || skills?.length) || 0;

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

  return (
    <div className="card-soft rounded-2xl p-5 bg-surface/40 hover:bg-surface/60 transition-all duration-300 border border-border/50 hover:border-primary/30 group flex flex-col h-full">
      {/* Header: Logo, Title, Company, Status */}
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 overflow-hidden">
          {displayCompanyLogo ? (
            <img src={displayCompanyLogo} alt={displayCompanyName} className="w-full h-full object-cover" />
          ) : (
            <Building2 size={24} className="text-primary/70" />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-semibold text-foreground truncate text-base group-hover:text-primary transition-colors">
              {title}
            </h3>
            <div className="flex items-center gap-2">
              {status === 'OPEN' && (
                <span className="shrink-0 bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Active
                </span>
              )}
              {status && status !== 'OPEN' && (
                <span className="shrink-0 bg-surface-strong/50 text-foreground/70 border border-border/50 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {status}
                </span>
              )}
              {onToggleSave && (
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onToggleSave(job);
                  }}
                  className={`p-1.5 rounded-lg border transition-all ${
                    isSaved 
                      ? 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 hover:border-primary/30' 
                      : 'bg-surface-strong/30 text-foreground/40 border-border/40 hover:bg-surface-strong/60 hover:text-foreground/70'
                  }`}
                  title={isSaved ? "Remove from saved jobs" : "Save job"}
                >
                  <Bookmark size={16} className={isSaved ? "fill-current" : ""} />
                </button>
              )}
            </div>
          </div>
          <p className="text-sm text-foreground/60 truncate mt-0.5 font-medium">
            {displayCompanyName}
          </p>
        </div>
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
        {skillsCount > 0 && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/5 text-amber-600 text-xs font-medium border border-amber-500/10">
            <Sparkles size={12} />
            {skillsCount} Skills Match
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

        {experience_required !== null && experience_required !== undefined && (
          <div className="flex items-center gap-2 truncate">
            <Clock size={14} className="text-foreground/40 shrink-0" />
            <span className="truncate">{Number(experience_required)} Yrs Exp</span>
          </div>
        )}

        {education_required && (
          <div className="flex items-center gap-2 truncate">
            <GraduationCap size={14} className="text-foreground/40 shrink-0" />
            <span className="truncate">{education_required}</span>
          </div>
        )}

        {vacancies && (
          <div className="flex items-center gap-2 truncate">
            <Users size={14} className="text-foreground/40 shrink-0" />
            <span className="truncate">{vacancies} Openings</span>
          </div>
        )}

        {created_at && (
          <div className="flex items-center gap-2 truncate">
            <Calendar size={14} className="text-foreground/40 shrink-0" />
            <span className="truncate">Posted {formatDate(created_at)}</span>
          </div>
        )}
      </div>

      {/* Footer / Action */}
      <div className="pt-4 border-t border-border/30 mt-auto flex items-center justify-between">
        <span className="text-[10px] text-foreground/40 uppercase tracking-wide font-semibold">
          Job ID: #{jobId || 'N/A'}
        </span>
        {jobId ? (
          <Link 
            to={`/candidate/jobs/${jobId}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-focus transition-colors"
          >
            View Details
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/30 cursor-not-allowed">
            View Details
            <ChevronRight size={16} />
          </span>
        )}
      </div>
    </div>
  );
}
