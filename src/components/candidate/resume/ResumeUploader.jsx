import React, { useRef, useState, useCallback } from 'react';
import { CloudUpload, Upload, AlertCircle } from 'lucide-react';
import UploadProgress from './UploadProgress';
import { uploadResume } from '../../../services/resumeService';
import { setLatestResumeId } from '../../../utils/resumeUtils';

const ALLOWED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Drag-and-drop resume uploader with file validation.
 */
export default function ResumeUploader({ onUploadSuccess, onUploadError }) {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadState, setUploadState] = useState(null); // { fileName, status, progress, errorMessage }

  const getExtension = (name) => {
    const idx = name.lastIndexOf('.');
    return idx >= 0 ? name.slice(idx).toLowerCase() : '';
  };

  const validateFile = (file) => {
    const ext = getExtension(file.name);
    if (!ALLOWED_EXTENSIONS.includes(ext) && !ALLOWED_TYPES.includes(file.type)) {
      return 'Invalid file type. Only PDF, DOC, and DOCX files are allowed.';
    }
    if (file.size > MAX_SIZE_BYTES) {
      return `File too large. Maximum size is 5 MB (yours is ${(file.size / (1024 * 1024)).toFixed(1)} MB).`;
    }
    return null;
  };

  const handleUpload = useCallback(async (file) => {
    const validationError = validateFile(file);
    if (validationError) {
      setUploadState({ fileName: file.name, status: 'error', progress: 0, errorMessage: validationError });
      onUploadError?.(validationError);
      return;
    }

    setUploadState({ fileName: file.name, status: 'uploading', progress: 15, errorMessage: null });

    // Simulate incremental progress (the API doesn't expose real progress)
    const progressInterval = setInterval(() => {
      setUploadState((prev) => {
        if (!prev || prev.status !== 'uploading') return prev;
        const next = Math.min(prev.progress + Math.random() * 20, 90);
        return { ...prev, progress: next };
      });
    }, 400);

    try {
      const result = await uploadResume(file);
      clearInterval(progressInterval);
      setUploadState({ fileName: file.name, status: 'success', progress: 100, errorMessage: null });

      // Store latest resumeId in localStorage for future Job Apply
      const resumeId = result?._id || result?.id || result?.resumeId;
      if (resumeId) {
        setLatestResumeId(resumeId, 'saved');
      }

      onUploadSuccess?.(result);

      // Clear progress indicator after a brief pause
      setTimeout(() => setUploadState(null), 2500);
    } catch (err) {
      clearInterval(progressInterval);
      const msg = err.message || 'Upload failed. Please try again.';
      setUploadState({ fileName: file.name, status: 'error', progress: 0, errorMessage: msg });
      onUploadError?.(msg);
    }
  }, [onUploadSuccess, onUploadError]);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) handleUpload(file);
    // Reset input so the same file can be re-selected
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleUpload(file);
  };

  const isUploading = uploadState?.status === 'uploading';

  return (
    <div className="space-y-4">
      {/* Drop zone */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => !isUploading && fileInputRef.current?.click()}
        className={`card-soft rounded-3xl p-10 md:p-14 border-2 border-dashed flex flex-col items-center justify-center text-center transition-all duration-300 cursor-pointer group ${
          dragActive
            ? 'border-primary bg-primary/5 scale-[1.01]'
            : 'border-border/60 bg-surface/30 hover:border-primary/50 hover:bg-surface/50'
        } ${isUploading ? 'pointer-events-none opacity-60' : ''}`}
      >
        <div className={`h-16 w-16 rounded-full flex items-center justify-center mb-5 transition-all duration-300 border ${
          dragActive
            ? 'bg-primary/20 text-primary border-primary/30 scale-110'
            : 'bg-primary/10 text-primary border-primary/20 group-hover:scale-105'
        }`}>
          <CloudUpload size={28} />
        </div>

        <h3 className="text-lg font-semibold text-foreground/90 mb-1.5">
          {dragActive ? 'Drop your resume here' : 'Drag & drop your resume'}
        </h3>
        <p className="text-sm text-foreground/50 max-w-sm mb-5 leading-relaxed">
          PDF, DOC, or DOCX — Maximum 5 MB
        </p>

        <div className="inline-flex items-center gap-2 btn-primary py-2.5 px-5 rounded-xl text-sm font-semibold transition-all">
          <Upload size={16} />
          Browse Files
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="hidden"
          onChange={handleFileSelect}
        />
      </div>

      {/* Upload progress */}
      {uploadState && (
        <UploadProgress
          fileName={uploadState.fileName}
          status={uploadState.status}
          progress={uploadState.progress}
          errorMessage={uploadState.errorMessage}
        />
      )}
    </div>
  );
}
