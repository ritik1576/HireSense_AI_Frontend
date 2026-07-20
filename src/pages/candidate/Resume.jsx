import React, { useState, useEffect, useCallback, useRef } from 'react';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import ResumeUploader from '../../components/candidate/resume/ResumeUploader';
import ResumeList from '../../components/candidate/resume/ResumeList';
import { getMyResumes, deleteResume } from '../../services/resumeService';
import { setLatestResumeId, getLatestResumeId, clearLatestResumeId, findNewestResumeId } from '../../utils/resumeUtils';
import { AlertCircle, CheckCircle, FileText, RefreshCw } from 'lucide-react';

export default function Resume() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const uploaderRef = useRef(null);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchResumes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getMyResumes();
      console.log('[Resume] Fetched resumes:', data);
      const list = Array.isArray(data) ? data : [];
      setResumes(list);

      // Keep localStorage in sync — store the latest resume's ID
      if (list.length > 0) {
        const newestId = findNewestResumeId(list);
        if (newestId) {
          setLatestResumeId(newestId, 'updated');
        }
      } else {
        clearLatestResumeId();
      }
    } catch (err) {
      console.error('[Resume] Fetch error:', err);
      setError(err.message || 'Failed to load resumes.');
      if (err.message?.includes('Unauthorized') || err.message?.includes('401')) {
        showToast('error', 'Session expired. Please log in again.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchResumes();
  }, [fetchResumes]);

  const handleUploadSuccess = useCallback((result) => {
    showToast('success', 'Resume uploaded successfully!');
    fetchResumes();
  }, [fetchResumes]);

  const handleUploadError = useCallback((message) => {
    showToast('error', message);
  }, []);

  const handleDelete = useCallback(async (resumeId) => {
    try {
      await deleteResume(resumeId);
      showToast('success', 'Resume deleted successfully.');

      const remainingResumes = resumes.filter(r => (r._id || r.id) !== resumeId);
      if (remainingResumes.length > 0) {
        const newestId = findNewestResumeId(remainingResumes);
        if (newestId) {
          setLatestResumeId(newestId, 'updated');
        }
      } else {
        clearLatestResumeId();
      }

      fetchResumes();
    } catch (err) {
      console.error('[Resume] Delete error:', err);
      showToast('error', err.message || 'Failed to delete resume.');
    }
  }, [fetchResumes]);

  const scrollToUploader = () => {
    uploaderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const latestResumeId = getLatestResumeId();

  // ── Loading skeleton ────────────────────────────────
  if (loading) {
    return (
      <CandidateLayout>
        <PageContainer>
          <PageHeader
            title="Resume Manager"
            subtitle="Upload, manage, and track your resumes."
            breadcrumbs={[
              { label: 'Dashboard', path: '/candidate/dashboard' },
              { label: 'Resume' },
            ]}
          />
          <div className="space-y-6">
            {/* Uploader skeleton */}
            <div className="card-soft rounded-3xl p-14 border-2 border-dashed border-border/40 bg-surface/20 animate-pulse flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-border/20 mb-5" />
              <div className="h-5 w-48 bg-border/20 rounded mb-2" />
              <div className="h-4 w-64 bg-border/15 rounded mb-5" />
              <div className="h-10 w-32 bg-border/20 rounded-xl" />
            </div>
            {/* Card skeletons */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card-soft rounded-2xl p-5 bg-surface/30 animate-pulse border border-border/30">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-border/20" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-3/4 bg-border/20 rounded" />
                      <div className="h-3 w-1/2 bg-border/15 rounded" />
                      <div className="h-3 w-2/3 bg-border/15 rounded" />
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/20 flex gap-2">
                    <div className="h-7 w-20 bg-border/15 rounded-lg" />
                    <div className="h-7 w-16 bg-border/15 rounded-lg ml-auto" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </PageContainer>
      </CandidateLayout>
    );
  }

  // ── Error state ─────────────────────────────────────
  if (error) {
    return (
      <CandidateLayout>
        <PageContainer>
          <PageHeader
            title="Resume Manager"
            subtitle="Upload, manage, and track your resumes."
            breadcrumbs={[
              { label: 'Dashboard', path: '/candidate/dashboard' },
              { label: 'Resume' },
            ]}
          />
          <div className="card-soft rounded-3xl p-12 md:p-16 bg-surface/40 border border-destructive/20 flex flex-col items-center justify-center text-center fade-up">
            <div className="h-16 w-16 bg-destructive/10 rounded-full flex items-center justify-center mb-5 text-destructive border border-destructive/20">
              <AlertCircle size={28} />
            </div>
            <h3 className="text-lg font-semibold text-foreground/90 mb-2">Failed to load resumes</h3>
            <p className="text-sm text-foreground/60 max-w-sm mb-6 leading-relaxed">{error}</p>
            <button
              onClick={fetchResumes}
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
          title="Resume Manager"
          subtitle="Upload, manage, and track your resumes."
          breadcrumbs={[
            { label: 'Dashboard', path: '/candidate/dashboard' },
            { label: 'Resume' },
          ]}
          action={
            resumes.length > 0 && (
              <span className="text-xs font-medium text-foreground/50 bg-surface-strong/40 px-3 py-1.5 rounded-full border border-border/40">
                {resumes.length} resume{resumes.length !== 1 ? 's' : ''}
              </span>
            )
          }
        />

        <div className="space-y-8 fade-up">
          {/* Upload section */}
          <div ref={uploaderRef}>
            <ResumeUploader
              onUploadSuccess={handleUploadSuccess}
              onUploadError={handleUploadError}
            />
          </div>

          {/* Resume list / empty state */}
          <section>
            <h2 className="font-semibold text-foreground/80 mb-4 flex items-center gap-2 text-sm">
              <FileText size={16} className="text-primary" />
              Your Resumes
            </h2>
            <ResumeList
              resumes={resumes}
              onDelete={handleDelete}
              onUploadClick={scrollToUploader}
              latestResumeId={latestResumeId}
            />
          </section>
        </div>

        {/* Toast notification */}
        {toast && (
          <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-xl border backdrop-blur-md text-sm font-medium fade-up ${
            toast.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600'
              : 'bg-destructive/10 border-destructive/30 text-destructive'
          }`}>
            {toast.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
            {toast.message}
          </div>
        )}
      </PageContainer>
    </CandidateLayout>
  );
}
