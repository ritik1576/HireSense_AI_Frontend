import React from 'react';
import JobOverview from './JobOverview';
import CompanySection from './CompanySection';
import { Send } from 'lucide-react';
import { getLatestResumeId } from '../../../utils/resumeUtils';

export default function JobSidebar({ job }) {
  const latestResumeId = getLatestResumeId();
  const hasResume = !!latestResumeId;
  const isClosed = job.status === 'CLOSED';

  return (
    <div className="w-full lg:w-[320px] shrink-0 flex flex-col gap-6">
      {/* Action Card (Sticky) */}
      <div className="card-soft rounded-3xl p-6 bg-surface/40 border border-border/40 fade-up lg:sticky lg:top-6 z-10">
        <button
          disabled={!hasResume || isClosed}
          className="w-full btn-primary py-3.5 px-6 rounded-xl text-sm font-semibold flex justify-center items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
          title={!hasResume ? 'Please upload a resume before applying' : (isClosed ? 'Job is closed' : 'Apply Now')}
        >
          <span className="relative z-10 flex items-center gap-2">
            {isClosed ? 'Closed' : 'Apply Now'}
            {!isClosed && <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
          </span>
          {/* Shine effect */}
          {!isClosed && hasResume && (
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
          )}
        </button>
        
        {!hasResume && !isClosed && (
          <p className="text-xs text-destructive text-center mt-3 font-medium">
            Please upload a resume in your Profile/Resume section before applying.
          </p>
        )}
      </div>

      <JobOverview job={job} />
      <CompanySection job={job} />
    </div>
  );
}
