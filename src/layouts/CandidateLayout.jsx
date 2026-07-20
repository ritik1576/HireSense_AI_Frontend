import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, FileText, BrainCircuit, Calendar, 
  UserCircle, LogOut, Upload, Sparkles, Briefcase, Bell, Settings
} from 'lucide-react';
import { getProfile, logoutUser } from '../services/authService';
import logo from '../assets/logo_cropped.png';

export default function CandidateLayout({ children }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let isMounted = true;
    const fetchUser = async () => {
      try {
        const userRes = await getProfile();
        if (isMounted) setUser(userRes?.user || userRes?.data || userRes);
      } catch (err) {
        if (err?.response?.status === 401) {
          navigate('/login');
        }
      }
    };
    fetchUser();
    return () => { isMounted = false; };
  }, [navigate]);

  const handleLogout = async () => {
    await logoutUser();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/candidate/dashboard' },
    { name: 'Profile', icon: UserCircle, path: '/candidate/profile' },
    { name: 'Resume', icon: FileText, path: '/candidate/resume' },
    { name: 'Jobs', icon: Briefcase, path: '/candidate/jobs' },
    { name: 'Resume Analysis', icon: FileText, path: '/candidate/resume-analysis' },
    { name: 'Applied Jobs', icon: Briefcase, path: '/candidate/applied-jobs' },
    { name: 'Saved Jobs', icon: Sparkles, path: '/candidate/saved-jobs' },
    { name: 'Interview Schedule', icon: Calendar, path: '/candidate/interview-schedule' },
    { name: 'Notifications', icon: Bell, path: '/candidate/notifications' },
    { name: 'Settings', icon: Settings, path: '/candidate/settings' },
  ];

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
            const isActive = location.pathname === item.path || (item.path !== '/candidate/dashboard' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-primary text-primary-foreground shadow-md' 
                    : 'text-foreground/70 hover:bg-surface-strong hover:text-foreground'
                }`}
              >
                <Icon size={20} className={isActive ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'} />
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
          <div className="flex-1" id="header-left">
            <h1 className="font-display text-2xl text-accent font-semibold">
              Candidate Space
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-foreground">{user?.email || 'Candidate'}</p>
              <p className="text-xs text-foreground/50 uppercase tracking-widest">{user?.role || user?.roleName || 'Candidate'}</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-accent/10 text-accent flex items-center justify-center border border-accent/20">
              <UserCircle size={24} />
            </div>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}
