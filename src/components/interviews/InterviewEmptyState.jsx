import React from 'react';
import { Calendar } from 'lucide-react';

export default function InterviewEmptyState({ message = "No interviews found matching the filters.", action }) {
  return (
    <div className="card-soft rounded-3xl p-12 md:p-16 bg-white/30 dark:bg-black/10 backdrop-blur-md border border-white/20 dark:border-white/10 flex flex-col items-center justify-center text-center max-w-2xl mx-auto my-6 fade-up">
      <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary shadow-xs">
        <Calendar size={28} />
      </div>
      <h3 className="text-xl font-semibold text-foreground/90 mb-2">No Interviews Yet</h3>
      <p className="text-foreground/60 max-w-sm mb-6 text-sm leading-relaxed">
        {message}
      </p>
      {action && (
        <button 
          onClick={action.onClick}
          className="btn-primary py-2.5 px-5 rounded-xl text-sm flex items-center gap-2"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
