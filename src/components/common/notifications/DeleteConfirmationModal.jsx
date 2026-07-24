import React, { useEffect, useRef } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function DeleteConfirmationModal({ isOpen, onClose, onConfirm, title = "Delete Notification", message = "Are you sure you want to delete this notification? This action cannot be undone." }) {
  const modalRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // Focus modal on open
      modalRef.current?.focus();
      
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
      
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-foreground/30 backdrop-blur-sm transition-opacity duration-300" 
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div 
        ref={modalRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
        className="relative w-full max-w-md card-soft bg-card border border-border p-6 shadow-2xl rounded-2xl animate-scale-in outline-none z-10"
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-foreground/40 hover:text-foreground hover:bg-surface-strong p-1.5 rounded-full transition-colors"
          aria-label="Close dialog"
        >
          <X size={18} />
        </button>

        <div className="flex items-start gap-4 mb-5">
          <div className="h-10 w-10 rounded-full bg-destructive/15 text-destructive flex items-center justify-center shrink-0">
            <AlertTriangle size={20} />
          </div>
          <div>
            <h3 id="delete-modal-title" className="text-lg font-semibold text-foreground font-display">
              {title}
            </h3>
            <p className="text-sm text-foreground/60 mt-1 leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-sm font-medium text-foreground hover:bg-surface-strong border border-border/80 transition-all duration-200"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-destructive hover:bg-destructive-strong shadow-sm hover:shadow transition-all duration-200"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
