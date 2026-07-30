import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import RecruiterLayout from '../../layouts/RecruiterLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import ActionButton from '../../components/common/ActionButton';
import StatusBadge from '../../components/common/StatusBadge';
import { 
  ChevronLeft, Briefcase, MapPin, DollarSign, Calendar, Users, 
  Target, Award, Clock, Sparkles, Building2, UserCircle, Globe, AlertTriangle, RefreshCw
} from 'lucide-react';
import { getJob } from '../../services/jobService';

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryTrigger, setRetryTrigger] = useState(0);

  useEffect(() => {
    let isMounted = true;
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getJob(id);
        if (isMounted) {
          setJob(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load job details.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchDetails();
    return () => { isMounted = false; };
  }, [id, retryTrigger]);

  const handleRetry = () => {
    setRetryTrigger(prev => prev + 1);
  };

  return (
    <RecruiterLayout>
      <PageContainer>
        {/* Back Link */}
        <div className="mb-6">
          <Link 
            to="/recruiter/jobs" 
            className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-primary transition-colors font-medium"
          >
            <ChevronLeft size={16} /> Back to Jobs
          </Link>
        </div>

        {loading ? (
          <div className="space-y-6 animate-pulse">
            <div className="h-32 bg-surface/50 rounded-3xl"></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-24 bg-surface/50 rounded-2xl"></div>
              ))}
            </div>
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 h-96 bg-surface/50 rounded-3xl"></div>
              <div className="h-96 bg-surface/50 rounded-3xl"></div>
            </div>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center p-12 bg-surface/50 rounded-3xl border border-destructive/20 text-center">
            <AlertTriangle className="text-destructive mb-4" size={48} />
            <h3 className="font-semibold text-lg text-foreground mb-1">Failed to Load Job Details</h3>
            <p className="text-sm text-foreground/60 max-w-sm mb-4">{error}</p>
            <button onClick={handleRetry} className="flex items-center gap-2 btn-primary py-2 px-6 rounded-xl text-sm font-semibold">
              <RefreshCw size={16} /> Retry
            </button>
          </div>
        ) : !job ? (
          <div className="flex flex-col items-center justify-center p-12 bg-surface/30 rounded-3xl border border-border/50 text-center">
            <Briefcase className="text-primary/45 mb-4" size={48} />
            <h3 className="font-semibold text-lg text-foreground mb-1">Job Details Not Found</h3>
          </div>
        ) : (
          <div className="space-y-8 fade-up">
            {/* Header section */}
            <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/50 border border-border/50 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-2xl md:text-3xl text-foreground font-bold">{job.title}</h1>
                  <StatusBadge status={job.status} />
                </div>
                <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-sm text-foreground/60">
                  <span className="flex items-center gap-1.5">
                    <Building2 size={16} className="text-primary/70" />
                    {job.company?.company_name || 'Your Company'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={16} className="text-primary/70" />
                    {job.location} ({job.work_mode})
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Briefcase size={16} className="text-primary/70" />
                    {job.employment_type}
                  </span>
                </div>
              </div>
              <Link 
                to={`/recruiter/jobs/${job.id}/applications`} 
                className="btn-primary py-2.5 px-6 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-sm whitespace-nowrap"
              >
                <Users size={16} /> View All Applicants
              </Link>
            </div>

            {/* Hiring Metrics Section */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="card-soft p-5 rounded-2xl bg-surface/50 border border-border/40">
                <p className="text-xs text-foreground/50 font-semibold uppercase tracking-wider">Total Applications</p>
                <p className="text-3xl font-display text-primary mt-2 font-bold">{job.statistics?.totalApplications || 0}</p>
              </div>
              <div className="card-soft p-5 rounded-2xl bg-surface/50 border border-border/40">
                <p className="text-xs text-foreground/50 font-semibold uppercase tracking-wider">Shortlisted</p>
                <p className="text-3xl font-display text-emerald-600 mt-2 font-bold">{job.statistics?.shortlisted || 0}</p>
              </div>
              <div className="card-soft p-5 rounded-2xl bg-surface/50 border border-border/40">
                <p className="text-xs text-foreground/50 font-semibold uppercase tracking-wider">Interviews</p>
                <p className="text-3xl font-display text-amber-600 mt-2 font-bold">{job.statistics?.interviewsScheduled || 0}</p>
              </div>
              <div className="card-soft p-5 rounded-2xl bg-surface/50 border border-border/40">
                <p className="text-xs text-foreground/50 font-semibold uppercase tracking-wider">Hired</p>
                <p className="text-3xl font-display text-blue-600 mt-2 font-bold">{job.statistics?.hired || 0}</p>
              </div>
              <div className="card-soft p-5 rounded-2xl bg-surface/50 border border-border/40">
                <p className="text-xs text-foreground/50 font-semibold uppercase tracking-wider">Rejected</p>
                <p className="text-3xl font-display text-destructive mt-2 font-bold">{job.statistics?.rejected || 0}</p>
              </div>
            </div>

            {/* Grid Layout */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Column: Description & Details */}
              <div className="lg:col-span-2 space-y-6">
                <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/50 border border-border/50 space-y-6">
                  <h3 className="text-lg font-semibold text-primary border-b border-border/40 pb-3">Job Description</h3>
                  <div className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">
                    {job.description || 'No description provided.'}
                  </div>
                </div>

                <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/50 border border-border/50 space-y-6">
                  <h3 className="text-lg font-semibold text-primary border-b border-border/40 pb-3">Requirements</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <p className="text-xs text-foreground/50 font-bold uppercase tracking-wider">Experience Level</p>
                      <p className="text-sm text-foreground font-semibold flex items-center gap-1.5">
                        <Clock size={16} className="text-primary/70" />
                        {job.experience_required || 'Not Specified'}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-foreground/50 font-bold uppercase tracking-wider">Education required</p>
                      <p className="text-sm text-foreground font-semibold flex items-center gap-1.5">
                        <Award size={16} className="text-primary/70" />
                        {job.education_required || 'Not Specified'}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-foreground/50 font-bold uppercase tracking-wider">Vacancies</p>
                      <p className="text-sm text-foreground font-semibold flex items-center gap-1.5">
                        <Users size={16} className="text-primary/70" />
                        {job.vacancies || 1} open position(s)
                      </p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-foreground/50 font-bold uppercase tracking-wider">Salary Package</p>
                      <p className="text-sm text-foreground font-semibold flex items-center gap-1.5">
                        <DollarSign size={16} className="text-primary/70" />
                        {job.salary_max ? `${job.salary_min} - ${job.salary_max}` : `${job.salary_min}`}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Company & Recruiter Details */}
              <div className="space-y-6">
                {/* Company details */}
                <div className="card-soft rounded-3xl p-6 bg-surface/50 border border-border/50 space-y-4">
                  <h3 className="text-md font-semibold text-primary border-b border-border/40 pb-3">Company Details</h3>
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0 overflow-hidden">
                      {job.company?.logo_url ? (
                        <img src={job.company.logo_url} alt="Logo" className="h-full w-full object-cover" />
                      ) : (
                        <Building2 size={24} />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{job.company?.company_name || 'Your Company'}</p>
                      {job.company?.website && (
                        <a 
                          href={job.company.website} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-xs text-primary hover:underline flex items-center gap-1 mt-0.5"
                        >
                          <Globe size={12} /> Visit website
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="pt-2 text-xs text-foreground/60 space-y-1">
                    <p>Location: {[job.company?.city, job.company?.state, job.company?.country].filter(Boolean).join(', ') || 'N/A'}</p>
                  </div>
                </div>

                {/* Recruiter Details */}
                <div className="card-soft rounded-3xl p-6 bg-surface/50 border border-border/50 space-y-4">
                  <h3 className="text-md font-semibold text-primary border-b border-border/40 pb-3">Assigned Recruiter</h3>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                      <UserCircle size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{job.recruiter?.designation || 'Hiring Manager'}</p>
                      <p className="text-xs text-foreground/60 flex items-center gap-1 mt-0.5">
                        {job.recruiter?.email}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </PageContainer>
    </RecruiterLayout>
  );
}
