import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import RecruiterLayout from '../../layouts/RecruiterLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import { 
  ChevronLeft, Search, Filter, Calendar, Users, Award, 
  Sparkles, CheckCircle2, AlertTriangle, RefreshCw, Eye, UserCircle, ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon
} from 'lucide-react';
import { getJobApplications } from '../../services/applicationService';

const STAGE_OPTIONS = [
  { value: 'APPLICATION', label: 'Application' },
  { value: 'SHORTLISTED', label: 'Shortlisted' },
  { value: 'APTITUDE', label: 'Aptitude Test' },
  { value: 'CODING', label: 'Coding Challenge' },
  { value: 'ASSIGNMENT', label: 'Assignment' },
  { value: 'GD', label: 'Group Discussion' },
  { value: 'TECHNICAL', label: 'Technical Interview' },
  { value: 'HR', label: 'HR Round' },
  { value: 'FINAL_DISCUSSION', label: 'Final Discussion' },
  { value: 'OFFER', label: 'Offer Stage' }
];

const STATUS_OPTIONS = [
  { value: 'APPLIED', label: 'Applied' },
  { value: 'SHORTLISTED', label: 'Shortlisted' },
  { value: 'INTERVIEW', label: 'Interview' },
  { value: 'HIRED', label: 'Hired' },
  { value: 'REJECTED', label: 'Rejected' }
];

