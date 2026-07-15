import React from 'react';
import RecruiterLayout from '../../components/layout/RecruiterLayout';
import { BarChart3, TrendingUp, PieChart } from 'lucide-react';

export default function Analytics() {
  return (
    <RecruiterLayout>
      <div className="p-8 space-y-10 max-w-[1600px] mx-auto pb-20 fade-up">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl text-primary font-semibold">Analytics & Reports</h1>
            <p className="text-sm text-foreground/60 mt-0.5">Deep insights into your hiring pipeline.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <section className="card-soft rounded-3xl p-10 bg-surface/40 border border-border/50 flex flex-col items-center justify-center text-center min-h-[400px]">
            <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
              <TrendingUp size={32} />
            </div>
            <h3 className="text-xl font-semibold text-foreground/90 mb-2">Hiring Velocity</h3>
            <p className="text-foreground/60 max-w-sm">
              Detailed charts will load here once sufficient data is collected from the pipeline.
            </p>
          </section>

          <section className="card-soft rounded-3xl p-10 bg-surface/40 border border-border/50 flex flex-col items-center justify-center text-center min-h-[400px]">
            <div className="h-20 w-20 bg-accent/10 rounded-full flex items-center justify-center mb-6 text-accent">
              <PieChart size={32} />
            </div>
            <h3 className="text-xl font-semibold text-foreground/90 mb-2">Source Breakdown</h3>
            <p className="text-foreground/60 max-w-sm">
              Visualize where your best candidates are coming from when the backend provides analytics data.
            </p>
          </section>
        </div>
      </div>
    </RecruiterLayout>
  );
}
