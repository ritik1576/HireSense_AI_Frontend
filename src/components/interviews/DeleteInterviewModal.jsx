import React from 'react';
import { X, AlertTriangle } from 'lucide-react';

export default function DeleteInterviewModal({ isOpen, onClose, interview, onDelete }) {
  if (!isOpen || !interview) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-neutral-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-md card-soft bg-white/95 dark:bg-neutral-900/95 backdrop-blur-lg border border-white/30 dark:border-neutral-800/50 shadow-2xl rounded-3xl p-6 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-foreground/5 text-foreground/50 hover:text-foreground transition-colors"
        >
          <X size={18} />
        </button>

        <div className="flex flex-col items-center text-center space-y-4 pt-2">
          {/* Warning Icon */}
          <div className="h-14 w-14 bg-rose-500/10 text-rose-500 rounded-full flex items-center justify-center">
            <AlertTriangle size={28} />
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold text-foreground/90">Cancel Interview Loop</h3>
            <p className="text-sm text-foreground/60 leading-relaxed">
              Are you sure you want to cancel the <strong>{interview.stage}</strong> round for <strong>{interview.candidateName || interview.companyName}</strong>? This action will notify the candidate and free up the interviewer's slot.
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-6 pt-4 border-t border-foreground/5">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-xl border border-border/80 text-foreground/70 text-sm font-semibold hover:bg-foreground/5 transition-all"
          >
            Go Back
          </button>
          <button
            type="button"
            onClick={() => onDelete(interview.id)}
            className="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold shadow-xs transition-colors"
          >
            Yes, Cancel Loop
          </button>
        </div>
      </div>
    </div>
  );
}
