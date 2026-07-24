import React from 'react';

export const STAGES = {
  APPLICATION: { label: 'Application', bg: 'bg-blue-50/70 dark:bg-blue-950/40', text: 'text-blue-700 dark:text-blue-300', border: 'border-blue-200/50 dark:border-blue-800/30' },
  SHORTLISTED: { label: 'Shortlisted', bg: 'bg-indigo-50/70 dark:bg-indigo-950/40', text: 'text-indigo-700 dark:text-indigo-300', border: 'border-indigo-200/50 dark:border-indigo-800/30' },
  APTITUDE: { label: 'Aptitude Test', bg: 'bg-cyan-50/70 dark:bg-cyan-950/40', text: 'text-cyan-700 dark:text-cyan-300', border: 'border-cyan-200/50 dark:border-cyan-800/30' },
  CODING: { label: 'Coding Test', bg: 'bg-purple-50/70 dark:bg-purple-950/40', text: 'text-purple-700 dark:text-purple-300', border: 'border-purple-200/50 dark:border-purple-800/30' },
  ASSIGNMENT: { label: 'Assignment', bg: 'bg-violet-50/70 dark:bg-violet-950/40', text: 'text-violet-700 dark:text-violet-300', border: 'border-violet-200/50 dark:border-violet-800/30' },
  GD: { label: 'Group Discussion', bg: 'bg-orange-50/70 dark:bg-orange-950/40', text: 'text-orange-700 dark:text-orange-300', border: 'border-orange-200/50 dark:border-orange-800/30' },
  TECHNICAL: { label: 'Technical Interview', bg: 'bg-teal-50/70 dark:bg-teal-950/40', text: 'text-teal-700 dark:text-teal-300', border: 'border-teal-200/50 dark:border-teal-800/30' },
  HR: { label: 'HR Interview', bg: 'bg-pink-50/70 dark:bg-pink-950/40', text: 'text-pink-700 dark:text-pink-300', border: 'border-pink-200/50 dark:border-pink-800/30' },
  FINAL_DISCUSSION: { label: 'Final Discussion', bg: 'bg-amber-50/70 dark:bg-amber-950/40', text: 'text-amber-700 dark:text-amber-300', border: 'border-amber-200/50 dark:border-amber-800/30' },
  OFFER: { label: 'Offer Stage', bg: 'bg-emerald-50/70 dark:bg-emerald-950/40', text: 'text-emerald-700 dark:text-emerald-300', border: 'border-emerald-200/50 dark:border-emerald-800/30' },
  HIRED: { label: 'Hired', bg: 'bg-green-100/70 dark:bg-green-950/60', text: 'text-green-800 dark:text-green-200', border: 'border-green-300/50 dark:border-green-800/50' },
  REJECTED: { label: 'Rejected', bg: 'bg-rose-50/70 dark:bg-rose-950/40', text: 'text-rose-700 dark:text-rose-300', border: 'border-rose-200/50 dark:border-rose-800/30' }
};

export const STATUSES = {
  SCHEDULED: { label: 'Scheduled', bg: 'bg-blue-50/60 dark:bg-blue-950/30 backdrop-blur-xs', text: 'text-blue-700 dark:text-blue-300', border: 'border-blue-200/40 dark:border-blue-800/30' },
  RESCHEDULED: { label: 'Rescheduled', bg: 'bg-orange-50/60 dark:bg-orange-950/30 backdrop-blur-xs', text: 'text-orange-700 dark:text-orange-300', border: 'border-orange-200/40 dark:border-orange-800/30' },
  ONGOING: { label: 'Ongoing', bg: 'bg-purple-50/60 dark:bg-purple-950/30 backdrop-blur-xs animate-pulse', text: 'text-purple-700 dark:text-purple-300', border: 'border-purple-200/40 dark:border-purple-800/30' },
  COMPLETED: { label: 'Completed', bg: 'bg-green-50/60 dark:bg-green-950/30 backdrop-blur-xs', text: 'text-green-700 dark:text-green-300', border: 'border-green-200/40 dark:border-green-800/30' },
  CANCELLED: { label: 'Cancelled', bg: 'bg-gray-100/60 dark:bg-gray-900/30 backdrop-blur-xs', text: 'text-gray-600 dark:text-gray-400', border: 'border-gray-200/40 dark:border-gray-800/30' },
  MISSED: { label: 'Missed', bg: 'bg-red-50/60 dark:bg-red-950/30 backdrop-blur-xs', text: 'text-red-700 dark:text-red-300', border: 'border-red-200/40 dark:border-red-800/30' }
};

export default function InterviewStatusBadge({ type = 'status', value }) {
  const config = type === 'stage' ? STAGES[value] : STATUSES[value];

  if (!config) {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">
        {value}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${config.bg} ${config.text} ${config.border} shadow-xs transition-colors duration-150`}>
      {type === 'status' && value === 'ONGOING' && (
        <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-emerald-500 animate-ping" />
      )}
      {config.label}
    </span>
  );
}
