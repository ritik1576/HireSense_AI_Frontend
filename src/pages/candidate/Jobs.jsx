import React, { useState, useEffect, useMemo, useCallback } from 'react';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import JobSearch from '../../components/candidate/jobs/JobSearch';
import JobFilters from '../../components/candidate/jobs/JobFilters';
import JobList from '../../components/candidate/jobs/JobList';
import { getJobs, getSavedJobs, saveJob, removeSavedJob } from '../../services/jobService';
import { AlertCircle, RefreshCw, Briefcase, CheckCircle } from 'lucide-react';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [savedJobIds, setSavedJobIds] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };
  
  // Filtering and search state
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    employment_type: '',
    work_mode: '',
    location: '',
    experience: ''
  });

  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [jobsData, savedData] = await Promise.all([
        getJobs(),
        getSavedJobs()
      ]);
      setJobs(Array.isArray(jobsData) ? jobsData : []);
      const savedList = Array.isArray(savedData) ? savedData : [];
      setSavedJobIds(savedList.map(j => j.id ?? j.job_id ?? j._id));
    } catch (err) {
      setError(err.message || 'Failed to load jobs.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  // Extract unique locations for the filter dropdown
  const availableLocations = useMemo(() => {
    const locs = jobs.map(j => j.location).filter(Boolean);
    return [...new Set(locs)].sort();
  }, [jobs]);

  // Frontend filtering logic
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      // Search by title or company
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        const titleMatch = job.title?.toLowerCase().includes(term);
        const company = job.company_name || job.Company?.name || job.Recruiter?.company_name || '';
        const companyMatch = company.toLowerCase().includes(term);
        if (!titleMatch && !companyMatch) return false;
      }

      // Filters
      if (filters.employment_type && job.employment_type !== filters.employment_type) return false;
      if (filters.work_mode && job.work_mode !== filters.work_mode) return false;
      if (filters.location && job.location !== filters.location) return false;
      
      // Experience filter: user wants jobs requiring <= their filter value, or just exact match?
      // Usually a filter like "3+ years" means we show jobs requiring <= 3 years if the candidate has 3 years.
      // But here it's just frontend filtering. Let's filter jobs requiring <= selected experience.
      if (filters.experience !== '') {
        const expReq = Number(job.experience_required || 0);
        const filterExp = Number(filters.experience);
        if (expReq > filterExp) return false;
      }

      return true;
    });
  }, [jobs, searchTerm, filters]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setFilters({
      employment_type: '',
      work_mode: '',
      location: '',
      experience: ''
    });
  };

  const handleToggleSave = async (job) => {
    const jobId = job.id ?? job.job_id ?? job._id;
    const isSaved = savedJobIds.includes(jobId);
    
    try {
      if (isSaved) {
        setSavedJobIds(prev => prev.filter(id => id !== jobId));
        await removeSavedJob(jobId);
        showToast('success', 'Job removed from saved jobs.');
      } else {
        setSavedJobIds(prev => [...prev, jobId]);
        await saveJob(jobId);
        showToast('success', 'Job saved successfully!');
      }
    } catch (err) {
      if (isSaved) {
        setSavedJobIds(prev => [...prev, jobId]);
      } else {
        setSavedJobIds(prev => prev.filter(id => id !== jobId));
      }
      showToast('error', err.message || 'Failed to toggle save status.');
    }
  };

  // ── Error state ─────────────────────────────────────
  if (error) {
    return (
      <CandidateLayout>
        <PageContainer>
          <PageHeader
            title="Explore Jobs"
            subtitle="Find your next career opportunity."
            breadcrumbs={[
              { label: 'Dashboard', path: '/candidate/dashboard' },
              { label: 'Jobs' },
            ]}
          />
          <div className="card-soft rounded-3xl p-12 md:p-16 bg-surface/40 border border-destructive/20 flex flex-col items-center justify-center text-center fade-up">
            <div className="h-16 w-16 bg-destructive/10 rounded-full flex items-center justify-center mb-5 text-destructive border border-destructive/20">
              <AlertCircle size={28} />
            </div>
            <h3 className="text-lg font-semibold text-foreground/90 mb-2">Failed to load jobs</h3>
            <p className="text-sm text-foreground/60 max-w-sm mb-6 leading-relaxed">{error}</p>
            <button
              onClick={fetchJobs}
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

  // ── Main content ────────────────────────────────────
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
          title="Explore Jobs"
          subtitle="Find your next career opportunity matched to your skills."
          breadcrumbs={[
            { label: 'Dashboard', path: '/candidate/dashboard' },
            { label: 'Jobs' },
          ]}
          action={
            !loading && jobs.length > 0 && (
              <span className="text-xs font-medium text-foreground/50 bg-surface-strong/40 px-3 py-1.5 rounded-full border border-border/40">
                {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} found
              </span>
            )
          }
        />

        <div className="space-y-6 fade-up">
          {/* Search & Filters */}
          <div className="card-soft rounded-2xl p-4 md:p-5 flex flex-col gap-4">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <JobSearch value={searchTerm} onChange={setSearchTerm} />
            </div>
            
            <div className="pt-4 border-t border-border/30">
              <JobFilters 
                filters={filters} 
                setFilters={setFilters} 
                availableLocations={availableLocations}
              />
            </div>
          </div>

          {/* Jobs List */}
          <section>
            <JobList 
              jobs={filteredJobs} 
              loading={loading} 
              onClearFilters={handleClearFilters}
              savedJobIds={savedJobIds}
              onToggleSave={handleToggleSave}
            />
          </section>
        </div>
      </PageContainer>
    </CandidateLayout>
  );
}
