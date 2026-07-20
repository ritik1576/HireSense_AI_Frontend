import React, { useState } from 'react';
import { FileText, Trash2, Download, Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import ConfirmDialog from '../../common/ConfirmDialog';

/**
 * Individual resume card displaying file info and actions.
 */
export default function ResumeCard({ resume, onDelete, isLatest }) {
  const [showConfirm, setShowConfirm] = useState(false);

  const fileName = resume.file_name || resume.fileName || resume.original_name || 'Untitled Resume';
  const uploadDate = resume.uploaded_at || resume.createdAt || resume.created_at;
  const status = resume.status || resume.upload_status || 'uploaded';
  const fileUrl = resume.file_url || resume.fileUrl || resume.url;
  const resumeId = resume._id || resume.id;

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
      });
    } catch {
      return dateStr;
    }
  };

  const statusConfig = {
    uploaded: { icon: CheckCircle, label: 'Uploaded', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    processing: { icon: Clock, label: 'Processing', color: 'text-amber-500', bg: 'bg-amber-500/10' },
    parsed: { icon: CheckCircle, label: 'Parsed', color: 'text-primary', bg: 'bg-primary/10' },
    failed: { icon: AlertCircle, label: 'Failed', color: 'text-destructive', bg: 'bg-destructive/10' },
  };

  const cfg = statusConfig[status] || statusConfig.uploaded;
  const StatusIcon = cfg.icon;

  return (
    <>
      <div className={`card-soft rounded-2xl p-5 bg-surface/40 border transition-all duration-200 hover:shadow-lg hover:border-primary/30 group ${
        isLatest ? 'border-primary/40 ring-1 ring-primary/10' : 'border-border/50'
      }`}>
        {/* Top row: icon + filename */}
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
            <FileText size={22} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-sm font-semibold text-foreground truncate">{fileName}</h4>
              {isLatest && (
                <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary px-2 py-0.5 rounded-full whitespace-nowrap">
                  Latest
                </span>
              )}
            </div>

            {/* Status badge */}
            <div className="flex items-center gap-1.5 mb-2">
              <StatusIcon size={13} className={cfg.color} />
              <span className={`text-xs font-medium ${cfg.color}`}>{cfg.label}</span>
            </div>

            {/* Upload date */}
            {uploadDate && (
              <div className="flex items-center gap-1.5 text-xs text-foreground/50">
                <Calendar size={12} />
                <span>{formatDate(uploadDate)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-border/30">
          {fileUrl && (
            <a
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors px-3 py-1.5 rounded-lg hover:bg-primary/5"
            >
              <Download size={14} />
              Download
            </a>
          )}
          <button
            onClick={() => setShowConfirm(true)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-destructive hover:text-destructive/80 transition-colors px-3 py-1.5 rounded-lg hover:bg-destructive/5 ml-auto"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      </div>

      {/* Delete confirmation modal */}
      <ConfirmDialog
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={() => onDelete(resumeId)}
        title="Delete Resume?"
        description={`This will permanently delete "${fileName}". This action cannot be undone.`}
        confirmText="Delete"
        variant="destructive"
      />
    </>
  );
}
