import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, FileText, BrainCircuit, Calendar, 
  UserCircle, LogOut, Upload, Sparkles, Clock, Target, 
  Briefcase, TrendingUp, CheckCircle, AlertTriangle, ArrowRight, ShieldCheck,
  RefreshCw, AlertCircle, Inbox
} from 'lucide-react';
import { getProfile, logoutUser } from '../../services/authService';
import { getCandidateDashboard } from '../../services/dashboardService';
import logo from '../../assets/logo_cropped.png';

export default function CandidateDashboard() {
  const [user, setUser] = useState(null);
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError(null);
      const [userRes, dashData] = await Promise.all([
        getProfile(),
        getCandidateDashboard()
      ]);
      setUser(userRes?.user || userRes?.data || userRes);
      setDashboard(dashData);
    } catch (err) {
      if (err?.response?.status === 401) {
        navigate('/login');
        return;
      }
      setError(err.message || 'Failed to load dashboard.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleLogout = async () => {
    await logoutUser();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/candidate/dashboard', active: true },
    { name: 'My Applications', icon: Briefcase, path: '/candidate/applied-jobs' },
    { name: 'Recommended Jobs', icon: Sparkles, path: '/candidate/saved-jobs' },
    { name: 'Profile', icon: UserCircle, path: '/candidate/profile' },
    { name: 'Resume', icon: FileText, path: '/candidate/resume' },
    { name: 'Jobs', icon: Briefcase, path: '/candidate/jobs' },
  ];

  // Extract data from dashboard response
  const candidate = dashboard?.candidate || {};
  const resume = dashboard?.resume || {};
  const stats = dashboard?.stats || {};
  const recommendedJobs = dashboard?.recommendedJobs || [];
  const upcomingInterviews = dashboard?.upcomingInterviews || [];
  const recentActivities = dashboard?.recentActivities || [];

  const profileCompletion = candidate.profileCompletion ?? 0;
  const resumeScore = resume.resumeScore ?? 0;
  const resumeUploaded = resume.uploaded ?? false;
  const resumeStatus = resume.status || 'NOT_UPLOADED';

  const appStats = [
    { label: 'Applied Jobs', value: stats.applied ?? 0, icon: Briefcase, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Shortlisted', value: stats.shortlisted ?? 0, icon: Target, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Interviews', value: stats.interviews ?? 0, icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-100' },
    { label: 'Offers', value: stats.offers ?? 0, icon: CheckCircle, color: 'text-blue-600', bg: 'bg-blue-100' },
  ];

  // ── Loading Skeleton ─────────────────────────────────
  if (loading) {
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
        </aside>

        <main className="flex-1 md:ml-64 relative overflow-x-hidden">
          <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border/60 px-8 py-4 flex items-center justify-between">
            <div>
              <div className="h-7 w-52 bg-surface-strong/40 rounded-lg animate-pulse"></div>
              <div className="h-4 w-72 bg-surface-strong/30 rounded-lg animate-pulse mt-2"></div>
            </div>
          </header>
          <div className="p-4 md:p-8 space-y-6 max-w-[1600px] mx-auto pb-20">
            <div className="grid lg:grid-cols-[1fr_400px] gap-6">
              <div className="space-y-6">
                {/* Welcome skeleton */}
                <div className="card-soft rounded-3xl p-6 md:p-8 min-h-[180px] animate-pulse bg-surface/40 border border-border/50">
                  <div className="h-8 w-64 bg-surface-strong/40 rounded-lg mb-3"></div>
                  <div className="h-4 w-80 bg-surface-strong/30 rounded-lg"></div>
                  <div className="mt-6 h-2 w-48 bg-surface-strong/30 rounded-full"></div>
                </div>
                {/* Resume & AI match skeleton */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="card-soft rounded-3xl p-6 min-h-[220px] animate-pulse bg-surface/40 border border-border/50">
                    <div className="h-5 w-32 bg-surface-strong/40 rounded-lg mb-4"></div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="h-14 w-14 rounded-full bg-surface-strong/40"></div>
                      <div className="space-y-2">
                        <div className="h-3 w-24 bg-surface-strong/30 rounded-lg"></div>
                        <div className="h-4 w-32 bg-surface-strong/40 rounded-lg"></div>
                      </div>
                    </div>
                  </div>
                  <div className="card-soft rounded-3xl p-6 min-h-[220px] animate-pulse bg-surface/40 border border-border/50">
                    <div className="h-5 w-36 bg-surface-strong/40 rounded-lg mb-4"></div>
                    <div className="space-y-3">
                      <div className="h-4 w-full bg-surface-strong/30 rounded-lg"></div>
                      <div className="h-4 w-3/4 bg-surface-strong/30 rounded-lg"></div>
                      <div className="h-4 w-2/3 bg-surface-strong/30 rounded-lg"></div>
                    </div>
                  </div>
                </div>
                {/* Stats skeleton */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="bg-surface/30 p-4 rounded-2xl border border-border/50 animate-pulse">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-surface-strong/40"></div>
                        <div className="space-y-1">
                          <div className="h-3 w-16 bg-surface-strong/30 rounded-lg"></div>
                          <div className="h-6 w-8 bg-surface-strong/40 rounded-lg"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Right sidebar skeleton */}
              <div className="space-y-6">
                <div className="card-soft rounded-3xl p-6 bg-surface/40 border border-border/50 animate-pulse space-y-3">
                  <div className="h-5 w-24 bg-surface-strong/40 rounded-lg mb-4"></div>
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-10 w-full bg-surface-strong/30 rounded-xl"></div>
                  ))}
                </div>
                <div className="card-soft rounded-3xl p-6 bg-surface/40 border border-border/50 animate-pulse">
                  <div className="h-5 w-40 bg-surface-strong/40 rounded-lg mb-4"></div>
                  <div className="space-y-4">
                    <div className="h-20 bg-surface-strong/30 rounded-2xl"></div>
                    <div className="h-20 bg-surface-strong/30 rounded-2xl"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ── Error State ─────────────────────────────────────
  if (error) {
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

        <main className="flex-1 md:ml-64 relative overflow-x-hidden">
          <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border/60 px-8 py-4">
            <h1 className="font-display text-2xl text-primary font-semibold">Candidate Workspace</h1>
            <p className="text-sm text-foreground/60 mt-0.5">Track your profile strength and application matches.</p>
          </header>
          <div className="p-4 md:p-8 flex items-center justify-center min-h-[60vh]">
            <div className="card-soft rounded-3xl p-12 md:p-16 bg-surface/40 border border-destructive/20 flex flex-col items-center justify-center text-center fade-up max-w-lg">
              <div className="h-16 w-16 bg-destructive/10 rounded-full flex items-center justify-center mb-5 text-destructive border border-destructive/20">
                <AlertCircle size={28} />
              </div>
              <h3 className="text-lg font-semibold text-foreground/90 mb-2">Failed to load dashboard</h3>
              <p className="text-sm text-foreground/60 max-w-sm mb-6 leading-relaxed">{error}</p>
              <button
                onClick={fetchDashboard}
                className="btn-primary py-2.5 px-5 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
              >
                <RefreshCw size={16} />
                Try Again
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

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
              Candidate Workspace
            </h1>
            <p className="text-sm text-foreground/60 mt-0.5">
              Track your profile strength and application matches.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-foreground">{candidate.email || user?.email || 'Candidate'}</p>
              <p className="text-xs text-foreground/50 uppercase tracking-widest">{user?.role || 'Candidate'}</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-accent/10 text-accent flex items-center justify-center border border-accent/20">
              <UserCircle size={24} />
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 space-y-6 max-w-[1600px] mx-auto pb-20 fade-up">
          
          <div className="grid lg:grid-cols-[1fr_400px] gap-6">
            
            {/* Left Content Area */}
            <div className="space-y-6">
              
              {/* 1. Welcome Card */}
              <section className="card-soft rounded-3xl p-6 md:p-8 bg-gradient-to-br from-surface to-background border border-primary/10 relative overflow-hidden flex flex-col justify-between min-h-[180px]">
                <div className="absolute top-0 right-0 h-40 w-40 bg-primary/5 blur-3xl rounded-full"></div>
                <div>
                  <h2 className="font-display text-2xl md:text-3xl text-foreground font-bold mb-2">
                    Welcome back, {candidate.fullName || user?.fullName || 'Candidate'}!
                  </h2>
                  <p className="text-sm text-foreground/60 max-w-md">
                    {profileCompletion > 0
                      ? `Your profile is ${profileCompletion}% complete. Keep going!`
                      : 'Complete your profile to get better job recommendations.'}
                  </p>
                </div>
                
                <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1 max-w-xs">
                     <div className="flex justify-between text-xs font-semibold mb-1 text-foreground/75">
                        <span>Profile Completion</span>
                        <span>{profileCompletion}%</span>
                     </div>
                     <div className="h-2 w-full bg-background rounded-full overflow-hidden border border-border/30">
                        <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${profileCompletion}%` }}></div>
                     </div>
                  </div>
                  {profileCompletion === 0 ? (
                    <Link to="/candidate/profile" className="btn-primary py-2 px-4 rounded-xl text-xs flex items-center gap-2 w-fit">
                       Complete Profile <ArrowRight size={14} />
                    </Link>
                  ) : (
                    <Link to="/candidate/profile" className="btn-primary py-2 px-4 rounded-xl text-xs flex items-center gap-2 w-fit">
                       {profileCompletion < 100 ? 'Complete Profile' : 'View Profile'} <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </section>

              {/* 2. Resume Status & 3. AI Match Summary */}
              <div className="grid sm:grid-cols-2 gap-6">
                
                {/* Resume Status */}
                <div className="card-soft rounded-3xl p-6 bg-surface/40 border border-border/50 flex flex-col justify-between min-h-[220px]">
                  <div>
                    <h3 className="font-semibold text-foreground/90 flex items-center gap-2 mb-4">
                      <FileText size={18} className="text-primary" /> Resume Health
                    </h3>
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`h-14 w-14 rounded-full flex items-center justify-center font-bold text-lg border ${
                        resumeScore > 0
                          ? 'bg-emerald-100 text-emerald-600 border-emerald-200'
                          : 'bg-surface-strong/30 text-foreground/40 border-border/40'
                      }`}>
                        {resumeScore > 0 ? resumeScore : '—'}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-foreground/50">HireSense Score</p>
                        {resumeScore > 0 ? (
                          <p className="text-sm font-semibold text-foreground">Resume Evaluated</p>
                        ) : resumeUploaded ? (
                          <p className="text-sm font-semibold text-foreground">AI Resume Score Coming Soon</p>
                        ) : (
                          <p className="text-sm font-semibold text-foreground/60">No resume uploaded</p>
                        )}
                        <p className="text-xs text-foreground/50 mt-0.5">
                          Status: {resumeStatus.replace(/_/g, ' ')}
                        </p>
                      </div>
                    </div>
                  </div>
                  <Link to="/candidate/resume" className="w-full btn-outline py-2 px-4 rounded-xl text-xs flex items-center justify-center gap-2 bg-surface-strong/30 hover:border-primary transition-colors">
                    <Upload size={14} /> {resumeUploaded ? 'Update Resume' : 'Upload Resume'}
                  </Link>
                </div>

                {/* AI Match Summary */}
                <div className="card-soft rounded-3xl p-6 bg-surface/40 border border-border/50 flex flex-col justify-between min-h-[220px]">
                  <div>
                    <h3 className="font-semibold text-foreground/90 flex items-center gap-2 mb-4">
                      <BrainCircuit size={18} className="text-primary" /> AI Match Strength
                    </h3>
                    <div className="space-y-3">
                       <div className="flex justify-between items-center text-sm">
                          <span className="text-foreground/60">Applications Submitted:</span>
                          <span className="font-bold text-primary">{stats.applied ?? 0}</span>
                       </div>
                       <div className="flex justify-between items-center text-sm">
                          <span className="text-foreground/60">Shortlisted:</span>
                          <span className="font-semibold text-emerald-600">{stats.shortlisted ?? 0}</span>
                       </div>
                       <div className="flex justify-between items-center text-sm">
                          <span className="text-foreground/60">Rejected:</span>
                          <span className="font-semibold text-amber-500">{stats.rejected ?? 0}</span>
                       </div>
                    </div>
                  </div>
                  <Link to="/candidate/applied-jobs" className="w-full btn-outline py-2 px-4 rounded-xl text-xs flex items-center justify-center gap-2 bg-primary/5 border-primary/25 hover:border-primary/50 text-primary transition-colors">
                     <Sparkles size={14} /> View All Applications
                  </Link>
                </div>

              </div>

              {/* 4. Applications Overview */}
              <section className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground/90">Application Funnel</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {appStats.map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                      <div key={idx} className="bg-surface/30 p-4 rounded-2xl border border-border/50 flex items-center gap-3">
                        <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                          <Icon size={18} />
                        </div>
                        <div>
                          <p className="text-xs text-foreground/50 font-medium">{stat.label}</p>
                          <p className="text-xl font-bold text-foreground mt-0.5">{stat.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 7. Recommended Jobs */}
              <section className="card-soft rounded-3xl overflow-hidden bg-surface/30 border border-border/50">
                 <div className="px-6 py-5 border-b border-border/50 flex justify-between items-center bg-surface/60">
                   <h3 className="font-semibold text-lg text-foreground">AI Recommended Jobs</h3>
                 </div>
                 {recommendedJobs.length > 0 ? (
                   <div className="divide-y divide-border/40">
                     {recommendedJobs.map((job, idx) => {
                       const jobId = job.id ?? job.job_id;
                       return (
                         <div key={idx} className="p-6 flex items-center justify-between hover:bg-surface-strong/20 transition-colors">
                            <div>
                               <p className="font-semibold text-foreground text-sm">{job.title}</p>
                               <p className="text-xs text-foreground/50 mt-1">
                                 {job.company_name || job.company || 'Company'} • {job.location || 'Remote'}
                               </p>
                            </div>
                            <div className="flex items-center gap-3">
                               {job.match && (
                                 <span className="text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-1 rounded">
                                    {job.match} Match
                                 </span>
                               )}
                               {jobId ? (
                                 <Link to={`/candidate/jobs/${jobId}`} className="text-primary hover:text-primary/80 transition-colors text-xs font-semibold">
                                   View
                                 </Link>
                               ) : (
                                 <span className="text-foreground/30 text-xs font-semibold cursor-not-allowed">View</span>
                               )}
                            </div>
                         </div>
                       );
                     })}
                   </div>
                 ) : (
                   <div className="p-10 flex flex-col items-center justify-center text-center">
                     <div className="h-12 w-12 bg-primary/5 rounded-full flex items-center justify-center mb-3 border border-primary/10">
                       <Sparkles size={22} className="text-primary/40" />
                     </div>
                     <p className="text-sm font-semibold text-foreground/70 mb-1">No recommendations yet</p>
                     <p className="text-xs text-foreground/40 max-w-xs">Complete your profile and upload a resume to receive AI-powered job recommendations.</p>
                   </div>
                 )}
              </section>

            </div>

            {/* Right Content Area (Sidebar) */}
            <div className="space-y-6">
              
              {/* 8. Quick Actions */}
              <section className="card-soft rounded-3xl p-6 bg-surface/40 border border-border/50 space-y-3">
                 <h3 className="font-semibold text-foreground/90 mb-4">Quick Links</h3>
                 <Link to="/candidate/resume" className="w-full btn-primary py-2.5 rounded-xl text-xs flex items-center justify-center gap-2">
                    <Upload size={14} /> Upload New Resume
                 </Link>
                 <Link to="/candidate/applied-jobs" className="w-full btn-outline py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 bg-surface hover:border-primary transition-colors">
                    <BrainCircuit size={14} /> View AI Match Report
                 </Link>
                 <Link to="/candidate/applied-jobs" className="w-full btn-outline py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 bg-surface hover:border-primary transition-colors">
                    <Briefcase size={14} /> My Applications
                 </Link>
                 <Link to="/candidate/profile" className="w-full btn-outline py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 bg-surface hover:border-primary transition-colors">
                    <UserCircle size={14} /> Edit Profile
                 </Link>
              </section>

              {/* 6. Upcoming Interviews */}
              <section className="card-soft rounded-3xl p-6 bg-surface/40 border border-border/50">
                 <h3 className="font-semibold text-foreground/90 mb-4 flex items-center gap-2">
                   <Calendar size={18} className="text-primary" /> Upcoming Interviews
                 </h3>
                 {upcomingInterviews.length > 0 ? (
                   <div className="space-y-4">
                      {upcomingInterviews.map((int, idx) => (
                         <div key={idx} className="bg-background/40 p-4 rounded-2xl border border-border/40 relative">
                            <div className="flex justify-between items-start">
                               <div>
                                  <p className="text-xs font-bold text-primary">{int.company || int.company_name}</p>
                                  <p className="text-sm font-semibold text-foreground mt-0.5">{int.role || int.title}</p>
                               </div>
                               <span className="text-[10px] font-bold text-accent bg-accent/10 px-2 py-0.5 rounded">Join</span>
                            </div>
                            <div className="mt-3 flex items-center justify-between text-xs text-foreground/50 font-medium">
                               <span>{int.date || (int.scheduled_at && new Date(int.scheduled_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }))}</span>
                               <span>{int.time || (int.scheduled_at && new Date(int.scheduled_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }))}</span>
                            </div>
                         </div>
                      ))}
                   </div>
                 ) : (
                   <div className="py-6 flex flex-col items-center text-center">
                     <div className="h-10 w-10 bg-surface-strong/30 rounded-full flex items-center justify-center mb-2 border border-border/30">
                       <Calendar size={18} className="text-foreground/30" />
                     </div>
                     <p className="text-xs font-semibold text-foreground/50">No upcoming interviews</p>
                   </div>
                 )}
              </section>

              {/* 5. Recent Activity Timeline */}
              <section className="card-soft rounded-3xl p-6 bg-surface/40 border border-border/50">
                <h3 className="font-semibold text-foreground/90 mb-6 flex items-center gap-2">
                  <Clock size={18} className="text-primary"/> Activity Log
                </h3>
                {recentActivities.length > 0 ? (
                  <div className="relative pl-3 space-y-5">
                    <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-border/60"></div>
                    
                    {recentActivities.map((act, i) => (
                      <div key={i} className="relative flex gap-4 items-start">
                        <div className="h-4 w-4 rounded-full mt-0.5 relative z-10 flex items-center justify-center bg-primary border-2 border-primary">
                          <div className="h-1.5 w-1.5 bg-white rounded-full"></div>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-foreground">
                            {act.desc || act.description || act.message}
                          </p>
                          <p className="text-[10px] text-foreground/50 mt-0.5">
                            {act.time || (act.created_at && new Date(act.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }))}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-6 flex flex-col items-center text-center">
                    <div className="h-10 w-10 bg-surface-strong/30 rounded-full flex items-center justify-center mb-2 border border-border/30">
                      <Clock size={18} className="text-foreground/30" />
                    </div>
                    <p className="text-xs font-semibold text-foreground/50">No recent activities</p>
                  </div>
                )}
              </section>

            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
