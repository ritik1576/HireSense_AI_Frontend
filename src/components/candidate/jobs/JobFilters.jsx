import React from 'react';
import { Filter, X } from 'lucide-react';

export default function JobFilters({ filters, setFilters, availableLocations = [] }) {
  const handleChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      employment_type: '',
      work_mode: '',
      location: '',
      experience: ''
    });
  };

  const hasActiveFilters = Object.values(filters).some(val => val !== '');

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground/70 mr-2">
        <Filter size={16} />
        <span className="hidden sm:inline">Filters:</span>
      </div>

      <select
        value={filters.employment_type}
        onChange={(e) => handleChange('employment_type', e.target.value)}
        className="bg-surface/40 border border-border/50 text-foreground text-xs rounded-lg px-3 py-2 outline-none focus:border-primary/50 cursor-pointer appearance-none"
      >
        <option value="">Any Employment Type</option>
        <option value="FULL_TIME">Full Time</option>
        <option value="PART_TIME">Part Time</option>
        <option value="INTERNSHIP">Internship</option>
        <option value="CONTRACT">Contract</option>
        <option value="REMOTE">Remote</option>
      </select>

      <select
        value={filters.work_mode}
        onChange={(e) => handleChange('work_mode', e.target.value)}
        className="bg-surface/40 border border-border/50 text-foreground text-xs rounded-lg px-3 py-2 outline-none focus:border-primary/50 cursor-pointer appearance-none"
      >
        <option value="">Any Work Mode</option>
        <option value="REMOTE">Remote</option>
        <option value="HYBRID">Hybrid</option>
        <option value="ONSITE">On-site</option>
      </select>

      {availableLocations.length > 0 && (
        <select
          value={filters.location}
          onChange={(e) => handleChange('location', e.target.value)}
          className="bg-surface/40 border border-border/50 text-foreground text-xs rounded-lg px-3 py-2 outline-none focus:border-primary/50 cursor-pointer appearance-none max-w-[150px] truncate"
        >
          <option value="">Any Location</option>
          {availableLocations.map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      )}

      <select
        value={filters.experience}
        onChange={(e) => handleChange('experience', e.target.value)}
        className="bg-surface/40 border border-border/50 text-foreground text-xs rounded-lg px-3 py-2 outline-none focus:border-primary/50 cursor-pointer appearance-none"
      >
        <option value="">Any Experience</option>
        <option value="0">Entry Level (0 yrs)</option>
        <option value="1">1+ Years</option>
        <option value="3">3+ Years</option>
        <option value="5">5+ Years</option>
        <option value="8">8+ Years</option>
      </select>

      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-destructive hover:bg-destructive/10 px-2.5 py-2 rounded-lg transition-colors ml-auto md:ml-0"
        >
          <X size={14} />
          Clear
        </button>
      )}
    </div>
  );
}
