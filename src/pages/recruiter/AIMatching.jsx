import React from 'react';
import RecruiterLayout from '../../components/layout/RecruiterLayout';
import { BrainCircuit, Settings, Target } from 'lucide-react';

export default function AIMatching() {
  return (
    <RecruiterLayout>
      <div className="p-8 space-y-10 max-w-[1600px] mx-auto pb-20 fade-up">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl text-primary font-semibold">AI Matching</h1>
            <p className="text-sm text-foreground/60 mt-0.5">Configure and review AI-driven candidate matches.</p>
          </div>
          <button className="btn-outline bg-surface-strong/30 py-2 px-4 rounded-xl text-sm border-border hover:border-primary flex items-center gap-2">
            <Settings size={16} /> Matching Rules
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <section className="card-soft rounded-3xl p-10 bg-surface/40 border border-border/50 flex flex-col items-center justify-center text-center min-h-[400px]">
            <div className="h-20 w-20 bg-accent/10 rounded-full flex items-center justify-center mb-6 text-accent">
              <BrainCircuit size={32} />
            </div>
            <h3 className="text-xl font-semibold text-foreground/90 mb-2">AI Engine Standby</h3>
            <p className="text-foreground/60 max-w-sm">
              The matching algorithm will process available jobs and candidates when the integration is active.
            </p>
          </section>

          <section className="card-soft rounded-3xl p-10 bg-surface/40 border border-border/50 flex flex-col items-center justify-center text-center min-h-[400px]">
            <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
              <Target size={32} />
            </div>
            <h3 className="text-xl font-semibold text-foreground/90 mb-2">Top Matches</h3>
            <p className="text-foreground/60 max-w-sm">
              High-scoring candidate matches will be displayed here for quick review.
            </p>
          </section>
        </div>
      </div>
    </RecruiterLayout>
  );
}
