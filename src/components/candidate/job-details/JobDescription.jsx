import React from 'react';

export default function JobDescription({ job }) {
  const { job_description, responsibilities } = job;

  if (!job_description && !responsibilities) return null;

  return (
    <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/40 border border-border/40 fade-up">
      <h2 className="text-lg font-bold text-foreground mb-4">Job Description</h2>
      
      {job_description && (
        <div className="prose prose-sm md:prose-base prose-slate max-w-none text-foreground/80 leading-relaxed mb-8 whitespace-pre-wrap">
          {job_description}
        </div>
      )}

      {responsibilities && (
        <>
          <h3 className="text-base font-bold text-foreground mb-3">Key Responsibilities</h3>
          <div className="prose prose-sm md:prose-base prose-slate max-w-none text-foreground/80 leading-relaxed whitespace-pre-wrap">
            {responsibilities}
          </div>
        </>
      )}
    </div>
  );
}
