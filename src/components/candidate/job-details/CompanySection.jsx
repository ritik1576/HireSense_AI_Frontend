import React from 'react';
import { Building2, Globe, Mail, User } from 'lucide-react';

export default function CompanySection({ job }) {
  const { Company, Recruiter, company_name, company_logo } = job;
  
  if (!Company && !Recruiter && !company_name) return null;

  const displayCompanyName = company_name || Company?.name || Recruiter?.company_name || 'Confidential Company';
  const displayCompanyLogo = company_logo || Company?.logo_url || Recruiter?.company_logo_url;
  const website = Company?.website || Recruiter?.company_website;
  const industry = Company?.industry;
  const recruiterName = Recruiter?.first_name ? `${Recruiter.first_name} ${Recruiter.last_name || ''}` : null;
  const recruiterEmail = Recruiter?.User?.email || Recruiter?.email;

  return (
    <div className="card-soft rounded-3xl p-6 bg-surface/40 border border-border/40 fade-up">
      <h3 className="font-bold text-foreground mb-5 flex items-center gap-2">
        <Building2 size={16} className="text-primary" />
        About the Company
      </h3>

      <div className="flex items-center gap-4 mb-5">
        <div className="w-14 h-14 rounded-xl bg-surface border border-border/50 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
          {displayCompanyLogo ? (
            <img src={displayCompanyLogo} alt={displayCompanyName} className="w-full h-full object-cover" />
          ) : (
            <Building2 size={24} className="text-foreground/30" />
          )}
        </div>
        <div>
          <h4 className="font-bold text-foreground">{displayCompanyName}</h4>
          {industry && <p className="text-xs text-foreground/60 mt-0.5">{industry}</p>}
        </div>
      </div>

      <div className="space-y-3 pt-2">
        {website && (
          <a href={website.startsWith('http') ? website : `https://${website}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-foreground/70 hover:text-primary transition-colors group">
            <div className="w-8 h-8 rounded-lg bg-surface border border-border/50 flex items-center justify-center shrink-0">
              <Globe size={14} className="text-foreground/50 group-hover:text-primary transition-colors" />
            </div>
            <span className="truncate">{website.replace(/^https?:\/\//, '')}</span>
          </a>
        )}
        
        {recruiterName && (
          <div className="flex items-center gap-3 text-sm text-foreground/70">
            <div className="w-8 h-8 rounded-lg bg-surface border border-border/50 flex items-center justify-center shrink-0">
              <User size={14} className="text-foreground/50" />
            </div>
            <span>Posted by {recruiterName}</span>
          </div>
        )}

        {recruiterEmail && (
          <a href={`mailto:${recruiterEmail}`} className="flex items-center gap-3 text-sm text-foreground/70 hover:text-primary transition-colors group">
            <div className="w-8 h-8 rounded-lg bg-surface border border-border/50 flex items-center justify-center shrink-0">
              <Mail size={14} className="text-foreground/50 group-hover:text-primary transition-colors" />
            </div>
            <span className="truncate">{recruiterEmail}</span>
          </a>
        )}
      </div>
    </div>
  );
}
