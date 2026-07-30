import React, { useState, useEffect, useCallback } from 'react';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import JobCard from '../../components/candidate/jobs/JobCard';
import JobSkeleton from '../../components/candidate/jobs/JobSkeleton';
import EmptyState from '../../components/common/EmptyState';
import { getSavedJobs, removeSavedJob } from '../../services/jobService';
import { AlertCircle, RefreshCw, Bookmark, CheckCircle } from 'lucide-react';

export default function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchSavedJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getSavedJobs();
      setSavedJobs(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to load saved jobs.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSavedJobs();
  }, [fetchSavedJobs]);

  const handleToggleSave = async (job) => {
    const jobId = job.id ?? job.job_id ?? job._id;
    // Optimistically remove from list
    setSavedJobs(prev => prev.filter(j => (j.id ?? j.job_id ?? j._id) !== jobId));
    try {
      await removeSavedJob(jobId);
      showToast('success', 'Job removed from saved jobs.');
    } catch (err) {
      // Revert on error
      setSavedJobs(prev => [...prev, job]);
      showToast('error', err.message || 'Failed to remove saved job.');
    }
  };

  // ── Error state ─────────────────────────────────────
  if (error) {
    return (
      <CandidateLayout>
        <PageContainer>
          <PageHeader
            title="Saved Jobs"
            subtitle="Keep track of jobs you are interested in and apply later."
            breadcrumbs={[
              { label: 'Dashboard', path: '/candidate/dashboard' },
              { label: 'Saved Jobs' },
            ]}
          />
          <div className="card-soft rounded-3xl p-12 md:p-16 bg-surface/40 border border-destructive/20 flex flex-col items-center justify-center text-center fade-up">
            <div className="h-16 w-16 bg-destructive/10 rounded-full flex items-center justify-center mb-5 text-destructive border border-destructive/20">
              <AlertCircle size={28} />
            </div>
            <h3 className="text-lg font-semibold text-foreground/90 mb-2">Failed to load saved jobs</h3>
            <p className="text-sm text-foreground/60 max-w-sm mb-6 leading-relaxed">{error}</p>
            <button
              onClick={fetchSavedJobs}
              className="btn-primary py-2.5 px-5 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        </PageContainer>
      </CandidateLayout>
    );
  }

  return (
    <CandidateLayout>
      <PageContainer>
        {toast && (
          <div className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-xl border backdrop-blur-md transition-all duration-300 animate-in fade-in slide-in-from-top-4 ${
            toast.type === 'success' 
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400' 
              : 'bg-destructive/10 border-destructive/20 text-destructive'
          }`}>
            {toast.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
            <span className="text-sm font-semibold">{toast.message}</span>
          </div>
        )}
        
        <PageHeader 
          title="Saved Jobs" 
          subtitle="Keep track of jobs you are interested in and apply later." 
          breadcrumbs={[
            { label: 'Dashboard', path: '/candidate/dashboard' },
            { label: 'Saved Jobs' },
          ]}
          action={
            !loading && savedJobs.length > 0 && (
              <span className="text-xs font-medium text-foreground/50 bg-surface-strong/40 px-3 py-1.5 rounded-full border border-border/40">
                {savedJobs.length} saved job{savedJobs.length !== 1 ? 's' : ''}
              </span>
            )
          }
        />
        
        <div className="space-y-6 fade-up">
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <JobSkeleton key={i} />
              ))}
            </div>
          ) : savedJobs.length === 0 ? (
            <EmptyState
              icon={Bookmark}
              title="No saved jobs"
              description="You haven't saved any jobs yet. Browse open positions and bookmark the ones you're interested in!"
            />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedJobs.map((job) => {
                const jobId = job.id ?? job.job_id ?? job._id;
                return (
                  <JobCard 
                    key={jobId} 
                  job={job} 
                  isSaved={true}
                  onToggleSave={handleToggleSave}
                />
              )})}
            </div>
          )}
        </div>
      </PageContainer>
    </CandidateLayout>
  );
}
