import React from 'react';
import ResumeCard from './ResumeCard';
import EmptyResumeState from './EmptyResumeState';

/**
 * Renders the grid of resume cards, or the empty state when none exist.
 */
export default function ResumeList({ resumes, onDelete, onUploadClick, latestResumeId }) {
  if (!resumes || resumes.length === 0) {
    return <EmptyResumeState onUploadClick={onUploadClick} />;
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {resumes.map((resume) => {
        const id = resume._id || resume.id;
        return (
          <ResumeCard
            key={id}
            resume={resume}
            onDelete={onDelete}
            isLatest={id === latestResumeId}
          />
        );
      })}
    </div>
  );
}
