import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import JobOverview from './JobOverview';
import CompanySection from './CompanySection';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { getLatestResumeId, setLatestResumeId as persistLatestResumeId } from '../../../utils/resumeUtils';
import { applyForJob } from '../../../services/applicationService';
import { getMyResumes } from '../../../services/resumeService';
import ConfirmDialog from '../../common/ConfirmDialog';

export default function JobSidebar({ job }) {
  const navigate = useNavigate();
  const [latestResumeId, setLatestResumeId] = useState(null);
  const [isApplying, setIsApplying] = useState(false);
  const [isApplied, setIsApplied] = useState(false);
  const [showNoResumeModal, setShowNoResumeModal] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const resumeId = getLatestResumeId();
    setLatestResumeId(resumeId);

    if (import.meta.env.DEV) {
      console.log('latestResumeId value:', resumeId);
      console.log('Apply button enabled/disabled state:', !!resumeId && job?.status !== 'CLOSED');
    }
  }, [job]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleApply = async () => {
    setIsApplying(true);
    try {
      // 1. Fetch latest resumes
      const response = await getMyResumes();
      // Handle axios response wrapper
      const resumes = Array.isArray(response) ? response : (response?.data?.resumes || response?.resumes || []);

      if (!resumes || resumes.length === 0) {
        setShowNoResumeModal(true);
        setIsApplying(false);
        return;
      }

      // 2. Select default or latest
      let selectedResume = resumes.find(r => r.is_default === true);
      if (!selectedResume) {
        // Assume the first one or highest ID is latest
        selectedResume = resumes.reduce((latest, current) => {
          return (current.id > latest.id) ? current : latest;
        }, resumes[0]);
      }

      const resumeIdToUse = selectedResume.id;
      
      // Update state and local storage
      persistLatestResumeId(resumeIdToUse);
      setLatestResumeId(String(resumeIdToUse));

      // 3. Apply
      await applyForJob(job.id, resumeIdToUse);
      
      // 4. Success
      setIsApplied(true);
      showToast('Application submitted successfully!');
    } catch (error) {
      console.error(error);
      const errMsg = error.message || '';
      if (errMsg.toLowerCase().includes('already applied') || errMsg.toLowerCase().includes('duplicate')) {
        setIsApplied(true);
        showToast('You have already applied for this job.', 'error');
      } else {
        showToast(errMsg || 'Failed to apply. Please try again.', 'error');
      }
    } finally {
      setIsApplying(false);
    }
  };

  // Determine button state
  const isClosed = job?.status === 'CLOSED';
  // If no resume in localStorage currently, button shouldn't be fully disabled, 
  // because we need them to click it to fetch and show the modal if still no resume.
  // Wait, requirement 3 of previous task: "If latestResumeId does not exist: Disable the Apply Now button."
  // But requirement 8 of this task: "If no resume exists: Show a modal..."
  // If it's disabled, click won't register. So I'll remove the strict disable, OR enable it.
  // Actually, I'll allow clicking always unless closed or already applied.
  const isDisabled = isClosed || isApplied || isApplying;

  return (
    <div className="w-full lg:w-[320px] shrink-0 flex flex-col gap-6">
      {/* Action Card (Sticky) */}
      <div className="card-soft rounded-3xl p-6 bg-surface/40 border border-border/40 fade-up lg:sticky lg:top-6 z-10">
        <button
          onClick={handleApply}
          disabled={isDisabled}
          className={`w-full py-3.5 px-6 rounded-xl text-sm font-semibold flex justify-center items-center gap-2 transition-all group relative overflow-hidden ${
            isApplied 
              ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/30 cursor-default'
              : 'btn-primary disabled:opacity-50 disabled:cursor-not-allowed'
          }`}
          title={isClosed ? 'Job is closed' : ''}
        >
          <span className="relative z-10 flex items-center gap-2">
            {isApplying ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Applying...
              </>
            ) : isApplied ? (
              <>
                <CheckCircle size={16} />
                Applied
              </>
            ) : isClosed ? (
              'Closed'
            ) : (
              <>
                Apply Now
                <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </>
            )}
          </span>
          {/* Shine effect */}
          {!isDisabled && (
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
          )}
        </button>
        
        {!latestResumeId && !isClosed && !isApplied && (
          <p className="text-xs text-destructive text-center mt-3 font-medium">
            Please upload a resume before applying.
          </p>
        )}
      </div>

      <JobOverview job={job} />
      <CompanySection job={job} />

      {/* No Resume Modal */}
      <ConfirmDialog
        isOpen={showNoResumeModal}
        onClose={() => setShowNoResumeModal(false)}
        title="No Resume Found"
        description="Please upload a resume before applying to this job."
        confirmText="Go to Resume Manager"
        cancelText="Cancel"
        variant="primary"
        onConfirm={() => {
          navigate('/candidate/resume');
        }}
      />

      {/* Toast Notification */}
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
    </div>
  );
}
