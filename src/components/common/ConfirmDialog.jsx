import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import ActionButton from './ActionButton';

export default function ConfirmDialog({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = 'Are you sure?', 
  description = 'This action cannot be undone.',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'primary' // 'primary' | 'destructive'
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="card-soft rounded-3xl border border-border/50 max-w-md w-full bg-surface/90 shadow-2xl p-6 relative overflow-hidden fade-up">
        
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
              variant === 'destructive' ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'
            }`}>
              <AlertTriangle size={18} />
            </div>
            <h4 className="font-semibold text-lg text-foreground">{title}</h4>
          </div>
          <button 
            onClick={onClose}
            className="text-foreground/50 hover:text-foreground p-1 rounded-full hover:bg-surface-strong transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Description */}
        <p className="text-sm text-foreground/60 leading-relaxed mb-6 pl-13">
          {description}
        </p>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pl-13">
          <ActionButton variant="ghost" onClick={onClose}>
            {cancelText}
          </ActionButton>
          <ActionButton 
            variant={variant === 'destructive' ? 'destructive' : 'primary'} 
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmText}
          </ActionButton>
        </div>

      </div>
    </div>
  );
}
