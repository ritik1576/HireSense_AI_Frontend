import React, { useState, useEffect } from 'react';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import InterviewCard from '../../components/interviews/InterviewCard';
import InterviewHeader from '../../components/interviews/InterviewHeader';
import InterviewSkeleton from '../../components/interviews/InterviewSkeleton';
import InterviewEmptyState from '../../components/interviews/InterviewEmptyState';
import InterviewDetailsModal from '../../components/interviews/InterviewDetailsModal';
import InterviewStepper from '../../components/interviews/InterviewStepper';
import { getCandidateInterviews } from '../../services/interviewService';
import { AlertCircle, RefreshCw } from 'lucide-react';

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

export default function InterviewSchedule() {
  const [loading, setLoading] = useState(true);
  const [interviews, setInterviews] = useState([]);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('');
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const fetchInterviews = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCandidateInterviews();
      const list = Array.isArray(data) ? data : (data?.interviews || []);
      setInterviews(list);
    } catch (err) {
      console.error(err);
      const status = err.response?.status;
      let errorMsg = 'Failed to fetch candidate interviews. Please try again.';
      if (status === 401) errorMsg = 'Unauthorized. Please log in again.';
      if (status === 403) errorMsg = 'Forbidden. You do not have permission to view this.';
      if (status === 404) errorMsg = 'Interviews not found.';
      if (status === 422) errorMsg = 'Unprocessable entity error.';
      if (status === 500) errorMsg = 'Internal Server Error. Please contact support.';
      if (!navigator.onLine || err.message === 'Network Error') {
        errorMsg = 'Network failure. Please check your internet connection.';
      }
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  const handleViewDetails = (interview) => {
    setSelectedInterview(interview);
    setIsDetailsOpen(true);
  };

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
      id: item.id || item.application_id,
      companyName: item.company_name || 'OpenAI Tech',
      candidateName: item.candidateName || 'Candidate',
      role: item.job_title || 'Frontend Developer',
      stage: item.stage || 'TECHNICAL',
      status: item.status || 'SCHEDULED',
      title: item.title || 'Technical Interview',
      date: item.interview_date || '',
      time: item.interview_time || '',
      roundNumber: item.roundNumber || item.round_number || 1,
      duration: item.duration_minutes || item.duration || '45',
      type: item.interview_mode || 'ONLINE',
      meetingLink: item.meeting_link || '',
      venue: item.venue || '',
      interviewerName: item.interviewer_name || 'Interviewer',
      interviewerRole: item.interviewerRole || 'Technical Expert',
      notes: item.notes || '',
      history: item.history || []
    };
  };

  const getNormalizedSortedList = () => {
    const normalized = interviews.map(normalizeInterview);
    
    // Sort by: interview_date ASC, interview_time ASC
    const sorted = normalized.sort((a, b) => {
      const dA = new Date(a.date).getTime() || 0;
      const dB = new Date(b.date).getTime() || 0;
      if (dA !== dB) return dA - dB;

      return parseTime(a.time) - parseTime(b.time);
    });

    console.log("FINAL MAPPED INTERVIEWS:", sorted);
    return sorted;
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
      const matchCompany = item.companyName.toLowerCase().includes(query);
      const matchRole = item.role.toLowerCase().includes(query);
      if (!matchCompany && !matchRole) return false;
    }

    // Filter by Stage
    if (stageFilter && item.stage !== stageFilter) return false;

    return true;
  });

  // Calculate active loop for stepper
  const activeLoop = sortedNormalizedInterviews.find(item => ['SCHEDULED', 'RESCHEDULED', 'ONGOING'].includes(item.status));

  return (
    <CandidateLayout>
      <PageContainer>
        <div className="space-y-8 pb-12 fade-up">
          
          {/* Stepper Pipeline for Active Interview Loop */}
          {activeLoop && !loading && !error && (
            <div className="card-soft p-6 md:p-8 rounded-3xl bg-gradient-to-r from-primary/5 via-white/50 to-accent/5 backdrop-blur-md border border-white/20 dark:border-neutral-800/40">
              <span className="eyebrow text-accent font-bold mb-2 block">Active Loop Progress</span>
              <h2 className="text-lg font-bold text-foreground/90 mb-4">
                {activeLoop.role} at {activeLoop.companyName}
              </h2>
              <InterviewStepper currentStage={activeLoop.stage} />
            </div>
          )}

          {/* Page Title & Filter Header */}
          <InterviewHeader
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            stageFilter={stageFilter}
            setStageFilter={setStageFilter}
            stages={STAGE_OPTIONS}
            isRecruiter={false}
          />

          {/* Error handling block */}
          {error && (
            <div className="card-soft p-6 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-rose-700 dark:text-rose-300">
                <AlertCircle className="shrink-0" />
                <div>
                  <h4 className="font-bold text-sm">Error Loading Timeline</h4>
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

          {/* Cards Grid / Skeletons */}
          {loading ? (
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
                  onView={handleViewDetails}
                  isRecruiter={false}
                />
              ))}
            </div>
          ) : (
            <InterviewEmptyState 
              message={interviews.length === 0 ? "No interviews scheduled yet." : `No ${activeTab} interviews match your query or filters.`} 
            />
          )}

          {/* Modal details */}
          <InterviewDetailsModal
            isOpen={isDetailsOpen}
            onClose={() => setIsDetailsOpen(false)}
            interview={selectedInterview}
          />
        </div>
      </PageContainer>
    </CandidateLayout>
  );
}
