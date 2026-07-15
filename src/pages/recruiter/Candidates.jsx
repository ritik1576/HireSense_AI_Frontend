import React from 'react';
import RecruiterLayout from '../../components/layout/RecruiterLayout';
import { Users, Search, Plus } from 'lucide-react';

export default function Candidates() {
  return (
    <RecruiterLayout>
      <div className="p-8 space-y-10 max-w-[1600px] mx-auto pb-20 fade-up">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl text-primary font-semibold">Candidates</h1>
            <p className="text-sm text-foreground/60 mt-0.5">Manage and view all your applicants.</p>
          </div>
          <button className="btn-primary py-2 px-4 rounded-xl text-sm flex items-center gap-2">
            <Plus size={16} /> Add Candidate
          </button>
        </div>

        <section className="card-soft rounded-3xl p-16 bg-surface/40 border border-border/50 flex flex-col items-center justify-center text-center">
          <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
            <Search size={32} />
          </div>
          <h3 className="text-xl font-semibold text-foreground/90 mb-2">No candidates found</h3>
          <p className="text-foreground/60 max-w-md">
            Start by uploading resumes or wait for applicants to apply to your posted jobs.
          </p>
        </section>
      </div>
    </RecruiterLayout>
  );
}
