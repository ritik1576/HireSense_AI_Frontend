import React from 'react';
import { Sparkles, Calendar } from 'lucide-react';

export default function ComingSoon({ 
  featureName = 'This feature', 
  releaseTimeline = 'soon' 
}) {
  return (
    <div className="card-soft rounded-3xl p-12 md:p-16 border border-primary/20 bg-gradient-to-br from-surface to-background text-center flex flex-col items-center justify-center relative overflow-hidden min-h-[350px] fade-up">
      <div className="absolute top-0 right-0 h-40 w-40 bg-primary/5 blur-3xl rounded-full"></div>
      
      <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary border border-primary/20 shadow-inner">
        <Sparkles size={28} className="animate-pulse" />
      </div>

      <h3 className="text-2xl font-display font-bold text-foreground mb-3">
        {featureName} is Under Development
      </h3>
      
      <p className="text-sm text-foreground/60 max-w-sm mb-6 leading-relaxed">
        Our engineers are actively working on building this module. Complete backend API integrations and UI dashboard views will arrive soon.
      </p>

      <div className="flex items-center gap-2 bg-primary/5 border border-primary/20 px-4 py-2 rounded-xl text-primary text-xs font-semibold">
        <Calendar size={14} /> Expected Release: {releaseTimeline}
      </div>
    </div>
  );
}
