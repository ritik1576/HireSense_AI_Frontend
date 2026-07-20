import React from 'react';
import EmptyState from '../../common/EmptyState';
import { FileText, Upload } from 'lucide-react';

/**
 * Premium empty state shown when the candidate has no resumes uploaded.
 */
export default function EmptyResumeState({ onUploadClick }) {
  return (
    <EmptyState
      icon={FileText}
      title="No resumes uploaded yet"
      description="Upload your resume to let HireSense AI match you with the best opportunities. We support PDF, DOC, and DOCX formats."
      action={
        <button
          onClick={onUploadClick}
          className="btn-primary py-3 px-6 rounded-xl text-sm font-semibold flex items-center gap-2 cursor-pointer"
        >
          <Upload size={16} />
          Upload Resume
        </button>
      }
    />
  );
}
