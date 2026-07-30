import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import RecruiterLayout from '../../layouts/RecruiterLayout';
import { 
  Users, Search, Plus, Filter, Target, Calendar, CheckCircle2, 
  FileText, ChevronLeft, ChevronRight, X, Sparkles, UserCircle, AlertTriangle, RefreshCw
} from 'lucide-react';
import { getDashboardStats } from '../../services/dashboardService';
import { getMyJobs } from '../../services/jobService';
import { getJobApplications } from '../../services/applicationService';

export default function Candidates() {
  const [candidatesList, setCandidatesList] = useState([]);
  const [filteredCandidates, setFilteredCandidates] = useState([]);
  const [statsData, setStatsData] = useState({
    totalCandidates: 0,
    shortlisted: 0,
    interviews: 0,
    hired: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryTrigger, setRetryTrigger] = useState(0);

  // Filters & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [expFilter, setExpFilter] = useState('');
  const [scoreFilter, setScoreFilter] = useState('');
  
  // Pagination
  const [page, setPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    let isMounted = true;

    const loadAllCandidates = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch stats first
        const statsRes = await getDashboardStats();
        const parsedStats = statsRes?.data || statsRes || {};

        if (isMounted) {
          setStatsData({
            totalCandidates: parsedStats.totalCandidates || 0,
            shortlisted: parsedStats.shortlistedCandidates || 0,
            interviews: parsedStats.totalInterviews || 0,
            hired: parsedStats.totalHired || 0
          });
        }

        // Fetch recruiter jobs
        const jobsRes = await getMyJobs({ limit: 100 });
        const jobs = jobsRes?.jobs || [];

        // Fetch applications for all recruiter jobs in parallel
        const appPromises = jobs.map(async (job) => {
          try {
            const appRes = await getJobApplications(job.id, { limit: 100 });
            return appRes?.applications || [];
          } catch (e) {
            console.error(`Error loading applications for job ${job.id}:`, e);
            return [];
          }
        });

        const allApplicationsLists = await Promise.all(appPromises);
        const aggregatedCandidates = allApplicationsLists.flat().map((app) => ({
          id: app.id,
          name: app.candidate?.fullName || `${app.candidate?.first_name || ''} ${app.candidate?.last_name || ''}`.trim() || 'Candidate',
          role: app.job?.title || 'Unknown Position',
          exp: app.candidate?.experienceYears ? `${app.candidate.experienceYears} Years` : '-',
          expValue: app.candidate?.experienceYears || 0,
          match: app.aiAnalysis?.overallScore ? `${app.aiAnalysis.overallScore}%` : '-',
          matchValue: app.aiAnalysis?.overallScore || 0,
          status: app.status || 'Applied',
          resumeUrl: app.resume?.resumeUrl
        }));

        if (isMounted) {
          setCandidatesList(aggregatedCandidates);
          setFilteredCandidates(aggregatedCandidates);
        }
      } catch (err) {
        console.error('Error fetching candidates:', err);
        if (isMounted) {
          setError(err.message || 'Failed to load candidates data.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadAllCandidates();
    return () => { isMounted = false; };
  }, [retryTrigger]);

  // Apply filtering and search local logic
  useEffect(() => {
    let result = [...candidatesList];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c => 
        c.name.toLowerCase().includes(q) || 
        c.role.toLowerCase().includes(q)
      );
    }

    if (statusFilter) {
      result = result.filter(c => c.status.toUpperCase() === statusFilter.toUpperCase());
    }

    if (expFilter) {
      if (expFilter === 'entry') {
        result = result.filter(c => c.expValue <= 2);
      } else if (expFilter === 'mid') {
        result = result.filter(c => c.expValue > 2 && c.expValue <= 5);
      } else if (expFilter === 'senior') {
        result = result.filter(c => c.expValue > 5);
      }
    }

    if (scoreFilter) {
      if (scoreFilter === 'high') {
        result = result.filter(c => c.matchValue >= 80);
      } else if (scoreFilter === 'med') {
        result = result.filter(c => c.matchValue >= 50 && c.matchValue < 80);
      } else if (scoreFilter === 'low') {
        result = result.filter(c => c.matchValue < 50);
      }
    }

    setFilteredCandidates(result);
    setPage(1);
  }, [searchQuery, statusFilter, expFilter, scoreFilter, candidatesList]);

  const handleRetry = () => {
    setRetryTrigger(prev => prev + 1);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('');
    setExpFilter('');
    setScoreFilter('');
  };

  // Pagination bounds
  const totalPages = Math.max(1, Math.ceil(filteredCandidates.length / limit));
  const paginatedCandidates = filteredCandidates.slice((page - 1) * limit, page * limit);

  const getStatusBadge = (status) => {
    if (!status) return 'bg-primary/10 text-primary border-primary/20';
    switch(status.toLowerCase()) {
      case 'shortlisted': return 'bg-emerald-50 text-emerald-600 border-emerald-200';
      case 'interview': return 'bg-amber-50 text-amber-600 border-amber-200';
      case 'hired': return 'bg-blue-50 text-blue-600 border-blue-200';
      case 'rejected': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  const stats = [
    { label: 'Total Candidates', value: statsData.totalCandidates, icon: Users, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Shortlisted', value: statsData.shortlisted, icon: Target, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Interview Scheduled', value: statsData.interviews, icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-100' },
    { label: 'Hired', value: statsData.hired, icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-100' },
  ];

  return (
    <RecruiterLayout>
      <div className="p-4 md:p-8 space-y-8 max-w-[1600px] mx-auto pb-20 fade-up">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl text-primary font-semibold">Candidates</h1>
            <p className="text-sm text-foreground/60 mt-1">Manage all applicant profiles and evaluation matches.</p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="card-soft p-5 rounded-2xl bg-surface/50 border border-border/50 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground/60">{stat.label}</p>
                    <p className="text-2xl font-bold text-foreground mt-0.5">{stat.value}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Search & Filters */}
        <div className="card-soft rounded-2xl p-4 bg-surface/40 border border-border/50 flex flex-col lg:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or role..." 
              className="w-full bg-surface-strong/30 border border-border/50 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors text-foreground"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <select 
              className="bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary appearance-none flex-1 lg:flex-none min-w-[140px] text-foreground"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">Status (All)</option>
              <option value="applied">Applied</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="interview">Interview</option>
              <option value="hired">Hired</option>
              <option value="rejected">Rejected</option>
            </select>

            <select 
              className="bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary appearance-none flex-1 lg:flex-none min-w-[140px] text-foreground"
              value={expFilter}
              onChange={(e) => setExpFilter(e.target.value)}
            >
              <option value="">Experience (All)</option>
              <option value="entry">Entry Level (0-2y)</option>
              <option value="mid">Mid Level (3-5y)</option>
              <option value="senior">Senior (5y+)</option>
            </select>

            <select 
              className="bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary appearance-none flex-1 lg:flex-none min-w-[140px] text-foreground"
              value={scoreFilter}
              onChange={(e) => setScoreFilter(e.target.value)}
            >
              <option value="">Match Score</option>
              <option value="high">High (&gt; 80%)</option>
              <option value="med">Medium (50-80%)</option>
              <option value="low">Low (&lt; 50%)</option>
            </select>

            <button 
              onClick={handleResetFilters}
              className="p-2.5 text-foreground/50 hover:text-destructive hover:bg-destructive/10 rounded-xl transition-colors border border-transparent" 
              title="Reset Filters"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="space-y-4 animate-pulse">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-surface/50 rounded-2xl border border-border/40"></div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center p-12 bg-surface/50 rounded-3xl border border-destructive/20 text-center">
            <AlertTriangle className="text-destructive mb-4" size={48} />
            <h3 className="font-semibold text-lg text-foreground mb-1">Failed to Load Candidates</h3>
            <p className="text-sm text-foreground/60 max-w-sm mb-4">{error}</p>
            <button onClick={handleRetry} className="flex items-center gap-2 btn-primary py-2 px-6 rounded-xl text-sm font-semibold">
              <RefreshCw size={16} /> Retry
            </button>
          </div>
        ) : (
          <div className="card-soft rounded-3xl overflow-hidden bg-surface/30 border border-border/50">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-surface-strong/40 text-foreground/60 text-xs uppercase tracking-wider border-b border-border/50">
                  <tr>
                    <th className="px-6 py-4 font-medium">Profile</th>
                    <th className="px-6 py-4 font-medium">Candidate Name</th>
                    <th className="px-6 py-4 font-medium">Job Role</th>
                    <th className="px-6 py-4 font-medium">Experience</th>
                    <th className="px-6 py-4 font-medium">Match Score</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Resume</th>
                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {paginatedCandidates.length > 0 ? (
                    paginatedCandidates.map((candidate) => (
                      <tr key={candidate.id} className="hover:bg-surface-strong/20 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
                            <UserCircle size={20} />
                          </div>
                        </td>
                        <td className="px-6 py-4 font-semibold text-foreground">
                          {candidate.name}
                        </td>
                        <td className="px-6 py-4 text-foreground/80">
                          {candidate.role}
                        </td>
                        <td className="px-6 py-4 text-foreground/70 font-medium">
                          {candidate.exp}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5 bg-primary/5 w-fit px-2.5 py-1 rounded-lg border border-primary/10">
                            <Sparkles size={14} className="text-primary" />
                            <span className="font-bold text-primary">{candidate.match}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 text-xs font-semibold rounded-md border ${getStatusBadge(candidate.status)}`}>
                            {candidate.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {candidate.resumeUrl ? (
                            <a 
                              href={candidate.resumeUrl} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="flex items-center gap-1.5 text-primary hover:text-primary/80 transition-colors"
                            >
                              <FileText size={16} /> <span className="font-medium underline-offset-2 hover:underline">View</span>
                            </a>
                          ) : (
                            <span className="text-foreground/40 text-xs">No File</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Link 
                            to={`/recruiter/applications/${candidate.id}`}
                            className="inline-block text-primary hover:text-primary/80 font-medium text-sm transition-colors border border-primary/20 bg-primary/5 px-3 py-1 rounded-lg hover:bg-primary/10"
                          >
                            Evaluate
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="px-6 py-16 text-center">
                        <div className="flex flex-col items-center justify-center">
                          <div className="h-16 w-16 bg-surface-strong rounded-full flex items-center justify-center mb-4 text-foreground/40">
                            <Users size={28} />
                          </div>
                          <h4 className="text-lg font-medium text-foreground/80 mb-1">No candidates found</h4>
                          <p className="text-sm text-foreground/50 max-w-sm">No applications have been made matching your selected filters.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            
            {/* Pagination UI */}
            <div className="px-6 py-4 border-t border-border/50 flex items-center justify-between bg-surface-strong/10">
               <p className="text-sm text-foreground/50 hidden sm:block">
                 Showing <span className="font-medium text-foreground/80">{(page - 1) * limit + 1}</span> to{' '}
                 <span className="font-medium text-foreground/80">
                   {Math.min(page * limit, filteredCandidates.length)}
                 </span>{' '}
                 of <span className="font-medium text-foreground/80">{filteredCandidates.length}</span> results
               </p>
               <div className="flex items-center gap-1">
                  <button 
                    disabled={page === 1}
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    className="p-2 border border-border/50 rounded-lg hover:bg-surface-strong transition-colors text-foreground/60 disabled:opacity-50"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setPage(idx + 1)}
                      className={`w-8 h-8 rounded-lg font-medium text-sm flex items-center justify-center transition-colors ${
                        page === idx + 1 
                          ? 'bg-primary text-primary-foreground shadow-sm' 
                          : 'hover:bg-surface-strong text-foreground/70'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                  <button 
                    disabled={page === totalPages}
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    className="p-2 border border-border/50 rounded-lg hover:bg-surface-strong transition-colors text-foreground/60 disabled:opacity-50"
                  >
                    <ChevronRight size={16} />
                  </button>
               </div>
            </div>
          </div>
        )}

      </div>
    </RecruiterLayout>
  );
}
