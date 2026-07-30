import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import RecruiterLayout from '../../layouts/RecruiterLayout';
import { getMyJobs } from '../../services/jobService';
import { getJobApplications } from '../../services/applicationService';
import { AlertTriangle, RefreshCw, Sparkles } from 'lucide-react';

export default function CandidateDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryTrigger, setRetryTrigger] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const findApplicationAndRedirect = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch recruiter jobs
        const jobsRes = await getMyJobs({ limit: 100 });
        const jobs = jobsRes?.jobs || [];

        // Fetch applications to locate this candidate's application ID
        let foundAppId = null;

        for (const job of jobs) {
          const appRes = await getJobApplications(job.id, { limit: 100 });
          const applications = appRes?.applications || [];
          const matched = applications.find(app => String(app.candidate?.id) === String(id));
          if (matched) {
            foundAppId = matched.id;
            break;
          }
        }

        if (isMounted) {
          if (foundAppId) {
            navigate(`/recruiter/applications/${foundAppId}`, { replace: true });
          } else {
            setError("Could not find a job application associated with this candidate.");
          }
        }
      } catch (err) {
        console.error('Error finding candidate application:', err);
        if (isMounted) {
          setError(err.message || 'Failed to locate candidate application profile.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    findApplicationAndRedirect();
    return () => { isMounted = false; };
  }, [id, navigate, retryTrigger]);

  const handleRetry = () => {
    setRetryTrigger(prev => prev + 1);
  };

  return (
    <RecruiterLayout>
      <div className="min-h-[70vh] flex items-center justify-center">
        {loading ? (
          <div className="flex flex-col items-center gap-4 fade-up">
            <Sparkles className="text-primary animate-pulse" size={32} />
            <p className="text-foreground/70 font-medium tracking-wide">Locating candidate profile...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center gap-4 text-center max-w-md p-6 bg-surface rounded-2xl border border-destructive/20 shadow-lg">
            <div className="h-14 w-14 rounded-full bg-destructive/10 text-destructive flex items-center justify-center">
              <AlertTriangle size={32} />
            </div>
            <h3 className="font-semibold text-lg text-foreground">Candidate Profile Error</h3>
            <p className="text-sm text-foreground/70 leading-relaxed">{error}</p>
            <div className="flex gap-3 mt-2">
              <Link to="/recruiter/candidates" className="btn-outline px-4 py-2 rounded-xl text-sm font-semibold">
                Back to Candidates
              </Link>
              <button 
                onClick={handleRetry} 
                className="flex items-center gap-2 btn-primary px-4 py-2 rounded-xl shadow-md font-semibold text-sm"
              >
                <RefreshCw size={14} /> Retry
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </RecruiterLayout>
  );
}
