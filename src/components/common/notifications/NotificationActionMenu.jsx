import React, { useState, useEffect, useRef } from 'react';
import { MoreVertical, Check, Trash2, Eye, CircleDot } from 'lucide-react';

export default function NotificationActionMenu({ isRead, onMarkRead, onDelete, onViewDetails }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleAction = (callback) => {
    callback();
    setIsOpen(false);
  };

  return (
    <div className="relative shrink-0" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-1.5 rounded-lg text-foreground/50 hover:text-foreground hover:bg-surface-strong transition-all duration-200"
        aria-label="Notification actions"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <MoreVertical size={16} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-40 rounded-xl bg-card border border-border shadow-xl py-1.5 z-30 animate-scale-in origin-top-right">
          <button
            onClick={() => handleAction(onViewDetails)}
            className="flex items-center w-full px-3.5 py-2 text-xs text-foreground/80 hover:bg-surface-strong hover:text-foreground transition-colors gap-2 text-left"
          >
            <Eye size={14} className="opacity-70" />
            <span>View Details</span>
          </button>
          
          <button
            onClick={() => handleAction(onMarkRead)}
            className="flex items-center w-full px-3.5 py-2 text-xs text-foreground/80 hover:bg-surface-strong hover:text-foreground transition-colors gap-2 text-left"
          >
            {isRead ? (
              <>
                <CircleDot size={14} className="opacity-70" />
                <span>Mark as Unread</span>
              </>
            ) : (
              <>
                <Check size={14} className="opacity-70" />
                <span>Mark as Read</span>
              </>
            )}
          </button>

          <div className="border-t border-border/50 my-1" />

          <button
            onClick={() => handleAction(onDelete)}
            className="flex items-center w-full px-3.5 py-2 text-xs text-destructive hover:bg-destructive/10 transition-colors gap-2 text-left font-medium"
          >
            <Trash2 size={14} />
            <span>Delete</span>
          </button>
        </div>
      )}
    </div>
  );
}
