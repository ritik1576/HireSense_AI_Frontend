import React from 'react';
import RecruiterLayout from '../../components/layout/RecruiterLayout';
import { FileText, Upload, Sparkles } from 'lucide-react';

export default function ResumeScreening() {
  return (
    <RecruiterLayout>
      <div className="p-8 space-y-10 max-w-[1600px] mx-auto pb-20 fade-up">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl text-primary font-semibold">Resume Screening</h1>
            <p className="text-sm text-foreground/60 mt-0.5">AI-powered resume parsing and analysis.</p>
          </div>
        </div>

        <section className="card-soft rounded-3xl p-16 bg-surface/40 border border-border/50 flex flex-col items-center justify-center text-center border-dashed border-2">
          <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
            <Upload size={32} />
          </div>
          <h3 className="text-xl font-semibold text-foreground/90 mb-2">Upload Resumes for Screening</h3>
          <p className="text-foreground/60 max-w-md mb-6">
            Drag and drop resumes here or click to browse. The AI will automatically parse the content and identify key skills.
          </p>
          <button className="btn-primary py-2.5 px-6 rounded-xl text-sm flex items-center gap-2">
            Select Files
          </button>
        </section>

        <section className="card-soft rounded-3xl p-8 bg-gradient-to-br from-surface to-background border border-primary/10">
           <h3 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
             <Sparkles size={20} /> Recent Screenings
           </h3>
           <div className="h-40 w-full bg-surface-strong/20 rounded-xl flex items-center justify-center text-foreground/50 border border-border/30">
              Your screened resumes will appear here.
           </div>
        </section>
      </div>
    </RecruiterLayout>
  );
}
