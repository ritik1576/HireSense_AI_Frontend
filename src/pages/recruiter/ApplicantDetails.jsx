import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import RecruiterLayout from '../../layouts/RecruiterLayout';
import PageContainer from '../../components/common/PageContainer';
import { 
  ChevronLeft, UserCircle, Mail, Phone, MapPin, Briefcase, Calendar, 
  Award, Sparkles, BrainCircuit, AlertTriangle, RefreshCw, Download, 
  CheckCircle2, XCircle, Clock, Check, FileText
} from 'lucide-react';
import { getApplicationDetails, updateApplicationStatus } from '../../services/applicationService';

export default function ApplicantDetails() {
  const { applicationId } = useParams();
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [retryTrigger, setRetryTrigger] = useState(0);

  useEffect(() => {
    let isMounted = true;
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getApplicationDetails(applicationId);
        if (isMounted) {
          setApp(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load applicant details.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchDetails();
    return () => { isMounted = false; };
  }, [applicationId, retryTrigger]);

  const handleStatusChange = async (newStatus) => {
    try {
      setUpdating(true);
      setSuccessMsg('');
      await updateApplicationStatus(applicationId, newStatus);
      setSuccessMsg(`Status successfully updated to ${newStatus}`);
      
      // Refresh details
      const refreshed = await getApplicationDetails(applicationId);
      setApp(refreshed);
      
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setUpdating(false);
    }
  };

  const handleRetry = () => {
    setRetryTrigger(prev => prev + 1);
  };

  const getStatusStyle = (status) => {
    switch(status?.toUpperCase()) {
      case 'SHORTLISTED': return 'bg-emerald-50 text-emerald-600 border-emerald-200';
      case 'INTERVIEW': return 'bg-amber-50 text-amber-600 border-amber-200';
      case 'HIRED': return 'bg-blue-50 text-blue-600 border-blue-200';
      case 'REJECTED': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  return (
    <RecruiterLayout>
      <PageContainer>
        {/* Back Link */}
        <div className="mb-6">
          <Link 
            to={app?.job ? `/recruiter/jobs/${app.job.id}/applications` : "/recruiter/jobs"} 
            className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-primary transition-colors font-medium"
          >
            <ChevronLeft size={16} /> Back to Applicants
          </Link>
        </div>

        {loading ? (
          <div className="space-y-6 animate-pulse">
            <div className="h-32 bg-surface/50 rounded-3xl"></div>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-96 bg-surface/50 rounded-3xl"></div>
                <div className="h-64 bg-surface/50 rounded-3xl"></div>
              </div>
              <div className="h-96 bg-surface/50 rounded-3xl"></div>
            </div>
          </div>
        ) : error && !app ? (
          <div className="flex flex-col items-center justify-center p-12 bg-surface/50 rounded-3xl border border-destructive/20 text-center">
            <AlertTriangle className="text-destructive mb-4" size={48} />
            <h3 className="font-semibold text-lg text-foreground mb-1">Failed to Load Details</h3>
            <p className="text-sm text-foreground/60 max-w-sm mb-4">{error}</p>
            <button onClick={handleRetry} className="flex items-center gap-2 btn-primary py-2 px-6 rounded-xl text-sm font-semibold">
              <RefreshCw size={16} /> Retry
            </button>
          </div>
        ) : !app ? (
          <div className="flex flex-col items-center justify-center p-12 bg-surface/30 rounded-3xl border border-border/50 text-center">
            <UserCircle className="text-primary/45 mb-4" size={48} />
            <h3 className="font-semibold text-lg text-foreground">Applicant Details Not Found</h3>
          </div>
        ) : (
          <div className="space-y-8 fade-up">
            {successMsg && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-sm font-semibold rounded-2xl flex items-center gap-2">
                <CheckCircle2 size={16} /> {successMsg}
              </div>
            )}

            {/* Header info card */}
            <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/50 border border-border/50 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="h-20 w-20 rounded-full bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0 overflow-hidden">
                  <UserCircle size={40} className="text-primary" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h1 className="font-display text-2xl text-foreground font-bold">{app.candidate?.fullName || 'Candidate'}</h1>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-md border ${getStatusStyle(app.status)}`}>
                      {app.status}
                    </span>
                    {app.aiAnalysis?.overallScore && (
                      <div className="flex items-center gap-1.5 bg-primary/10 px-3 py-1 rounded-md border border-primary/20">
                        <Sparkles size={14} className="text-primary animate-pulse" />
                        <span className="font-bold text-primary text-sm">{app.aiAnalysis.overallScore}% Match</span>
                      </div>
                    )}
                  </div>
                  <p className="text-md text-foreground/75 font-semibold">{app.job?.title || 'Applied Position'}</p>
                </div>
              </div>

              {/* Status Update Actions */}
              <div className="flex flex-wrap gap-2 items-center w-full md:w-auto">
                <span className="text-xs font-semibold text-foreground/50 mr-1">Update Status:</span>
                <select
                  disabled={updating}
                  value={app.status === 'INTERVIEW' ? 'UNDER_REVIEW' : app.status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className="bg-surface border border-border/50 rounded-xl px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary disabled:opacity-50"
                >
                  <option value="APPLIED">Applied</option>
                  <option value="SHORTLISTED">Shortlist</option>
                  <option value="UNDER_REVIEW">Interview Round</option>
                  <option value="HIRED">Hire</option>
                  <option value="REJECTED">Reject</option>
                </select>
              </div>
            </div>

            {/* Layout Grid */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left & Middle Column */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Profile Information */}
                <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/50 border border-border/50 space-y-6">
                  <h3 className="text-lg font-semibold text-primary border-b border-border/40 pb-3">Candidate Profile</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="flex items-center gap-3">
                      <Mail size={16} className="text-foreground/40" />
                      <div>
                        <p className="text-xs text-foreground/50 font-bold">Email Address</p>
                        <p className="text-sm font-medium text-foreground">{app.candidate?.email || 'N/A'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone size={16} className="text-foreground/40" />
                      <div>
                        <p className="text-xs text-foreground/50 font-bold">Phone Number</p>
                        <p className="text-sm font-medium text-foreground">{app.candidate?.phone || 'N/A'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Briefcase size={16} className="text-foreground/40" />
                      <div>
                        <p className="text-xs text-foreground/50 font-bold">Experience</p>
                        <p className="text-sm font-medium text-foreground">{app.candidate?.experienceYears ? `${app.candidate.experienceYears} Years` : 'N/A'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin size={16} className="text-foreground/40" />
                      <div>
                        <p className="text-xs text-foreground/50 font-bold">Location</p>
                        <p className="text-sm font-medium text-foreground">{app.candidate?.currentLocation || 'N/A'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-border/35">
                    <h4 className="text-xs font-bold text-foreground/50 uppercase tracking-wider">Candidate Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {app.candidate?.skills && app.candidate.skills.length > 0 ? (
                        app.candidate.skills.map((skill, idx) => (
                          <span key={idx} className="px-2.5 py-1 bg-surface-strong/30 rounded-lg text-xs font-semibold text-foreground/80 border border-border/50">
                            {skill}
                          </span>
                        ))
                      ) : (
                        <p className="text-sm text-foreground/40">No skills listed.</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* AI Analysis Card */}
                <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/50 border border-border/50 space-y-6">
                  <h3 className="text-lg font-semibold text-primary border-b border-border/40 pb-3 flex items-center gap-2">
                    <BrainCircuit size={20} className="text-primary animate-pulse" /> AI Evaluation Analysis
                  </h3>
                  
                  {app.aiAnalysis ? (
                    <div className="space-y-6 text-sm">
                      <div>
                        <p className="text-xs text-foreground/50 font-bold uppercase tracking-wider mb-2">Recommendation</p>
                        <p className="text-md font-semibold text-primary bg-primary/5 border border-primary/10 rounded-xl p-3.5">
                          {app.aiAnalysis.summary || 'Highly recommended for interview evaluation.'}
                        </p>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Key Strengths */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-1.5">
                            <CheckCircle2 size={16} /> Key Strengths
                          </h4>
                          <ul className="space-y-2">
                            {app.aiAnalysis.keyStrengths && app.aiAnalysis.keyStrengths.length > 0 ? (
                              app.aiAnalysis.keyStrengths.map((str, idx) => (
                                <li key={idx} className="flex gap-2 text-foreground/80 leading-relaxed">
                                  <span className="text-emerald-500 font-bold">•</span>
                                  {str}
                                </li>
                              ))
                            ) : (
                              <li className="text-foreground/40 text-xs">No specific strengths highlighted.</li>
                            )}
                          </ul>
                        </div>

                        {/* Missing Skills / Weaknesses */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-amber-600 uppercase tracking-wider flex items-center gap-1.5">
                            <AlertTriangle size={16} /> Gaps & Missing Skills
                          </h4>
                          <ul className="space-y-2">
                            {app.aiAnalysis.missingSkills && app.aiAnalysis.missingSkills.length > 0 ? (
                              app.aiAnalysis.missingSkills.map((gap, idx) => (
                                <li key={idx} className="flex gap-2 text-foreground/80 leading-relaxed">
                                  <span className="text-amber-500 font-bold">•</span>
                                  {gap}
                                </li>
                              ))
                            ) : (
                              <li className="text-foreground/40 text-xs">No major skill gaps identified.</li>
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-foreground/40 py-4">AI Analysis details are currently not available for this resume format.</p>
                  )}
                </div>

                {/* Additional sections: Projects, Certifications, Languages */}
                <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/50 border border-border/50 space-y-6">
                  <h3 className="text-lg font-semibold text-primary border-b border-border/40 pb-3">Additional Details</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="text-xs font-bold text-foreground/50 uppercase tracking-wider mb-2">Projects</h4>
                      {app.candidate?.projects && app.candidate.projects.length > 0 ? (
                        <ul className="list-disc pl-4 text-sm text-foreground/80 space-y-1">
                          {app.candidate.projects.map((p, idx) => <li key={idx}>{p}</li>)}
                        </ul>
                      ) : (
                        <p className="text-sm text-foreground/75 italic">Refer to attached resume</p>
                      )}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-foreground/50 uppercase tracking-wider mb-2">Certifications</h4>
                      {app.candidate?.certifications && app.candidate.certifications.length > 0 ? (
                        <ul className="list-disc pl-4 text-sm text-foreground/80 space-y-1">
                          {app.candidate.certifications.map((c, idx) => <li key={idx}>{c}</li>)}
                        </ul>
                      ) : (
                        <p className="text-sm text-foreground/75 italic">Refer to attached resume</p>
                      )}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-foreground/50 uppercase tracking-wider mb-2">Languages</h4>
                      {app.candidate?.languages && app.candidate.languages.length > 0 ? (
                        <p className="text-sm text-foreground/80">{app.candidate.languages.join(', ')}</p>
                      ) : (
                        <p className="text-sm text-foreground/75 italic">Refer to attached resume</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Interview History Card */}
                <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/50 border border-border/50 space-y-6">
                  <h3 className="text-lg font-semibold text-primary border-b border-border/40 pb-3 flex items-center gap-2">
                    <Calendar size={20} className="text-primary" /> Interview History & Rounds
                  </h3>
                  {app.stages && app.stages.length > 0 ? (
                    <div className="space-y-4">
                      {app.stages.map((stage, idx) => (
                        <div key={stage.id || idx} className="p-4 bg-surface-strong/30 rounded-2xl border border-border/40 hover:border-primary/20 transition-all flex flex-col md:flex-row justify-between gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-foreground">{stage.stage}</span>
                              <span className="text-xs font-semibold text-foreground/60">({stage.title || 'No Title'})</span>
                              <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-md ${
                                stage.status === 'COMPLETED' ? 'bg-emerald-500/15 text-emerald-500' :
                                stage.status === 'SCHEDULED' ? 'bg-blue-500/15 text-blue-500' :
                                'bg-amber-500/15 text-amber-500'
                              }`}>
                                {stage.status}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-foreground/75">
                              <div><span className="font-semibold text-foreground/50">Interviewer:</span> {stage.interviewer_name || 'N/A'}</div>
                              <div><span className="font-semibold text-foreground/50">Mode:</span> {stage.interview_mode || 'N/A'}</div>
                              {stage.interview_date && (
                                <div><span className="font-semibold text-foreground/50">Schedule:</span> {stage.interview_date} {stage.interview_time}</div>
                              )}
                              {stage.duration_minutes && (
                                <div><span className="font-semibold text-foreground/50">Duration:</span> {stage.duration_minutes} Mins</div>
                              )}
                            </div>
                            {stage.feedback && (
                              <p className="text-xs text-foreground/80 mt-2 bg-surface p-2.5 rounded-xl border border-border/40 italic">
                                "{stage.feedback}"
                              </p>
                            )}
                          </div>
                          {stage.meeting_link && (
                            <div className="shrink-0 flex items-center">
                              <a 
                                href={stage.meeting_link} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="w-full md:w-auto btn-primary py-2 px-4 rounded-xl text-xs font-semibold text-center"
                              >
                                Join Interview Meeting
                              </a>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-foreground/40 py-4">No scheduled or completed interview rounds for this applicant yet.</p>
                  )}
                </div>

              </div>

              {/* Right Column: Timelines & Attachments */}
              <div className="space-y-6">
                
                {/* Resume Score & Attachment */}
                <div className="card-soft rounded-3xl p-6 bg-surface/50 border border-border/50 space-y-4">
                  <h3 className="text-md font-semibold text-primary border-b border-border/40 pb-3">Resume Attachment</h3>
                  
                  {app.resume ? (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center bg-surface-strong/30 border border-border/40 rounded-2xl p-4">
                        <div className="flex items-center gap-3">
                          <FileText className="text-primary" size={24} />
                          <div>
                            <p className="text-sm font-semibold text-foreground truncate max-w-[130px]">Resume File</p>
                            <p className="text-xs text-foreground/50">Score: {app.resume.resumeScore || 'N/A'}</p>
                          </div>
                        </div>
                        {app.resume.resumeUrl && (
                          <a 
                            href={app.resume.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="h-9 w-9 bg-primary/10 text-primary border border-primary/20 rounded-xl flex items-center justify-center hover:bg-primary/20 transition-all"
                            title="Download Resume"
                          >
                            <Download size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-foreground/40">No resume file attached.</p>
                  )}
                </div>

                {/* Application Timeline */}
                <div className="card-soft rounded-3xl p-6 bg-surface/50 border border-border/50 space-y-6">
                  <h3 className="text-md font-semibold text-primary border-b border-border/40 pb-3">Application History</h3>
                  
                  <div className="space-y-6">
                    {app.timeline && app.timeline.length > 0 ? (
                      app.timeline.map((item, idx) => (
                        <div key={idx} className="flex gap-4 items-start relative group">
                          {idx !== app.timeline.length - 1 && (
                            <span className="absolute left-[9px] top-6 w-[2px] h-full bg-border/40" />
                          )}
                          <div className="h-[20px] w-[20px] bg-primary/25 text-primary border border-primary/45 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                            <span className="h-2 w-2 bg-primary rounded-full" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">{item.event}</p>
                            <p className="text-xs text-foreground/50 mt-1">
                              {new Date(item.date).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-foreground/40">No history events found.</p>
                    )}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}
      </PageContainer>
    </RecruiterLayout>
  );
}
