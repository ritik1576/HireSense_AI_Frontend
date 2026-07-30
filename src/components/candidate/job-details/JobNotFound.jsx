import React from 'react';
import { useNavigate } from 'react-router-dom';
import EmptyState from '../../common/EmptyState';
import { SearchX, ArrowLeft } from 'lucide-react';

export default function JobNotFound() {
  const navigate = useNavigate();

  return (
    <div className="py-12">
      <EmptyState
        icon={SearchX}
        title="Job Not Found"
        description="The job posting you're looking for doesn't exist or has been removed."
        action={
          <button
            onClick={() => navigate('/candidate/jobs')}
            className="btn-primary py-2.5 px-6 rounded-xl text-sm font-semibold cursor-pointer inline-flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Back to Jobs
          </button>
        }
      />
    </div>
  );
}
