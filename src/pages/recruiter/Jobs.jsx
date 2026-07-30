import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import RecruiterLayout from '../../layouts/RecruiterLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import ActionButton from '../../components/common/ActionButton';
import StatusBadge from '../../components/common/StatusBadge';
import { Plus, Search, Filter, ChevronLeft, ChevronRight, AlertTriangle, RefreshCw, Briefcase, Calendar, MapPin, DollarSign, Users } from 'lucide-react';
import { getMyJobs } from '../../services/jobService';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters & Search State
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [location, setLocation] = useState('');
  const [employmentType, setEmploymentType] = useState('');
  const [page, setPage] = useState(1);
  const [retryTrigger, setRetryTrigger] = useState(0);

  useEffect(() => {
    let isMounted = true;
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const params = {
          page,
          limit: 10,
          search: search.trim() || undefined,
          status: status || undefined,
          location: location.trim() || undefined,
          employment_type: employmentType || undefined
        };

        const response = await getMyJobs(params);
        console.log("API Response:", response);

        if (isMounted && response) {
          const jobs = response?.data?.data?.jobs ?? [];
          const pagination = response?.data?.data?.pagination ?? { page: 1, limit: 10, total: 0, totalPages: 1 };
          console.log("Mapped Jobs:", jobs);
          
          setJobs(jobs);
          setPagination(pagination);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to fetch job postings.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchJobs();
    return () => { isMounted = false; };
  }, [page, search, status, location, employmentType, retryTrigger]);

  const handleRetry = () => {
    setRetryTrigger(prev => prev + 1);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPage(newPage);
    }
  };

  return (
    <RecruiterLayout>
      <PageContainer>
        <PageHeader 
          title="Job Postings" 
          subtitle="Manage your active job opportunities and monitor applications." 
          action={
            <ActionButton variant="primary" icon={Plus}>
              Create Job
            </ActionButton>
          }
        />
        
        {/* Search & Filter Bar */}
        <div className="card-soft rounded-2xl p-4 bg-surface/40 border border-border/50 flex flex-col gap-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/45" size={18} />
              <input
                type="text"
                placeholder="Search by job title..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full bg-surface-strong/30 border border-border/50 rounded-xl pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            {/* Location Input */}
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/45" size={18} />
              <input
                type="text"
                placeholder="Location..."
                value={location}
                onChange={(e) => { setLocation(e.target.value); setPage(1); }}
                className="w-full bg-surface-strong/30 border border-border/50 rounded-xl pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            {/* Status Dropdown */}
            <select
              value={status}
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
              className="bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-primary appearance-none w-full"
            >
              <option value="">Status (All)</option>
              <option value="OPEN">Open</option>
              <option value="CLOSED">Closed</option>
              <option value="DRAFT">Draft</option>
            </select>

            {/* Employment Type Dropdown */}
            <select
              value={employmentType}
              onChange={(e) => { setEmploymentType(e.target.value); setPage(1); }}
              className="bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-primary appearance-none w-full"
            >
              <option value="">Employment Type (All)</option>
              <option value="FULL_TIME">Full Time</option>
              <option value="PART_TIME">Part Time</option>
              <option value="CONTRACT">Contract</option>
              <option value="INTERNSHIP">Internship</option>
            </select>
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
            <h3 className="font-semibold text-lg text-foreground mb-1">Failed to Load Jobs</h3>
            <p className="text-sm text-foreground/60 max-w-sm mb-4">{error}</p>
            <button onClick={handleRetry} className="flex items-center gap-2 btn-primary py-2 px-6 rounded-xl text-sm font-semibold">
              <RefreshCw size={16} /> Retry
            </button>
          </div>
        ) : jobs.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-16 bg-surface/30 rounded-3xl border border-border/50 text-center">
            <Briefcase className="text-primary/45 mb-4" size={56} />
            <h3 className="font-semibold text-lg text-foreground mb-1">No Jobs Found</h3>
            <p className="text-sm text-foreground/60 max-w-sm">Try adjusting your filters or search terms.</p>
          </div>
        ) : (
          <div className="card-soft rounded-3xl overflow-hidden bg-surface/30 border border-border/50">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-surface-strong/40 text-foreground/60 text-xs uppercase tracking-wider border-b border-border/50">
                  <tr>
                    <th className="px-6 py-4 font-medium">Job Title</th>
                    <th className="px-6 py-4 font-medium">Company</th>
                    <th className="px-6 py-4 font-medium">Location</th>
                    <th className="px-6 py-4 font-medium">Salary</th>
                    <th className="px-6 py-4 font-medium text-center">Vacancies</th>
                    <th className="px-6 py-4 font-medium text-center">Applications</th>
                    <th className="px-6 py-4 font-medium">Created Date</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {jobs.map((job) => (
                    <tr key={job.id} className="hover:bg-surface-strong/20 transition-colors group">
                      <td className="px-6 py-4 text-foreground font-semibold">
                        <Link to={`/recruiter/jobs/${job.id}`} className="hover:text-primary transition-colors">
                          {job.title}
                        </Link>
                        <div className="text-[10px] text-foreground/50 font-medium mt-0.5 uppercase tracking-wider">
                          {job.employment_type || job.employmentType || 'Not Available'}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-foreground/80 font-medium">
                        <div className="flex items-center gap-2">
                          {(job.company?.logo_url || job.Company?.logo_url) ? (
                            <img 
                              src={job.company?.logo_url || job.Company?.logo_url} 
                              alt="Logo" 
                              className="h-6 w-6 rounded bg-surface object-contain border border-border/30 p-0.5" 
                            />
                          ) : (
                            <div className="h-6 w-6 rounded bg-primary/10 text-primary flex items-center justify-center border border-primary/20 text-[10px]">
                              CP
                            </div>
                          )}
                          <span>{job.company?.company_name || job.Company?.company_name || 'Not Available'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-foreground/70 font-medium">
                        <div className="flex flex-col">
                          <span className="flex items-center gap-1.5">
                            <MapPin size={14} className="text-foreground/40" />
                            {job.location || 'Not Available'}
                          </span>
                          <span className="text-[10px] text-foreground/50 ml-5 mt-0.5">
                            {job.work_mode || job.workMode || 'Not Available'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-foreground/70 font-medium">
                        <span className="flex items-center gap-1">
                          <DollarSign size={14} className="text-foreground/40" />
                          {job.salary_max ? `${job.salary_min} - ${job.salary_max}` : `${job.salary_min}`}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center text-foreground/70 font-semibold">
                        {job.vacancies !== undefined && job.vacancies !== null ? job.vacancies : 'Not Available'}
                      </td>
                      <td className="px-6 py-4 text-center text-primary font-semibold">
                        <span className="flex items-center justify-center gap-1">
                          <Users size={14} className="opacity-70" />
                          {job.applicationsCount !== undefined && job.applicationsCount !== null ? job.applicationsCount : 0}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-foreground/60 text-xs font-medium">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={14} className="opacity-60" />
                          {new Date(job.created_at || job.createdAt).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={job.status} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex gap-2 justify-end">
                          <Link 
                            to={`/recruiter/jobs/${job.id}`}
                            className="text-primary hover:underline text-xs font-semibold px-2 py-1 bg-primary/5 rounded-lg border border-primary/10"
                          >
                            Details
                          </Link>
                          <Link 
                            to={`/recruiter/jobs/${job.id}/applications`}
                            className="text-foreground/70 hover:text-primary text-xs font-semibold px-2 py-1 bg-surface-strong/30 rounded-lg border border-border/40"
                          >
                            View Applicants
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="px-6 py-4 border-t border-border/50 flex items-center justify-between bg-surface-strong/10">
              <p className="text-xs text-foreground/50 hidden sm:block">
                Showing <span className="font-semibold text-foreground/75">{(page - 1) * pagination.limit + 1}</span> to{' '}
                <span className="font-semibold text-foreground/75">
                  {Math.min(page * pagination.limit, pagination.total)}
                </span>{' '}
                of <span className="font-semibold text-foreground/75">{pagination.total}</span> results
              </p>
              <div className="flex items-center gap-1">
                <button 
                  disabled={page === 1}
                  onClick={() => handlePageChange(page - 1)}
                  className="p-2 border border-border/50 rounded-lg hover:bg-surface-strong transition-colors text-foreground/60 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={16} />
                </button>
                {Array.from({ length: pagination.totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePageChange(idx + 1)}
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
                  disabled={page === pagination.totalPages}
                  onClick={() => handlePageChange(page + 1)}
                  className="p-2 border border-border/50 rounded-lg hover:bg-surface-strong transition-colors text-foreground/60 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        )}
      </PageContainer>
    </RecruiterLayout>
  );
}

