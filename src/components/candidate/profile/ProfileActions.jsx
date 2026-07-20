import React from 'react';
import { Save, RefreshCw } from 'lucide-react';

export default function ProfileActions({ loading, onSave, onReset, isDirty, isSaveDisabled, isEditMode, onEdit, onCancel }) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-end gap-4 bg-surface/20 backdrop-blur-md border border-border/40 p-6 rounded-3xl">
      <p className="text-xs text-foreground/50 mr-auto text-center sm:text-left mb-2 sm:mb-0">
        {isDirty ? '● Unsaved changes detected' : '✓ Profile details up to date'}
      </p>

      <div className="flex w-full sm:w-auto gap-4">
        {!isEditMode ? (
          <button
            type="button"
            onClick={onEdit}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold rounded-xl px-8 py-3 transition-all shadow-md"
          >
            Edit Profile
          </button>
        ) : (
          <>
            {/* Cancel Button */}
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 border border-border bg-background hover:bg-surface-strong/40 text-foreground text-sm font-semibold rounded-xl px-5 py-3 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Cancel
            </button>

            {/* Save Button */}
            <button
              type="button"
              onClick={onSave}
              disabled={loading || !isDirty || isSaveDisabled}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold rounded-xl px-6 py-3 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <Save size={16} />
              )}
              {loading ? 'Saving Changes...' : 'Save Profile'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