export default function JobApplications() {
  const { jobId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter states
  const [search, setSearch] = useState('');
  const [stage, setStage] = useState('');
  const [status, setStatus] = useState('');
  const [resumeScoreMin, setResumeScoreMin] = useState('');
  const [matchScoreMin, setMatchScoreMin] = useState('');
  const [page, setPage] = useState(1);
  const [retryTrigger, setRetryTrigger] = useState(0);

  useEffect(() => {
    let isMounted = true;
    const fetchApplications = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const params = {
          page,
          limit: 10,
          search: search.trim() || undefined,
          stage: stage || undefined,
          status: status || undefined,
          resumeScoreMin: resumeScoreMin ? parseFloat(resumeScoreMin) : undefined,
          matchScoreMin: matchScoreMin ? parseFloat(matchScoreMin) : undefined
        };

        const result = await getJobApplications(jobId, params);
        if (isMounted && result) {
          setData(result);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load applications.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchApplications();
    return () => { isMounted = false; };
  }, [jobId, page, search, stage, status, resumeScoreMin, matchScoreMin, retryTrigger]);

  const handleRetry = () => {
    setRetryTrigger(prev => prev + 1);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= (data?.pagination?.totalPages || 1)) {
      setPage(newPage);
    }
  };

  return (
    <RecruiterLayout>
      <PageContainer>
        {/* Back navigation */}
        <div className="mb-6">
          <Link 
            to="/recruiter/jobs" 
            className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-primary transition-colors font-medium"
          >
            <ChevronLeft size={16} /> Back to Jobs
          </Link>
        </div>

        <PageHeader 
          title={data?.job ? `Applicants: ${data.job.title}` : 'Job Applicants'} 
          subtitle="Manage candidate profiles, interview rounds, and match scores." 
        />

        {/* Filters Section */}
        <div className="card-soft rounded-2xl p-4 bg-surface/40 border border-border/50 flex flex-col gap-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/45" size={18} />
              <input
                type="text"
                placeholder="Search candidates..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full bg-surface-strong/30 border border-border/50 rounded-xl pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            {/* Stage */}
            <select
              value={stage}
              onChange={(e) => { setStage(e.target.value); setPage(1); }}
              className="bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-primary appearance-none w-full"
            >
              <option value="">Stage (All)</option>
              {STAGE_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>

            {/* Status */}
            <select
              value={status}
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
              className="bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-primary appearance-none w-full"
            >
              <option value="">Status (All)</option>
              {STATUS_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>

            {/* Resume Score Min */}
            <input
              type="number"
              placeholder="Min Resume Score..."
              value={resumeScoreMin}
              onChange={(e) => { setResumeScoreMin(e.target.value); setPage(1); }}
              className="bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-primary w-full"
              min="0"
              max="100"
            />

            {/* Match Score Min */}
            <input
              type="number"
              placeholder="Min Match Score..."
              value={matchScoreMin}
              onChange={(e) => { setMatchScoreMin(e.target.value); setPage(1); }}
              className="bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-primary w-full"
              min="0"
              max="100"
            />
          </div>
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="space-y-4 animate-pulse">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-surface/50 rounded-2xl border border-border/40"></div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center p-12 bg-surface/50 rounded-3xl border border-destructive/20 text-center">
            <AlertTriangle className="text-destructive mb-4" size={48} />
            <h3 className="font-semibold text-lg text-foreground mb-1">Failed to Load Applicants</h3>
            <p className="text-sm text-foreground/60 max-w-sm mb-4">{error}</p>
            <button onClick={handleRetry} className="flex items-center gap-2 btn-primary py-2 px-6 rounded-xl text-sm font-semibold">
              <RefreshCw size={16} /> Retry
            </button>
          </div>
        ) : !data || !data.applications || data.applications.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-16 bg-surface/30 rounded-3xl border border-border/50 text-center">
            <Users className="text-primary/45 mb-4" size={56} />
            <h3 className="font-semibold text-lg text-foreground mb-1">No Applicants Found</h3>
            <p className="text-sm text-foreground/60 max-w-sm">No candidates matching the current filter criteria applied to this job posting.</p>
          </div>
        ) : (
          <div className="card-soft rounded-3xl overflow-hidden bg-surface/30 border border-border/50">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-surface-strong/40 text-foreground/60 text-xs uppercase tracking-wider border-b border-border/50">
                  <tr>
                    <th className="px-6 py-4 font-medium">Candidate Name</th>
                    <th className="px-6 py-4 font-medium text-center">Resume Score</th>
                    <th className="px-6 py-4 font-medium text-center">Match Score</th>
                    <th className="px-6 py-4 font-medium">Stage</th>
                    <th className="px-6 py-4 font-medium">Latest Interview</th>
                    <th className="px-6 py-4 font-medium">Applied Date</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {data.applications.map((app) => (
                    <tr key={app.applicationId} className="hover:bg-surface-strong/20 transition-colors group">
                      <td className="px-6 py-4 text-foreground font-semibold flex items-center gap-3">
                        <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 shrink-0 overflow-hidden">
                          {app.candidate?.profilePhoto ? (
                            <img src={app.candidate.profilePhoto} alt="Photo" className="h-full w-full object-cover" />
                          ) : (
                            <UserCircle size={20} className="text-primary" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-bold">{app.candidate?.fullName || 'Anonymous'}</p>
                          <p className="text-xs text-foreground/50">{app.candidate?.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-strong/40 rounded-xl text-foreground font-semibold text-sm border border-border/50">
                          <Award size={14} className="text-amber-500" />
                          {app.resume?.resumeScore || '-'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 rounded-xl text-primary font-bold text-sm border border-primary/20">
                          <Sparkles size={14} className="text-primary animate-pulse" />
                          {app.ai?.matchScore ? `${app.ai.matchScore}%` : '-'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs font-bold bg-surface-strong/50 border border-border/50 text-foreground px-3 py-1.5 rounded-xl uppercase tracking-wider">
                          {app.currentStage || 'APPLIED'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-foreground/70 font-medium">
                        {app.latestInterview ? (
                          <div>
                            <p className="text-xs font-semibold text-foreground">{app.latestInterview.stage} (Round {app.latestInterview.roundNumber})</p>
                            <p className="text-[10px] text-foreground/50 mt-0.5">{new Date(app.latestInterview.interviewDate).toLocaleDateString()} {app.latestInterview.interviewTime}</p>
                          </div>
                        ) : (
                          <span className="text-xs text-foreground/40 font-medium">No interviews scheduled</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-foreground/60 text-xs font-medium">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={14} className="opacity-60" />
                          {new Date(app.appliedAt).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={app.status} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link 
                          to={`/recruiter/applications/${app.applicationId}`}
                          className="inline-flex items-center gap-1.5 text-primary hover:underline text-xs font-semibold px-3 py-2 bg-primary/5 rounded-xl border border-primary/15 transition-all hover:bg-primary/10"
                        >
                          <Eye size={12} /> Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="px-6 py-4 border-t border-border/50 flex items-center justify-between bg-surface-strong/10">
              <p className="text-xs text-foreground/50 hidden sm:block">
                Showing <span className="font-semibold text-foreground/75">{(page - 1) * data.pagination.limit + 1}</span> to{' '}
                <span className="font-semibold text-foreground/75">
                  {Math.min(page * data.pagination.limit, data.pagination.total)}
                </span>{' '}
                of <span className="font-semibold text-foreground/75">{data.pagination.total}</span> results
              </p>
              <div className="flex items-center gap-1">
                <button 
                  disabled={page === 1}
                  onClick={() => handlePageChange(page - 1)}
                  className="p-2 border border-border/50 rounded-lg hover:bg-surface-strong transition-colors text-foreground/60 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeftIcon size={16} />
                </button>
                {Array.from({ length: data.pagination.totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePageChange(idx + 1)}
                    className={`w-8 h-8 rounded-lg font-medium text-sm flex items-center justify-center transition-colors ${
                      page === idx + 1 
                        ? 'bg-primary text-primary-foreground shadow-sm' 
                        : 'hover:bg-surface-strong text-foreground/70'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
                <button 
                  disabled={page === data.pagination.totalPages}
                  onClick={() => handlePageChange(page + 1)}
                  className="p-2 border border-border/50 rounded-lg hover:bg-surface-strong transition-colors text-foreground/60 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronRightIcon size={16} />
                </button>
              </div>
            </div>
          </div>
        )}
      </PageContainer>
    </RecruiterLayout>
  );
}
