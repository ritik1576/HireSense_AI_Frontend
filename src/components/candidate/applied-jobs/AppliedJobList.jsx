import React from 'react';
import AppliedJobCard from './AppliedJobCard';
import AppliedJobsSkeleton from './AppliedJobsSkeleton';
import AppliedJobsEmpty from './AppliedJobsEmpty';

export default function AppliedJobList({ applications, loading, hasFilters, onClearFilters }) {
  if (loading) {
    return <AppliedJobsSkeleton />;
  }

  if (!applications || applications.length === 0) {
    return <AppliedJobsEmpty hasFilters={hasFilters} onClearFilters={onClearFilters} />;
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {applications.map((app) => (
        <AppliedJobCard key={app.id || app._id} application={app} />
      ))}
    </div>
  );
}
