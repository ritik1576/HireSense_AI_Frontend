import React from 'react';
import EmptyState from '../../common/EmptyState';
import { Briefcase } from 'lucide-react';

export default function EmptyJobs({ onClearFilters }) {
  return (
    <EmptyState
      icon={Briefcase}
      title="No jobs found"
      description="We couldn't find any jobs matching your search or filter criteria. Try adjusting your filters or search term."
      action={
        onClearFilters && (
          <button
            onClick={onClearFilters}
            className="btn-primary py-2.5 px-6 rounded-xl text-sm font-semibold cursor-pointer"
          >
            Clear Filters
          </button>
        )
      }
    />
  );
}
