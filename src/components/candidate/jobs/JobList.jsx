import React from 'react';
import JobCard from './JobCard';
import JobSkeleton from './JobSkeleton';
import EmptyJobs from './EmptyJobs';

export default function JobList({ jobs, loading, onClearFilters }) {
  if (loading) {
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <JobSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (!jobs || jobs.length === 0) {
    return <EmptyJobs onClearFilters={onClearFilters} />;
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {jobs.map((job) => (
        <JobCard key={job.id || job._id} job={job} />
      ))}
    </div>
  );
}
