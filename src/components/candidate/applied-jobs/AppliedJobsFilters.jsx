import React from 'react';
import { Search, Filter, X } from 'lucide-react';

export default function AppliedJobsFilters({ 
  searchTerm, 
  setSearchTerm, 
  statusFilter, 
  setStatusFilter,
  sortOrder,
  setSortOrder,
  hasFilters,
  onClearFilters 
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between w-full">
      <div className="relative w-full md:max-w-sm">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-foreground/40">
          <Search size={18} />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by title or company..."
          className="w-full bg-surface/50 border border-border/50 text-foreground text-sm rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder:text-foreground/30 shadow-sm"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground/70 hidden sm:flex">
          <Filter size={16} />
          <span>Filters:</span>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-surface/40 border border-border/50 text-foreground text-xs rounded-lg px-3 py-2 outline-none focus:border-primary/50 cursor-pointer appearance-none flex-1 md:flex-none"
        >
          <option value="ALL">All Statuses</option>
          <option value="APPLIED">Applied</option>
          <option value="UNDER_REVIEW">Under Review</option>
          <option value="SHORTLISTED">Shortlisted</option>
          <option value="INTERVIEW">Interview</option>
          <option value="REJECTED">Rejected</option>
          <option value="HIRED">Hired</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="bg-surface/40 border border-border/50 text-foreground text-xs rounded-lg px-3 py-2 outline-none focus:border-primary/50 cursor-pointer appearance-none flex-1 md:flex-none"
        >
          <option value="LATEST">Latest First</option>
          <option value="OLDEST">Oldest First</option>
        </select>

        {hasFilters && (
          <button
            onClick={onClearFilters}
            className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-destructive hover:bg-destructive/10 px-2.5 py-2 rounded-lg transition-colors ml-auto md:ml-0"
          >
            <X size={14} />
            <span className="hidden sm:inline">Clear</span>
          </button>
        )}
      </div>
    </div>
  );
}
