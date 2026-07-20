import React, { useState, useEffect, useMemo, useCallback } from 'react';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import AppliedJobList from '../../components/candidate/applied-jobs/AppliedJobList';
import AppliedJobsFilters from '../../components/candidate/applied-jobs/AppliedJobsFilters';
import { getAppliedJobs } from '../../services/jobService';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function AppliedJobs() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filtering and search state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortOrder, setSortOrder] = useState('LATEST');

  const fetchAppliedJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAppliedJobs();
      setApplications(Array.isArray(data) ? data : (data.jobs || data.applications || []));
    } catch (err) {
      setError(err.message || 'Failed to load applied jobs.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAppliedJobs();
  }, [fetchAppliedJobs]);

  const hasFilters = searchTerm.length > 0 || statusFilter !== 'ALL';

  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('ALL');
  };

  // Frontend filtering logic
  const filteredAndSortedApps = useMemo(() => {
    let filtered = applications.filter(app => {
      const job = app.Job || {};
      
      // Search by job title or company
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        const titleMatch = job.title?.toLowerCase().includes(term);
        const company = job.company_name || job.Company?.name || job.Recruiter?.company_name || '';
        const companyMatch = company.toLowerCase().includes(term);
        if (!titleMatch && !companyMatch) return false;
      }

      // Filter by status
      if (statusFilter !== 'ALL' && app.status !== statusFilter) {
        return false;
      }

      return true;
    });

    // Sorting
    filtered.sort((a, b) => {
      const dateA = new Date(a.created_at || 0).getTime();
      const dateB = new Date(b.created_at || 0).getTime();
      
      if (sortOrder === 'LATEST') {
        return dateB - dateA;
      } else {
        return dateA - dateB;
      }
    });

    return filtered;
  }, [applications, searchTerm, statusFilter, sortOrder]);

  // ── Error state ─────────────────────────────────────
  if (error) {
    return (
      <CandidateLayout>
        <PageContainer>
          <PageHeader
            title="Applied Jobs"
            breadcrumbs={[
              { label: 'Dashboard', path: '/candidate/dashboard' },
              { label: 'Applied Jobs' },
            ]}
          />
          <div className="card-soft rounded-3xl p-12 md:p-16 bg-surface/40 border border-destructive/20 flex flex-col items-center justify-center text-center fade-up">
            <div className="h-16 w-16 bg-destructive/10 rounded-full flex items-center justify-center mb-5 text-destructive border border-destructive/20">
              <AlertCircle size={28} />
            </div>
            <h3 className="text-lg font-semibold text-foreground/90 mb-2">Failed to load applications</h3>
            <p className="text-sm text-foreground/60 max-w-sm mb-6 leading-relaxed">{error}</p>
            <button
              onClick={fetchAppliedJobs}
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
        <PageHeader
          title="Applied Jobs"
          subtitle="Track the status of your job applications."
          breadcrumbs={[
            { label: 'Dashboard', path: '/candidate/dashboard' },
            { label: 'Applied Jobs' },
          ]}
          action={
            !loading && applications.length > 0 && (
              <span className="text-xs font-medium text-foreground/50 bg-surface-strong/40 px-3 py-1.5 rounded-full border border-border/40">
                {filteredAndSortedApps.length} application{filteredAndSortedApps.length !== 1 ? 's' : ''} found
              </span>
            )
          }
        />

        <div className="space-y-6 fade-up">
          {/* Search & Filters */}
          <div className="card-soft rounded-2xl p-4 md:p-5 flex flex-col gap-4">
            <AppliedJobsFilters 
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              hasFilters={hasFilters}
              onClearFilters={handleClearFilters}
            />
          </div>

          {/* Jobs List */}
          <section>
            <AppliedJobList 
              applications={filteredAndSortedApps} 
              loading={loading} 
              hasFilters={hasFilters}
              onClearFilters={handleClearFilters}
            />
          </section>
        </div>
      </PageContainer>
    </CandidateLayout>
  );
}
