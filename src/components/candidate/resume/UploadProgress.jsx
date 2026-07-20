import React from 'react';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';

/**
 * Shows upload progress with animated bar and status text.
 * States: 'uploading' | 'success' | 'error'
 */
export default function UploadProgress({ fileName, status = 'uploading', progress = 0, errorMessage }) {
  const statusConfig = {
    uploading: {
      icon: <Loader2 size={18} className="animate-spin text-primary" />,
      label: 'Uploading…',
      barColor: 'bg-primary',
    },
    success: {
      icon: <CheckCircle size={18} className="text-emerald-500" />,
      label: 'Uploaded successfully',
      barColor: 'bg-emerald-500',
    },
    error: {
      icon: <XCircle size={18} className="text-destructive" />,
      label: errorMessage || 'Upload failed',
      barColor: 'bg-destructive',
    },
  };

  const cfg = statusConfig[status] || statusConfig.uploading;

  return (
    <div className="card-soft rounded-2xl p-4 bg-surface/50 border border-border/40 fade-up">
      <div className="flex items-center gap-3 mb-3">
        {cfg.icon}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground truncate">{fileName}</p>
          <p className="text-xs text-foreground/50 mt-0.5">{cfg.label}</p>
        </div>
        {status === 'uploading' && (
          <span className="text-xs font-medium text-primary tabular-nums">{Math.round(progress)}%</span>
        )}
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full bg-border/30 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${cfg.barColor}`}
          style={{ width: `${status === 'success' ? 100 : progress}%` }}
        />
      </div>
    </div>
  );
}
