import React from 'react';
import { Building2, MapPin, Briefcase, Share2, BookmarkPlus } from 'lucide-react';

export default function JobHeader({ job }) {
  const {
    title,
    location,
    employment_type,
    work_mode,
    status,
    Recruiter,
    Company,
    company_name,
    company_logo,
  } = job;

  const displayCompanyName = company_name || Company?.name || Recruiter?.company_name || 'Confidential Company';
  const displayCompanyLogo = company_logo || Company?.logo_url || Recruiter?.company_logo_url;

  return (
    <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/40 border border-border/40 fade-up relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 p-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="flex items-start gap-5 md:gap-6">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-surface border border-border/50 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
            {displayCompanyLogo ? (
              <img src={displayCompanyLogo} alt={displayCompanyName} className="w-full h-full object-cover" />
            ) : (
              <Building2 size={32} className="text-foreground/30" />
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-xl md:text-2xl font-bold text-foreground">
                {title}
              </h1>
              {status === 'OPEN' && (
                <span className="bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Active
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-sm text-foreground/70 font-medium">
              <Building2 size={16} className="text-primary/70" />
              {displayCompanyName}
            </div>

            <div className="flex flex-wrap gap-2 pt-2 text-xs font-medium text-foreground/60">
              {(location || work_mode) && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface border border-border/50">
                  <MapPin size={14} className="text-foreground/40" />
                  {work_mode === 'REMOTE' ? 'Remote' : location || work_mode}
                </span>
              )}
              {employment_type && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface border border-border/50">
                  <Briefcase size={14} className="text-foreground/40" />
                  {employment_type.replace('_', ' ')}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons - Visible on desktop header, optional in sidebar */}
        <div className="flex items-center gap-3 md:pt-2">
          <button className="h-10 w-10 rounded-xl border border-border/50 bg-surface/50 flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary/30 transition-colors shadow-sm">
            <Share2 size={18} />
          </button>
          <button className="h-10 w-10 rounded-xl border border-border/50 bg-surface/50 flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary/30 transition-colors shadow-sm">
            <BookmarkPlus size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
