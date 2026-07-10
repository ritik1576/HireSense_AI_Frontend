import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, Users, FileText, BrainCircuit, 
  Calendar, BarChart3, UserCircle, LogOut,
  Upload, Search, Plus, Sparkles, TrendingUp, Clock, Target, ArrowRight,
  CheckCircle2, AlertTriangle, FileCheck
} from 'lucide-react';
import { getProfile } from '../services/authService';
import logo from '../assets/logo_cropped.png';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await getProfile();
        setUser(response?.user || response?.data || response);
      } catch (err) {
        console.error("Failed to fetch user profile:", err);
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', active: true },
    { name: 'Candidates', icon: Users, path: '/candidates' },
    { name: 'Resume Screening', icon: FileText, path: '/resume-upload' },
    { name: 'AI Matching', icon: BrainCircuit, path: '#' },
    { name: 'Interviews', icon: Calendar, path: '#' },
    { name: 'Analytics', icon: BarChart3, path: '#' },
    { name: 'Profile', icon: UserCircle, path: '/profile' },
  ];

  const metrics = [
    { label: 'Total Candidates', value: '1,248', icon: Users, trend: '+12%' },
    { label: 'AI Screened', value: '1,120', icon: BrainCircuit, trend: '+40%' },
    { label: 'Shortlisted', value: '342', icon: Target, trend: '+5%' },
    { label: 'Avg AI Score', value: '88%', icon: Sparkles, trend: '+3%' },
    { label: 'Time Saved', value: '140 hrs', icon: Clock, trend: '+18%' },
  ];

  const pipeline = [
    { stage: 'Resume Uploaded', count: 1248 },
    { stage: 'AI Parsed', count: 1120 },
    { stage: 'AI Match Generated', count: 950 },
    { stage: 'Shortlisted', count: 342 },
    { stage: 'Interview', count: 42 },
    { stage: 'Offer', count: 15 },
    { stage: 'Hired', count: 12 },
  ];

  const recentCandidates = [
    { 
      name: 'Eleanor Pena', role: 'Senior Product Designer', exp: '8 years', 
      skillsMatch: '96%', aiScore: '98/100', resumeStatus: 'Parsed', biasRisk: 'Low' 
    },
    { 
      name: 'Guy Hawkins', role: 'Frontend Engineer', exp: '5 years', 
      skillsMatch: '92%', aiScore: '94/100', resumeStatus: 'Parsed', biasRisk: 'None' 
    },
    { 
      name: 'Floyd Miles', role: 'Marketing Director', exp: '10 years', 
      skillsMatch: '85%', aiScore: '89/100', resumeStatus: 'Reviewing', biasRisk: 'Flagged' 
    },
    { 
      name: 'Jerome Bell', role: 'Backend Engineer', exp: '4 years', 
      skillsMatch: '81%', aiScore: '85/100', resumeStatus: 'Parsed', biasRisk: 'None' 
    },
  ];

  const topMatches = [
    { 
      name: 'Eleanor Pena', match: '98%', 
      reason: 'Extensive experience in Figma design systems matching required role. Leadership background aligns perfectly.',
      skills: ['Figma', 'UI/UX', 'Design Systems', 'Leadership']
    },
    { 
      name: 'Leslie Alexander', match: '95%', 
      reason: 'Strong React architecture skills and previous SaaS experience makes this a high-confidence match.',
      skills: ['React', 'TypeScript', 'SaaS Architecture']
    }
  ];

  const upcomingInterviews = [
    { name: 'Guy Hawkins', role: 'Frontend Engineer', time: 'Today, 2:00 PM', type: 'Technical Round' },
    { name: 'Eleanor Pena', role: 'Sr. Product Designer', time: 'Tomorrow, 10:30 AM', type: 'Portfolio Review' }
  ];

  const getBiasBadge = (risk) => {
    switch (risk) {
      case 'None':
      case 'Low':
        return <span className="flex items-center gap-1 text-emerald-600 text-xs font-medium"><CheckCircle2 size={12}/> {risk}</span>;
      case 'Flagged':
        return <span className="flex items-center gap-1 text-destructive text-xs font-medium"><AlertTriangle size={12}/> {risk}</span>;
      default:
        return null;
    }
  };

  const getResumeBadge = (status) => {
    if(status === 'Parsed') {
      return <span className="flex items-center gap-1 text-primary text-xs font-medium bg-primary/10 px-2 py-0.5 rounded-md"><FileCheck size={12}/> {status}</span>;
    }
    return <span className="flex items-center gap-1 text-foreground/60 text-xs font-medium bg-foreground/5 px-2 py-0.5 rounded-md"><FileText size={12}/> {status}</span>;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 fade-up">
          <Sparkles className="text-primary animate-pulse" size={32} />
          <p className="text-foreground/70 font-medium tracking-wide">Loading workspace...</p>
        </div>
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

        <div className="p-8 space-y-10 max-w-[1600px] mx-auto pb-20">
          
          {/* Quick Actions & Metrics */}
          <section className="space-y-6 fade-up">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground/90">Overview</h2>
              <div className="flex items-center gap-3">
                <Link to="/resume-upload" className="btn-outline bg-surface-strong/30 py-2 px-4 rounded-xl text-sm border-border hover:border-primary">
                  <Upload size={16} className="mr-2" /> Upload Resume
                </Link>
                <Link to="/candidates" className="btn-primary py-2 px-4 rounded-xl text-sm">
                  <Search size={16} className="mr-2" /> Find Candidates
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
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
              
              {/* AI Matching Intelligence Card */}
              <section className="card-soft rounded-3xl p-6 bg-gradient-to-br from-surface to-background border border-primary/10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-accent/10 text-accent grid place-items-center">
                      <BrainCircuit size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-primary">AI Matching Intelligence</h3>
                      <p className="text-sm text-foreground/60">Top recommended candidates for open roles</p>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {topMatches.map((candidate, idx) => (
                    <div key={idx} className="bg-surface/50 rounded-2xl p-5 border border-border/50">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-semibold text-foreground">{candidate.name}</h4>
                        <div className="flex items-center gap-1 text-accent bg-accent/10 px-2 py-1 rounded-md text-xs font-bold">
                          <Sparkles size={12} /> {candidate.match} Match
                        </div>
                      </div>
                      <p className="text-sm text-foreground/70 mb-4 leading-relaxed line-clamp-2">
                        {candidate.reason}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {candidate.skills.map(skill => (
                          <span key={skill} className="px-2 py-1 bg-background text-foreground/60 text-xs font-medium rounded-md border border-border">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Recent Candidates Table */}
              <section className="card-soft rounded-3xl overflow-hidden bg-surface/40">
                <div className="px-6 py-5 border-b border-border/50 flex justify-between items-center bg-surface/80">
                  <h3 className="font-semibold text-lg text-primary">Recent Candidates</h3>
                  <Link to="/candidates" className="text-sm font-medium text-primary flex items-center gap-1 hover:gap-2 transition-all">
                    View all <ArrowRight size={16} />
                  </Link>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-surface-strong/30 text-foreground/60 text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4 font-medium">Candidate</th>
                        <th className="px-6 py-4 font-medium">Skills Match</th>
                        <th className="px-6 py-4 font-medium">AI Score</th>
                        <th className="px-6 py-4 font-medium">Resume</th>
                        <th className="px-6 py-4 font-medium">Bias Risk</th>
                        <th className="px-6 py-4 font-medium text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                      {recentCandidates.map((c, i) => (
                        <tr key={i} className="hover:bg-surface-strong/20 transition-colors">
                          <td className="px-6 py-4">
                            <p className="font-semibold text-foreground">{c.name}</p>
                            <p className="text-xs text-foreground/60 mt-0.5">{c.role} • {c.exp}</p>
                          </td>
                          <td className="px-6 py-4 text-foreground/80 font-medium">
                            {c.skillsMatch}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <Sparkles size={14} className="text-primary" />
                              <span className="font-semibold text-primary">{c.aiScore}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            {getResumeBadge(c.resumeStatus)}
                          </td>
                          <td className="px-6 py-4">
                            {getBiasBadge(c.biasRisk)}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button className="text-sm font-medium text-primary hover:bg-primary/10 px-3 py-1.5 rounded-lg transition-colors border border-primary/20">
                              Review
                            </button>
                          </td>
                        </tr>
                      ))}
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
                  <button className="h-8 w-8 rounded-full bg-background flex items-center justify-center hover:bg-surface-strong transition-colors border border-border/50">
                    <Plus size={16} className="text-foreground/70" />
                  </button>
                </div>
                
                <div className="space-y-4">
                  {pipeline.map((stage, i) => {
                    // Logarithmic scale for better visual progression despite huge drop-offs
                    const pct = Math.max(8, Math.log10(stage.count + 1) / Math.log10(1500) * 100);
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
                              i < 6 ? 'bg-accent/80' : 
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

              {/* Upcoming Interviews Widget */}
              <div className="card-soft rounded-3xl p-6 bg-background border border-border/50 shadow-lg">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2 text-primary">
                    <Calendar size={18} />
                    <h3 className="font-semibold text-foreground/90">Upcoming Interviews</h3>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {upcomingInterviews.map((interview, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-2xl bg-surface/40 hover:bg-surface-strong/30 transition-colors border border-transparent hover:border-border/50">
                      <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <UserCircle size={20} />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground text-sm">{interview.name}</p>
                        <p className="text-xs text-foreground/60">{interview.role}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-[10px] font-semibold tracking-wide uppercase bg-background px-2 py-1 rounded-md text-primary border border-border/50">
                            {interview.time}
                          </span>
                          <span className="text-[10px] text-foreground/50">{interview.type}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <button className="w-full py-3 mt-2 text-sm font-medium text-primary bg-primary/5 hover:bg-primary/10 rounded-xl transition-colors">
                    View Full Schedule
                  </button>
                </div>
              </div>
              
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
