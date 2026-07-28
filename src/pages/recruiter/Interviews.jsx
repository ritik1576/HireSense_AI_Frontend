import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import RecruiterLayout from '../../layouts/RecruiterLayout';
import { Calendar, Clock, CheckCircle2, AlertTriangle, Users, AlertCircle, RefreshCw, Briefcase, User } from 'lucide-react';
import InterviewCard from '../../components/interviews/InterviewCard';
import InterviewHeader from '../../components/interviews/InterviewHeader';
import InterviewSkeleton from '../../components/interviews/InterviewSkeleton';
import InterviewEmptyState from '../../components/interviews/InterviewEmptyState';
import InterviewDetailsModal from '../../components/interviews/InterviewDetailsModal';
import ScheduleInterviewModal from '../../components/interviews/ScheduleInterviewModal';
import EditInterviewModal from '../../components/interviews/EditInterviewModal';
import DeleteInterviewModal from '../../components/interviews/DeleteInterviewModal';

import { getApplicationInterviews, scheduleInterview, updateInterview, deleteInterview } from '../../services/interviewService';
import { getMyJobs } from '../../services/jobService';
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

export default function Interviews() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryApplicationId = searchParams.get('applicationId');

  // Selected Application state
  const [selectedApplicationId, setSelectedApplicationId] = useState(queryApplicationId || '');

  // Dropdown selector state
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState('');
  const [applications, setApplications] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(false);
  const [loadingApplications, setLoadingApplications] = useState(false);

  // Interviews state
  const [loading, setLoading] = useState(false);
  const [interviews, setInterviews] = useState([]);
  const [error, setError] = useState(null);

  // Filters & Tabs
  const [activeTab, setActiveTab] = useState('upcoming');
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('');

  // Modals state
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // Sync selectedApplicationId with query param changes
  useEffect(() => {
    if (queryApplicationId) {
      setSelectedApplicationId(queryApplicationId);
    }
  }, [queryApplicationId]);

  // Load jobs for selector if no applicationId is active
  useEffect(() => {
    const fetchJobs = async () => {
      setLoadingJobs(true);
      try {
        const jobsList = await getMyJobs();
        setJobs(Array.isArray(jobsList) ? jobsList : []);
      } catch (err) {
        console.error('Error fetching jobs:', err);
      } finally {
        setLoadingJobs(false);
      }
    };

    fetchJobs();
  }, []);

  // Fetch applications when job selection changes
  const handleJobChange = async (e) => {
    const jobId = e.target.value;
    setSelectedJobId(jobId);
    setApplications([]);
    setSelectedApplicationId('');
    setInterviews([]);
    
    if (!jobId) return;

    setLoadingApplications(true);
    try {
      const apps = await getJobApplications(jobId);
      setApplications(Array.isArray(apps) ? apps : []);
    } catch (err) {
      console.error('Error fetching job applications:', err);
    } finally {
      setLoadingApplications(false);
    }
  };

  const handleApplicationChange = (e) => {
    const appId = e.target.value;
    setSelectedApplicationId(appId);
    
    // Update query params to persist selection
    if (appId) {
      setSearchParams({ applicationId: appId });
    } else {
      searchParams.delete('applicationId');
      setSearchParams(searchParams);
    }
  };

  // Fetch interviews for selected application
  const fetchInterviews = async () => {
    if (!selectedApplicationId) {
      setInterviews([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await getApplicationInterviews(selectedApplicationId);
      setInterviews(Array.isArray(data) ? data : (data?.interviews || []));
    } catch (err) {
      console.error(err);
      const status = err.response?.status;
      let errorMsg = 'Failed to load interviews. Please try again.';
      if (status === 401) errorMsg = 'Unauthorized. Please login.';
      if (status === 403) errorMsg = 'Forbidden access.';
      if (status === 404) errorMsg = 'Application interviews not found.';
      if (status === 422) errorMsg = 'Unprocessable request.';
      if (status === 500) errorMsg = 'Internal Server Error.';
      if (!navigator.onLine || err.message === 'Network Error') {
        errorMsg = 'Network failure. Please check connection.';
      }
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, [selectedApplicationId]);

  const handleOpenDetails = (interview) => {
    setSelectedInterview(interview);
    setIsDetailsOpen(true);
  };

  const handleOpenEdit = (interview) => {
    setSelectedInterview(interview);
    setIsEditOpen(true);
  };

  const handleOpenDelete = (interview) => {
    setSelectedInterview(interview);
    setIsDeleteOpen(true);
  };

  // Mutator actions
  const handleScheduleSubmit = async (formData) => {
    try {
      setError(null);
      // Backend expects: application_id, round_number, interview_date, interview_time, interview_mode, interviewer_name, duration, and conditional meeting_link or venue
      const payload = {
        application_id: parseInt(selectedApplicationId, 10),
        round_number: parseInt(formData.roundNumber, 10),
        interview_date: formData.date,
        interview_time: formData.time,
        interview_mode: formData.type,
        interviewer_name: formData.interviewerName,
        duration: parseInt(formData.duration, 10),
        stage: formData.stage,
        notes: formData.notes
      };

      if (formData.type === 'ONLINE') {
        payload.meeting_link = formData.meetingLink;
      } else {
        payload.venue = formData.venue;
      }

      await scheduleInterview(payload);
      setIsScheduleOpen(false);
      fetchInterviews();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.response?.data?.error || 'Failed to schedule interview.');
    }
  };

  const handleEditSubmit = async (formData) => {
    try {
      setError(null);
      // Map back to backend structure
      const payload = {
        round_number: parseInt(formData.roundNumber, 10),
        interview_date: formData.date,
        interview_time: formData.time,
        interview_mode: formData.type,
        interviewer_name: formData.interviewerName,
        duration: parseInt(formData.duration, 10),
        stage: formData.stage,
        status: formData.status,
        notes: formData.notes
      };

      if (formData.type === 'ONLINE') {
        payload.meeting_link = formData.meetingLink;
      } else {
        payload.venue = formData.venue;
      }

      await updateInterview(formData.id, payload);
      setIsEditOpen(false);
      setSelectedInterview(null);
      fetchInterviews();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.response?.data?.error || 'Failed to update interview.');
    }
  };

  const handleDeleteSubmit = async (id) => {
    try {
      setError(null);
      await deleteInterview(id);
      setIsDeleteOpen(false);
      setSelectedInterview(null);
      fetchInterviews();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.response?.data?.error || 'Failed to cancel interview.');
    }
  };

  // Helper sorting and normalization
  const parseTime = (timeStr) => {
    if (!timeStr) return 0;
    const match = timeStr.match(/^(\d+):(\d+)\s*(AM|PM)?/i);
    if (!match) return 0;
    let hrs = parseInt(match[1], 10);
    const mins = parseInt(match[2], 10);
    const meridian = match[3];
    if (meridian) {
      if (meridian.toUpperCase() === 'PM' && hrs < 12) hrs += 12;
      if (meridian.toUpperCase() === 'AM' && hrs === 12) hrs = 0;
    }
    return hrs * 60 + mins;
  };

  const normalizeInterview = (item) => {
    return {
      id: item.id,
      companyName: item.companyName || item.job?.companyName || item.job?.company?.name || item.application?.job?.companyName || 'HireSense Partner',
      candidateName: item.candidateName || item.application?.candidate?.name || 'Candidate',
      role: item.role || item.job?.role || item.job?.title || item.application?.job?.title || 'Software Engineer',
      stage: item.stage || 'TECHNICAL',
      status: item.status || 'SCHEDULED',
      date: item.interviewDate || item.date || '',
      time: item.interviewTime || item.time || '',
      roundNumber: item.roundNumber || item.round_number || 1,
      duration: item.duration || '45',
      type: item.interviewMode || item.type || 'ONLINE',
      meetingLink: item.meetingLink || item.meeting_link || '',
      venue: item.venue || '',
      interviewerName: item.interviewerName || item.interviewer_name || 'Interviewer',
      interviewerRole: item.interviewerRole || item.interviewer_role || 'Technical Expert',
      notes: item.notes || '',
      history: item.history || []
    };
  };

  const getNormalizedSortedList = () => {
    const normalized = interviews.map(normalizeInterview);
    
    // Sort by: Round Number, Interview Date, Interview Time
    return normalized.sort((a, b) => {
      const rA = parseInt(a.roundNumber, 10);
      const rB = parseInt(b.roundNumber, 10);
      if (rA !== rB) return rA - rB;

      const dA = new Date(a.date).getTime() || 0;
      const dB = new Date(b.date).getTime() || 0;
      if (dA !== dB) return dA - dB;

      return parseTime(a.time) - parseTime(b.time);
    });
  };

  const sortedNormalizedInterviews = getNormalizedSortedList();

  const filteredInterviews = sortedNormalizedInterviews.filter(item => {
    // Filter by Tab
    if (activeTab === 'upcoming') {
      if (['COMPLETED', 'CANCELLED', 'MISSED'].includes(item.status)) return false;
    } else if (activeTab === 'completed') {
      if (item.status !== 'COMPLETED') return false;
    } else if (activeTab === 'cancelled') {
      if (!['CANCELLED', 'MISSED'].includes(item.status)) return false;
    }

    // Filter by Search Query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchCandidate = item.candidateName?.toLowerCase().includes(query);
      const matchRole = item.role?.toLowerCase().includes(query);
      if (!matchCandidate && !matchRole) return false;
    }

    // Filter by Stage
    if (stageFilter && item.stage !== stageFilter) return false;

    return true;
  });

  const totalUpcoming = sortedNormalizedInterviews.filter(item => ['SCHEDULED', 'RESCHEDULED', 'ONGOING'].includes(item.status)).length;
  const totalCompleted = sortedNormalizedInterviews.filter(item => item.status === 'COMPLETED').length;
  const totalCancelled = sortedNormalizedInterviews.filter(item => ['CANCELLED', 'MISSED'].includes(item.status)).length;

  return (
    <RecruiterLayout>
      <div className="p-4 md:p-8 space-y-8 max-w-[1600px] mx-auto pb-20 fade-up">
        
        {/* Active Application Selector Panel (if queryParam not loaded or recruiter wants to switch candidate) */}
        <div className="card-soft p-5 rounded-2xl bg-white/40 dark:bg-black/20 backdrop-blur-md border border-white/20 dark:border-white/10 flex flex-col md:flex-row gap-4 items-center justify-between shadow-xs">
          <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
            <div className="flex items-center gap-2 text-primary font-bold shrink-0">
              <Briefcase size={18} />
              <span>Select Active Loop:</span>
            </div>
            
            {/* Job selector */}
            <div className="w-full md:w-64">
              <select
                value={selectedJobId}
                onChange={handleJobChange}
                className="w-full bg-white/50 dark:bg-neutral-900/50 border border-border/60 rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary text-foreground/75 cursor-pointer font-medium"
              >
                <option value="">-- Choose Job --</option>
                {jobs.map(job => (
                  <option key={job.id} value={job.id}>{job.title || job.role}</option>
                ))}
              </select>
            </div>

            {/* Candidate selector */}
            <div className="w-full md:w-64">
              <select
                value={selectedApplicationId}
                onChange={handleApplicationChange}
                disabled={!selectedJobId || loadingApplications}
                className="w-full bg-white/50 dark:bg-neutral-900/50 border border-border/60 rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary text-foreground/75 cursor-pointer font-medium disabled:opacity-50"
              >
                <option value="">-- Select Candidate --</option>
                {applications.map(app => (
                  <option key={app.id} value={app.id}>
                    {app.candidate?.name || app.candidateName || `Applicant #${app.id}`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {selectedApplicationId && (
            <div className="text-xs font-semibold text-accent/90 bg-accent/10 px-3 py-1.5 rounded-full shrink-0">
              Active Application ID: #{selectedApplicationId}
            </div>
          )}
        </div>

        {/* Recruiter Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="card-soft p-5 rounded-2xl bg-white/40 dark:bg-black/20 backdrop-blur-md border border-white/20 dark:border-white/10 flex items-center gap-4 hover:shadow-md transition-all">
            <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Calendar size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider">Active Slots</p>
              <p className="text-2xl font-bold text-foreground/90">{totalUpcoming}</p>
            </div>
          </div>

          <div className="card-soft p-5 rounded-2xl bg-white/40 dark:bg-black/20 backdrop-blur-md border border-white/20 dark:border-white/10 flex items-center gap-4 hover:shadow-md transition-all">
            <div className="h-12 w-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider">Completed</p>
              <p className="text-2xl font-bold text-foreground/90">{totalCompleted}</p>
            </div>
          </div>

          <div className="card-soft p-5 rounded-2xl bg-white/40 dark:bg-black/20 backdrop-blur-md border border-white/20 dark:border-white/10 flex items-center gap-4 hover:shadow-md transition-all">
            <div className="h-12 w-12 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center">
              <AlertTriangle size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider">Cancelled / Missed</p>
              <p className="text-2xl font-bold text-foreground/90">{totalCancelled}</p>
            </div>
          </div>
        </div>

        {/* Filters and Search Header */}
        <InterviewHeader
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          stageFilter={stageFilter}
          setStageFilter={setStageFilter}
          stages={STAGE_OPTIONS}
          onScheduleClick={selectedApplicationId ? () => setIsScheduleOpen(true) : null}
          isRecruiter={true}
        />

        {/* Error boundary */}
        {error && (
          <div className="card-soft p-6 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-rose-700 dark:text-rose-300">
              <AlertCircle className="shrink-0" />
              <div>
                <h4 className="font-bold text-sm">Error Loading Loops</h4>
                <p className="text-xs">{error}</p>
              </div>
            </div>
            <button 
              onClick={fetchInterviews}
              className="btn-primary py-2 px-4 rounded-xl text-xs flex items-center gap-1.5"
            >
              <RefreshCw size={14} /> Retry
            </button>
          </div>
        )}

        {/* Content list / loader / empty */}
        {!selectedApplicationId ? (
          <div className="card-soft rounded-3xl p-16 bg-white/30 dark:bg-black/10 backdrop-blur-md border border-white/20 dark:border-white/10 flex flex-col items-center justify-center text-center max-w-2xl mx-auto my-6 fade-up">
            <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary shadow-xs">
              <Users size={28} />
            </div>
            <h3 className="text-xl font-semibold text-foreground/90 mb-2">No Candidate Selected</h3>
            <p className="text-foreground/60 max-w-sm mb-2 text-sm leading-relaxed">
              Please choose a Job and then select a Candidate application above to view and manage their loop.
            </p>
          </div>
        ) : loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <InterviewSkeleton />
            <InterviewSkeleton />
            <InterviewSkeleton />
          </div>
        ) : error ? (
          null
        ) : filteredInterviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredInterviews.map(interview => (
              <InterviewCard
                key={interview.id}
                interview={interview}
                onView={handleOpenDetails}
                onEdit={handleOpenEdit}
                onDelete={handleOpenDelete}
                isRecruiter={true}
              />
            ))}
          </div>
        ) : (
          <InterviewEmptyState
            message={`No ${activeTab} interviews scheduled for this candidate.`}
            action={{
              label: 'Schedule First Interview Round',
              onClick: () => setIsScheduleOpen(true)
            }}
          />
        )}

        {/* Details View Modal */}
        <InterviewDetailsModal
          isOpen={isDetailsOpen}
          onClose={() => {
            setIsDetailsOpen(false);
            setSelectedInterview(null);
          }}
          interview={selectedInterview}
        />

        {/* Schedule Interview Modal */}
        <ScheduleInterviewModal
          isOpen={isScheduleOpen}
          onClose={() => setIsScheduleOpen(false)}
          onSchedule={handleScheduleSubmit}
        />

        {/* Edit Interview Modal */}
        <EditInterviewModal
          isOpen={isEditOpen}
          onClose={() => {
            setIsEditOpen(false);
            setSelectedInterview(null);
          }}
          interview={selectedInterview}
          onSave={handleEditSubmit}
        />

        {/* Delete / Cancel Loop Modal */}
        <DeleteInterviewModal
          isOpen={isDeleteOpen}
          onClose={() => {
            setIsDeleteOpen(false);
            setSelectedInterview(null);
          }}
          interview={selectedInterview}
          onDelete={handleDeleteSubmit}
        />

      </div>
    </RecruiterLayout>
  );
}
