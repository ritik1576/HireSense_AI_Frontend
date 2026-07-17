import React from 'react';

export default function StatusBadge({ status }) {
  const getBadgeStyles = () => {
    if (!status) return 'bg-primary/10 text-primary border-primary/20';
    
    switch (status.toUpperCase()) {
      case 'SUCCESS':
      case 'COMPLETED':
      case 'HIRED':
      case 'SHORTLISTED':
        return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'WARNING':
      case 'PARSING':
      case 'INTERVIEW':
        return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'ERROR':
      case 'FAILED':
      case 'REJECTED':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'INFO':
      case 'APPLIED':
      case 'UPLOADED':
      default:
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    }
  };

  return (
    <span className={`px-2.5 py-1 text-xs font-semibold rounded-md border inline-flex items-center gap-1.5 w-fit ${getBadgeStyles()}`}>
      {status}
    </span>
  );
}
