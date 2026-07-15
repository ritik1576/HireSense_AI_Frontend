import React from 'react';
import { useParams } from 'react-router-dom';
import RecruiterLayout from '../../components/layout/RecruiterLayout';
import { User, FileText, Calendar } from 'lucide-react';

export default function CandidateDetails() {
  const { id } = useParams();

  return (
    <RecruiterLayout>
      <div className="p-8 space-y-10 max-w-[1600px] mx-auto pb-20 fade-up">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl text-primary font-semibold">Candidate Details</h1>
            <p className="text-sm text-foreground/60 mt-0.5">Viewing profile for candidate #{id || '1'}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_350px] gap-8">
          <section className="card-soft rounded-3xl p-10 bg-surface/40 border border-border/50 flex flex-col items-center justify-center text-center h-[500px]">
            <div className="h-24 w-24 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
              <User size={40} />
            </div>
            <h3 className="text-xl font-semibold text-foreground/90 mb-2">Candidate Profile Pending</h3>
            <p className="text-foreground/60 max-w-md">
              Full profile, resume analysis, and interview notes will appear here once the backend integration is complete.
            </p>
          </section>

          <div className="space-y-6">
            <div className="card-soft rounded-3xl p-6 bg-surface/50 border border-border/50">
              <h4 className="font-semibold mb-4 flex items-center gap-2">
                <FileText size={18} className="text-primary" /> Resume Score
              </h4>
              <div className="h-20 w-full bg-surface-strong/30 rounded-xl flex items-center justify-center text-foreground/50 text-sm">
                Awaiting Analysis
              </div>
            </div>

            <div className="card-soft rounded-3xl p-6 bg-surface/50 border border-border/50">
              <h4 className="font-semibold mb-4 flex items-center gap-2">
                <Calendar size={18} className="text-primary" /> Next Steps
              </h4>
              <div className="h-20 w-full bg-surface-strong/30 rounded-xl flex items-center justify-center text-foreground/50 text-sm">
                No scheduled interviews
              </div>
            </div>
          </div>
        </div>
      </div>
    </RecruiterLayout>
  );
}
