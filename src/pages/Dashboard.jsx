import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, Users, FileText, BrainCircuit, 
  Calendar, BarChart3, UserCircle, LogOut,
  Upload, Search, Plus, Sparkles, TrendingUp, Clock, Target, ArrowRight,
  CheckCircle2, AlertTriangle, FileCheck, Activity, Briefcase, Building2, Settings, Bell, RefreshCw
} from 'lucide-react';
import { logoutUser } from '../services/authService';
import { 
  getDashboardStats, 
  getDashboardPipeline, 
  getRecentCandidates, 
  getDashboardPerformance,
  getDashboardInterviews
} from '../services/dashboardService';
import logo from '../assets/logo_cropped.png';
import { useRecruiter } from '../contexts/RecruiterContext';

export default function Dashboard() {
  const { user, fetchProfileData } = useRecruiter();
  
  // Dashboard states EXACTLY as requested
  const [statsData, setStatsData] = useState({});
  const [pipelineData, setPipelineData] = useState({});
  const [candidateData, setCandidateData] = useState([]);
  const [performanceData, setPerformanceData] = useState({});
  const [interviewsData, setInterviewsData] = useState({ today: [], upcoming: [], completed: [], pendingCount: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryTrigger, setRetryTrigger] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);
        // Fetch user profile from context first
        await fetchProfileData();

        // Call all four APIs using Promise.all
        const [statsRes, pipelineRes, candidatesRes, performanceRes, interviewsRes] = await Promise.all([
          getDashboardStats(),
          getDashboardPipeline(),
          getRecentCandidates(),
          getDashboardPerformance(),
          getDashboardInterviews()
        ]);

        if (isMounted) {
          // Store responses separately
          const parsedStats = statsRes?.data || statsRes || {};
          const parsedPipeline = pipelineRes?.data || pipelineRes || {};
          const parsedCandidates = candidatesRes?.data || candidatesRes || [];
          const parsedPerformance = performanceRes?.data || performanceRes || {};
          const parsedInterviews = interviewsRes?.data || interviewsRes || { today: [], upcoming: [], completed: [], pendingCount: 0 };

          setStatsData(parsedStats);
          setPipelineData(parsedPipeline);
          setCandidateData(parsedCandidates);
          setPerformanceData(parsedPerformance);
          setInterviewsData(parsedInterviews);
        }
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
        if (isMounted) {
          setError(err.message || "Failed to load dashboard data. Please try again.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadDashboardData();
    return () => { isMounted = false; };
  }, [navigate, retryTrigger, fetchProfileData]);

  const handleLogout = async () => {
    await logoutUser();
    navigate('/login');
  };

  const handleRetry = () => {
    setRetryTrigger(prev => prev + 1);
  };

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', active: true },
    { name: 'Candidates', icon: Users, path: '/recruiter/candidates' },
    { name: 'Resume Screening', icon: FileText, path: '/recruiter/resume-screening' },
    { name: 'AI Matching', icon: BrainCircuit, path: '/recruiter/ai-matching' },
    { name: 'Jobs', icon: Briefcase, path: '/recruiter/jobs' },
    { name: 'Interviews', icon: Calendar, path: '/recruiter/interviews' },
    { name: 'Analytics', icon: BarChart3, path: '/recruiter/analytics' },
    { name: 'Notifications', icon: Bell, path: '/recruiter/notifications' },
    { name: 'Company Profile', icon: Building2, path: '/recruiter/company-profile' },
    { name: 'Settings', icon: Settings, path: '/recruiter/settings' },
  ];

  // Stats cards bind
  const metrics = [
    { label: 'Total Candidates', value: statsData.totalCandidates || '0', icon: Users, trend: '+0%' },
    { label: 'Shortlisted', value: statsData.shortlistedCandidates || '0', icon: Target, trend: '+0%' },
    { label: 'AI Accuracy', value: statsData.aiMatchAccuracy || '0%', icon: Sparkles, trend: '+0%' },
    { label: 'Time Saved', value: statsData.timeSaved || '0 Hours', icon: Clock, trend: '+0%' },
    { label: 'Total Interviews', value: statsData.totalInterviews || '0', icon: Calendar, trend: '+0%' },
    { label: 'Total Hired', value: statsData.totalHired || '0', icon: CheckCircle2, trend: '+0%' },
  ];

  // Pipeline section bind
  const pipelineStages = [
    { stage: 'Applied', count: pipelineData.Applied || pipelineData.applied || 0 },
    { stage: 'Screening', count: pipelineData.Screening || pipelineData.screening || 0 },
    { stage: 'Shortlisted', count: pipelineData.Shortlisted || pipelineData.shortlisted || 0 },
    { stage: 'Interview', count: pipelineData.Interview || pipelineData.interview || 0 },
    { stage: 'Hired', count: pipelineData.Hired || pipelineData.hired || 0 },
  ];

  const getStatusBadge = (status) => {
    if(!status) return null;
    const lower = status.toLowerCase();
    if(lower === 'shortlisted' || lower === 'hired') {
      return <span className="flex w-fit items-center gap-1 text-emerald-600 text-xs font-medium bg-emerald-50 px-2 py-0.5 rounded-md"><CheckCircle2 size={12}/> {status}</span>;
    }
    if(lower === 'rejected') {
      return <span className="flex w-fit items-center gap-1 text-destructive text-xs font-medium bg-destructive/10 px-2 py-0.5 rounded-md"><AlertTriangle size={12}/> {status}</span>;
    }
    return <span className="flex w-fit items-center gap-1 text-primary text-xs font-medium bg-primary/10 px-2 py-0.5 rounded-md"><Activity size={12}/> {status}</span>;
  };

  return (
    <div className="min-h-screen bg-background flex text-foreground">
      {/* Sidebar */}
      <aside className="w-64 bg-surface border-r border-border/60 fixed h-full flex flex-col hidden md:flex z-10">
        <div className="p-6">
          <img src={logo} alt="HireSense AI" className="h-10 w-auto object-contain" />
        </div>
        <div className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                  item.active 
                    ? 'bg-primary text-primary-foreground shadow-md' 
                    : 'text-foreground/70 hover:bg-surface-strong hover:text-foreground'
                }`}
              >
                <Icon size={20} className={item.active ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'} />
                <span className="font-medium text-sm">{item.name}</span>
              </Link>
            );
          })}
        </div>
        <div className="p-4 border-t border-border/60">
          <button 
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-3 py-2.5 rounded-xl text-foreground/70 hover:bg-destructive/10 hover:text-destructive transition-all group"
          >
            <LogOut size={20} className="opacity-70 group-hover:opacity-100" />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 relative overflow-x-hidden">
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border/60 px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl text-primary font-semibold">
              Welcome back to HireSense AI
            </h1>
            <p className="text-sm text-foreground/60 mt-0.5">
              Here is what's happening with your hiring pipeline today.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-foreground">{user?.email || 'Recruiter'}</p>
              <p className="text-xs text-foreground/50 uppercase tracking-widest">{user?.role || user?.roleName || 'Recruiter'}</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
              <UserCircle size={24} />
            </div>
          </div>
        </header>

        {loading ? (
          <div className="p-8 space-y-10 max-w-[1600px] mx-auto pb-20">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card-soft p-5 rounded-2xl bg-surface/50 animate-pulse h-28 flex flex-col justify-between">
                  <div className="h-8 w-8 bg-foreground/10 rounded-full"></div>
                  <div className="h-6 w-3/4 bg-foreground/10 rounded"></div>
                </div>
              ))}
            </div>
            <div className="grid xl:grid-cols-[1fr_380px] gap-8">
              <div className="space-y-8 animate-pulse">
                <div className="h-48 bg-surface/50 rounded-3xl"></div>
                <div className="h-96 bg-surface/50 rounded-3xl"></div>
              </div>
              <div className="space-y-8 animate-pulse">
                <div className="h-96 bg-surface/50 rounded-3xl"></div>
              </div>
            </div>
          </div>
        ) : error ? (
          <div className="min-h-[70vh] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4 text-center max-w-md p-6 bg-surface rounded-2xl border border-destructive/20 shadow-lg">
              <div className="h-14 w-14 rounded-full bg-destructive/10 text-destructive flex items-center justify-center">
                <AlertTriangle size={32} />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Error Loading Dashboard</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">{error}</p>
              <button 
                onClick={handleRetry} 
                className="mt-2 flex items-center gap-2 btn-primary px-6 py-2.5 rounded-xl shadow-md font-semibold text-sm"
              >
                <RefreshCw size={16} /> Retry
              </button>
            </div>
          </div>
        ) : (
          <div className="p-8 space-y-10 max-w-[1600px] mx-auto pb-20">
            
            {/* Quick Actions & Metrics */}
            <section className="space-y-6 fade-up">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground/90">Overview</h2>
                <div className="flex items-center gap-3">
                  <Link to="/recruiter/resume-screening" className="btn-outline bg-surface-strong/30 py-2 px-4 rounded-xl text-sm border-border hover:border-primary">
                    <Upload size={16} className="mr-2" /> Upload Resume
                  </Link>
                  <Link to="/recruiter/candidates" className="btn-primary py-2 px-4 rounded-xl text-sm">
                    <Search size={16} className="mr-2" /> Find Candidates
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
                {metrics.map((m, i) => {
                  const Icon = m.icon;
                  return (
                    <div key={i} className="card-soft p-5 rounded-2xl bg-surface/50 hover:shadow-lg transition-shadow duration-300">
                      <div className="flex items-center justify-between mb-4">
                        <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                          <Icon size={18} />
                        </div>
                        <span className="text-xs font-semibold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <TrendingUp size={12} /> {m.trend}
                        </span>
                      </div>
                      <div>
                        <p className="text-3xl font-display text-primary leading-none">{m.value}</p>
                        <p className="text-sm text-foreground/60 mt-1.5 font-medium">{m.label}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="grid xl:grid-cols-[1fr_380px] gap-8">
              <div className="space-y-8 fade-up" style={{ animationDelay: '100ms' }}>
                
                {/* Performance Section */}
                <section className="card-soft rounded-3xl p-6 bg-gradient-to-br from-surface to-background border border-primary/10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-accent/10 text-accent grid place-items-center">
                        <Activity size={20} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-primary">System Performance</h3>
                        <p className="text-sm text-foreground/60">Key metrics from the hiring process</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-surface/50 rounded-2xl p-5 border border-border/50">
                      <p className="text-sm text-foreground/70 mb-1 font-medium">Avg Screening Time</p>
                      <p className="text-2xl font-bold text-foreground">{performanceData.screeningTime || '0'}</p>
                    </div>
                    <div className="bg-surface/50 rounded-2xl p-5 border border-border/50">
                      <p className="text-sm text-foreground/70 mb-1 font-medium">Pass-Through Rate</p>
                      <p className="text-2xl font-bold text-foreground">{performanceData.passThroughRate || '0'}</p>
                    </div>
                    <div className="bg-surface/50 rounded-2xl p-5 border border-border/50">
                      <p className="text-sm text-foreground/70 mb-1 font-medium">Bias Flags Detected</p>
                      <p className="text-2xl font-bold text-destructive">{performanceData.biasFlagsDetected || '0'}</p>
                    </div>
                  </div>
                </section>

                {/* Recent Candidates Table */}
                <section className="card-soft rounded-3xl overflow-hidden bg-surface/40">
                  <div className="px-6 py-5 border-b border-border/50 flex justify-between items-center bg-surface/80">
                    <h3 className="font-semibold text-lg text-primary">Recent Candidates</h3>
                    <Link to="/recruiter/candidates" className="text-sm font-medium text-primary flex items-center gap-1 hover:gap-2 transition-all">
                      View all <ArrowRight size={16} />
                    </Link>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                      <thead className="bg-surface-strong/30 text-foreground/60 text-xs uppercase tracking-wider">
                        <tr>
                          <th className="px-6 py-4 font-medium">Candidate Name</th>
                          <th className="px-6 py-4 font-medium">Role</th>
                          <th className="px-6 py-4 font-medium">Experience</th>
                          <th className="px-6 py-4 font-medium">Match Score</th>
                          <th className="px-6 py-4 font-medium">Status</th>
                          <th className="px-6 py-4 font-medium text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/40">
                        {candidateData && candidateData.length > 0 ? (
                          candidateData.map((candidate) => (
                            <tr key={candidate.candidateId || candidate.id || Math.random()} className="hover:bg-surface-strong/20 transition-colors">
                              <td className="px-6 py-4 font-semibold text-foreground">
                                {candidate.candidateName}
                              </td>
                              <td className="px-6 py-4 text-foreground/80">
                                {candidate.jobRole}
                              </td>
                              <td className="px-6 py-4 text-foreground/80 font-medium">
                                {candidate.experience || '-'}
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                  <Sparkles size={14} className="text-primary" />
                                  <span className="font-semibold text-primary">{candidate.matchScore || '-'}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4">
                                {getStatusBadge(candidate.status)}
                              </td>
                              <td className="px-6 py-4 text-right">
                                <Link 
                                  to={`/recruiter/candidates/${candidate.candidateId}`}
                                  className="inline-block text-primary hover:text-primary/80 font-medium text-sm transition-colors border border-primary/20 bg-primary/5 px-3 py-1.5 rounded-lg hover:bg-primary/10"
                                >
                                  View
                                </Link>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="6" className="px-6 py-8 text-center text-foreground/50">
                              No recent candidates found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>

              </div>

              {/* Right Column: Pipeline & Interviews */}
              <div className="space-y-6 fade-up" style={{ animationDelay: '200ms' }}>
                
                {/* Pipeline */}
                <div className="card-soft rounded-3xl p-6 bg-surface/50 border border-border/50">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-semibold text-foreground/90">Candidate Pipeline</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {pipelineStages.map((stage, i) => {
                      const maxCount = Math.max(...pipelineStages.map(s => s.count), 1);
                      const pct = Math.max(5, (stage.count / maxCount) * 100);
                      return (
                        <div key={i} className="space-y-2 group cursor-default">
                          <div className="flex justify-between text-sm items-center">
                            <span className="font-medium text-foreground/80 group-hover:text-primary transition-colors flex items-center gap-2">
                              {i === 1 && <BrainCircuit size={12} className="text-primary/70" />}
                              {i === 2 && <Sparkles size={12} className="text-accent/70" />}
                              {stage.stage}
                            </span>
                            <span className="font-semibold text-primary">{stage.count}</span>
                          </div>
                          <div className="h-2 w-full bg-background rounded-full overflow-hidden border border-border/30">
                            <div 
                              className={`h-full rounded-full transition-all duration-1000 ${
                                i < 2 ? 'bg-foreground/20' : 
                                i < 4 ? 'bg-primary/40' : 
                                i < 5 ? 'bg-primary/70' : 
                                'bg-primary'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Upcoming Interviews Section */}
                <div className="card-soft rounded-3xl p-6 bg-surface/50 border border-border/50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-foreground/90">Upcoming Interviews</h3>
                    <Link to="/recruiter/interviews" className="text-xs text-primary hover:underline flex items-center gap-1">
                      Manage <ArrowRight size={12} />
                    </Link>
                  </div>
                  
                  <div className="space-y-4">
                    {interviewsData.upcoming && interviewsData.upcoming.length > 0 ? (
                      interviewsData.upcoming.slice(0, 3).map((interview) => (
                        <div key={interview.id} className="p-3.5 bg-surface-strong/30 rounded-2xl border border-border/40 hover:border-primary/20 transition-all">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-sm font-semibold text-foreground">{interview.candidateName}</p>
                              <p className="text-xs text-foreground/60 mt-0.5">{interview.jobTitle}</p>
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary px-2 py-0.5 rounded-md">
                              {interview.stage}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 mt-3 text-xs text-foreground/60">
                            <span className="flex items-center gap-1">
                              <Calendar size={12} className="text-primary/70" />
                              {interview.date || 'N/A'}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock size={12} className="text-primary/70" />
                              {interview.time || 'N/A'}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-sm text-foreground/50 py-4">No upcoming interviews found.</p>
                    )}
                  </div>
                </div>
                
              </div>

            </div>
          </div>
        )}
      </main>
    </div>
  );
}
