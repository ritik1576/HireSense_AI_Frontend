import React, { useState } from 'react';
import RecruiterLayout from '../../components/layout/RecruiterLayout';
import { 
  Users, Search, Plus, Filter, Target, Calendar, CheckCircle2, 
  MoreVertical, FileText, ChevronLeft, ChevronRight, X, Sparkles, UserCircle
} from 'lucide-react';

export default function Candidates() {
  // Static state for UI demonstration (no backend logic)
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [expFilter, setExpFilter] = useState('');
  
  // Hardcoded UI data to show the design. Set to empty array to see empty state.
  const candidatesList = [
    { id: 1, name: 'Alice Johnson', role: 'Frontend Developer', exp: '3 Years', match: '95%', status: 'Shortlisted' },
    { id: 2, name: 'Michael Smith', role: 'Backend Engineer', exp: '5 Years', match: '88%', status: 'Interview' },
    { id: 3, name: 'Sarah Williams', role: 'UI/UX Designer', exp: '2 Years', match: '92%', status: 'Applied' },
    { id: 4, name: 'David Brown', role: 'Product Manager', exp: '7 Years', match: '85%', status: 'Hired' },
  ];

  const stats = [
    { label: 'Total Candidates', value: '1,248', icon: Users, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Shortlisted', value: '342', icon: Target, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Interview Scheduled', value: '89', icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-100' },
    { label: 'Hired', value: '24', icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-100' },
  ];

  const getStatusBadge = (status) => {
    switch(status.toLowerCase()) {
      case 'shortlisted': return 'bg-emerald-50 text-emerald-600 border-emerald-200';
      case 'interview': return 'bg-amber-50 text-amber-600 border-amber-200';
      case 'hired': return 'bg-blue-50 text-blue-600 border-blue-200';
      default: return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  return (
    <RecruiterLayout>
      <div className="p-4 md:p-8 space-y-8 max-w-[1600px] mx-auto pb-20 fade-up">
        
        {/* 1. Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl text-primary font-semibold">Candidates</h1>
            <p className="text-sm text-foreground/60 mt-1">Manage all applicants from one dashboard.</p>
          </div>
          <button className="btn-primary py-2.5 px-5 rounded-xl text-sm flex items-center gap-2 shadow-sm whitespace-nowrap w-fit">
            <Plus size={16} /> Add Candidate
          </button>
        </div>

        {/* 2. Statistics Cards */}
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

        {/* 3. Search & Filters */}
        <div className="card-soft rounded-2xl p-4 bg-surface/40 border border-border/50 flex flex-col lg:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, role, or email..." 
              className="w-full bg-surface-strong/30 border border-border/50 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <select 
              className="bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary appearance-none flex-1 lg:flex-none min-w-[140px]"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">Status (All)</option>
              <option value="applied">Applied</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="interview">Interview</option>
              <option value="hired">Hired</option>
            </select>

            <select 
              className="bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary appearance-none flex-1 lg:flex-none min-w-[140px]"
              value={expFilter}
              onChange={(e) => setExpFilter(e.target.value)}
            >
              <option value="">Experience (All)</option>
              <option value="entry">Entry Level (0-2y)</option>
              <option value="mid">Mid Level (3-5y)</option>
              <option value="senior">Senior (5y+)</option>
            </select>

            <select className="bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary appearance-none flex-1 lg:flex-none min-w-[140px]">
              <option value="">Match Score</option>
              <option value="high">High (&gt; 80%)</option>
              <option value="med">Medium (50-80%)</option>
              <option value="low">Low (&lt; 50%)</option>
            </select>

            <button className="p-2.5 text-foreground/50 hover:text-destructive hover:bg-destructive/10 rounded-xl transition-colors border border-transparent" title="Reset Filters">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* 4. Candidates Table */}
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
                {candidatesList.length > 0 ? (
                  candidatesList.map((candidate) => (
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
                         <button className="flex items-center gap-1.5 text-primary hover:text-primary/80 transition-colors">
                           <FileText size={16} /> <span className="font-medium underline-offset-2 hover:underline">View</span>
                         </button>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="text-foreground/60 hover:text-primary text-xs font-medium px-2 py-1 rounded bg-surface border border-border hover:border-primary/30 transition-colors">Edit</button>
                          <button className="text-foreground/60 hover:text-destructive text-xs font-medium px-2 py-1 rounded bg-surface border border-border hover:border-destructive/30 transition-colors">Delete</button>
                        </div>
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
                        <p className="text-sm text-foreground/50 max-w-sm">Adjust your filters or add a new candidate to see them listed here.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* 5. Pagination UI */}
          <div className="px-6 py-4 border-t border-border/50 flex items-center justify-between bg-surface-strong/10">
             <p className="text-sm text-foreground/50 hidden sm:block">Showing <span className="font-medium text-foreground/80">1</span> to <span className="font-medium text-foreground/80">4</span> of <span className="font-medium text-foreground/80">1,248</span> results</p>
             <div className="flex items-center gap-1">
                <button className="p-2 border border-border/50 rounded-lg hover:bg-surface-strong transition-colors text-foreground/60 disabled:opacity-50">
                  <ChevronLeft size={16} />
                </button>
                <button className="w-8 h-8 rounded-lg bg-primary text-primary-foreground font-medium text-sm flex items-center justify-center">1</button>
                <button className="w-8 h-8 rounded-lg hover:bg-surface-strong text-foreground/70 font-medium text-sm flex items-center justify-center transition-colors">2</button>
                <button className="w-8 h-8 rounded-lg hover:bg-surface-strong text-foreground/70 font-medium text-sm flex items-center justify-center transition-colors">3</button>
                <span className="text-foreground/50 px-1">...</span>
                <button className="p-2 border border-border/50 rounded-lg hover:bg-surface-strong transition-colors text-foreground/60">
                  <ChevronRight size={16} />
                </button>
             </div>
          </div>
        </div>

      </div>
    </RecruiterLayout>
  );
}
