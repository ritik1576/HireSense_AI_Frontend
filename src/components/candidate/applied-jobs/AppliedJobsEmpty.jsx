import React from 'react';
import EmptyState from '../../common/EmptyState';
import { Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AppliedJobsEmpty({ hasFilters, onClearFilters }) {
  const navigate = useNavigate();

  return (
    <EmptyState
      icon={Briefcase}
      title={hasFilters ? "No matching applications" : "No applications yet"}
      description={
        hasFilters 
          ? "We couldn't find any applications matching your search or filters."
          : "You haven't applied to any jobs yet. Start exploring and apply to your next career opportunity!"
      }
      action={
        hasFilters ? (
          <button
            onClick={onClearFilters}
            className="btn-primary py-2.5 px-6 rounded-xl text-sm font-semibold cursor-pointer"
          >
            Clear Filters
          </button>
        ) : (
          <button
            onClick={() => navigate('/candidate/jobs')}
            className="btn-primary py-2.5 px-6 rounded-xl text-sm font-semibold cursor-pointer"
          >
            Explore Jobs
          </button>
        )
      }
    />
  );
}
