import React from 'react';
import { Search, Filter, Plus } from 'lucide-react';

export default function InterviewHeader({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  stageFilter,
  setStageFilter,
  onScheduleClick,
  isRecruiter = false,
  stages = []
}) {
  return (
    <div className="space-y-4 md:space-y-6">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl text-primary font-semibold">
            {isRecruiter ? 'Interview Management' : 'Your Interview Timeline'}
          </h1>
          <p className="text-sm text-foreground/60 mt-1">
            {isRecruiter 
              ? 'Schedule, coordinate and view active candidate loops.' 
              : 'Keep track of your current applications, stages, and virtual or in-person rounds.'}
          </p>
        </div>
        {isRecruiter && onScheduleClick && (
          <button 
            onClick={onScheduleClick}
            className="btn-primary py-2.5 px-5 rounded-xl text-sm flex items-center gap-2 shadow-xs whitespace-nowrap w-fit"
          >
            <Plus size={16} /> Schedule Interview
          </button>
        )}
      </div>

      {/* Tabs and Search Filters Panel */}
      <div className="card-soft p-4 rounded-2xl bg-white/40 dark:bg-black/25 backdrop-blur-md border border-white/20 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        {/* Tabs */}
        <div className="flex bg-foreground/5 p-1 rounded-xl w-fit">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 ${
              activeTab === 'upcoming' 
                ? 'bg-white dark:bg-neutral-800 text-foreground shadow-xs' 
                : 'text-foreground/60 hover:text-foreground'
            }`}
          >
            Upcoming
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 ${
              activeTab === 'completed' 
                ? 'bg-white dark:bg-neutral-800 text-foreground shadow-xs' 
                : 'text-foreground/60 hover:text-foreground'
            }`}
          >
            Completed
          </button>
          <button
            onClick={() => setActiveTab('cancelled')}
            className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 ${
              activeTab === 'cancelled' 
                ? 'bg-white dark:bg-neutral-800 text-foreground shadow-xs' 
                : 'text-foreground/60 hover:text-foreground'
            }`}
          >
            Cancelled
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search bar */}
          <div className="relative flex-1 min-w-[200px] md:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/45" size={16} />
            <input
              type="text"
              placeholder={isRecruiter ? "Search candidate or role..." : "Search company or role..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/50 dark:bg-neutral-900/50 border border-border/60 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary transition-all"
            />
          </div>

          {/* Stage Filter */}
          <div className="relative">
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="appearance-none bg-white/50 dark:bg-neutral-900/50 border border-border/60 rounded-xl pl-3 pr-8 py-2 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary text-foreground/75 cursor-pointer"
            >
              <option value="">All Stages</option>
              {stages.map((stg) => (
                <option key={stg.value} value={stg.value}>{stg.label}</option>
              ))}
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/45 pointer-events-none" size={14} />
          </div>
        </div>
      </div>
    </div>
  );
}
