import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import JobHeader from '../../components/candidate/job-details/JobHeader';
import JobDescription from '../../components/candidate/job-details/JobDescription';
import JobSkills from '../../components/candidate/job-details/JobSkills';
import JobSidebar from '../../components/candidate/job-details/JobSidebar';
import JobDetailSkeleton from '../../components/candidate/job-details/JobDetailSkeleton';
import JobNotFound from '../../components/candidate/job-details/JobNotFound';
import { getJob } from '../../services/jobService';
import { AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchJobDetails = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getJob(id);
      
      // If data is empty or missing expected title, handle as not found
      if (!data || !data.title) {
        setJob(null);
      } else {
        setJob(data);
      }
    } catch (err) {
      console.error('[JobDetails] Fetch error:', err);
      // Handle 404 explicitly
      if (err.message.includes('404') || err.message.toLowerCase().includes('not found')) {
        setJob(null);
      } else {
        setError(err.message || 'Failed to load job details.');
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchJobDetails();
  }, [fetchJobDetails]);

  // ── Error state ─────────────────────────────────────
  if (error) {
    return (
      <CandidateLayout>
        <PageContainer>
          <PageHeader
            title="Job Details"
            breadcrumbs={[
              { label: 'Jobs', path: '/candidate/jobs' },
              { label: 'Error' },
            ]}
          />
          <div className="card-soft rounded-3xl p-12 md:p-16 bg-surface/40 border border-destructive/20 flex flex-col items-center justify-center text-center fade-up">
            <div className="h-16 w-16 bg-destructive/10 rounded-full flex items-center justify-center mb-5 text-destructive border border-destructive/20">
              <AlertCircle size={28} />
            </div>
            <h3 className="text-lg font-semibold text-foreground/90 mb-2">Error Loading Job</h3>
            <p className="text-sm text-foreground/60 max-w-sm mb-6 leading-relaxed">{error}</p>
            <div className="flex gap-3">
              <button
                onClick={() => navigate('/candidate/jobs')}
                className="btn-outline py-2.5 px-5 rounded-xl text-sm font-semibold flex items-center gap-2"
              >
                <ArrowLeft size={16} />
                Back to Jobs
              </button>
              <button
                onClick={fetchJobDetails}
                className="btn-primary py-2.5 px-5 rounded-xl text-sm font-semibold flex items-center gap-2"
              >
                <RefreshCw size={16} />
                Try Again
              </button>
            </div>
          </div>
        </PageContainer>
      </CandidateLayout>
    );
  }

  // ── Main Layout Wrapper ─────────────────────────────
  return (
    <CandidateLayout>
      <PageContainer>
        <PageHeader
          title="Job Details"
          breadcrumbs={[
            { label: 'Jobs', path: '/candidate/jobs' },
            { label: job ? job.title : 'Details' },
          ]}
        />
        
        {loading ? (
          <JobDetailSkeleton />
        ) : !job ? (
          <JobNotFound />
        ) : (
          <div className="flex flex-col lg:flex-row gap-6 items-start relative">
            {/* Main Content */}
            <div className="flex-1 space-y-6 w-full min-w-0">
              <JobHeader job={job} />
              <JobDescription job={job} />
              <JobSkills job={job} />
            </div>

            {/* Sidebar */}
            <JobSidebar job={job} />
          </div>
        )}
      </PageContainer>
    </CandidateLayout>
  );
}
