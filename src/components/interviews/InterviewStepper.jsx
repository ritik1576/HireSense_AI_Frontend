import React from 'react';
import { Check, Calendar, ClipboardCheck } from 'lucide-react';

const TRACK_STAGES = [
  { value: 'APPLICATION', label: 'Applied' },
  { value: 'SHORTLISTED', label: 'Shortlist' },
  { value: 'TECHNICAL', label: 'Technical' },
  { value: 'HR', label: 'HR Round' },
  { value: 'OFFER', label: 'Offer' }
];

export default function InterviewStepper({ currentStage }) {
  // Let's determine the index of current stage to highlight active/completed ones
  const getCurrentIndex = () => {
    switch (currentStage) {
      case 'APPLICATION': return 0;
      case 'SHORTLISTED': return 1;
      case 'APTITUDE':
      case 'CODING':
      case 'ASSIGNMENT':
      case 'GD':
      case 'TECHNICAL': return 2;
      case 'HR':
      case 'FINAL_DISCUSSION': return 3;
      case 'OFFER':
      case 'HIRED':
      case 'REJECTED': return 4;
      default: return 0;
    }
  };

  const currentIndex = getCurrentIndex();

  return (
    <div className="w-full py-4">
      {/* Visual Line and Circles */}
      <div className="relative flex items-center justify-between">
        {/* Progress Bar Background */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-foreground/10 rounded-full" />
        
        {/* Active Progress Bar */}
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full transition-all duration-500 ease-out" 
          style={{ width: `${(currentIndex / (TRACK_STAGES.length - 1)) * 100}%` }}
        />

        {TRACK_STAGES.map((stage, idx) => {
          const isCompleted = idx < currentIndex;
          const isActive = idx === currentIndex;
          
          return (
            <div key={stage.value} className="relative z-10 flex flex-col items-center">
              {/* Circle */}
              <div 
                className={`h-9 w-9 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-primary border-primary text-primary-foreground shadow-xs' 
                    : isActive 
                      ? 'bg-white dark:bg-neutral-800 border-accent text-accent shadow-md scale-110' 
                      : 'bg-white dark:bg-neutral-900 border-foreground/20 text-foreground/40'
                }`}
              >
                {isCompleted ? (
                  <Check size={16} strokeWidth={3} />
                ) : isActive ? (
                  <Calendar size={14} className="animate-pulse" />
                ) : (
                  <span className="text-xs font-semibold">{idx + 1}</span>
                )}
              </div>

              {/* Text Label */}
              <span 
                className={`absolute top-11 text-xs font-semibold whitespace-nowrap transition-colors duration-200 ${
                  isActive 
                    ? 'text-accent font-bold scale-102' 
                    : isCompleted 
                      ? 'text-foreground/80' 
                      : 'text-foreground/45'
                }`}
              >
                {stage.label}
              </span>
            </div>
          );
        })}
      </div>
      <div className="h-6" /> {/* Extra spacing for labels */}
    </div>
  );
}
