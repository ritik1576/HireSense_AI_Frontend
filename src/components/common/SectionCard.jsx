import React from 'react';

export default function SectionCard({ 
  title, 
  subtitle, 
  action, 
  children, 
  className = '',
  contentClassName = ''
}) {
  return (
    <div className={`card-soft rounded-3xl overflow-hidden bg-surface/30 border border-border/50 ${className}`}>
      {(title || subtitle || action) && (
        <div className="px-6 py-5 border-b border-border/50 flex justify-between items-center bg-surface/60">
          <div>
            {title && <h3 className="font-semibold text-lg text-foreground">{title}</h3>}
            {subtitle && <p className="text-xs text-foreground/50 mt-0.5">{subtitle}</p>}
          </div>
          {action && <div className="flex items-center gap-2">{action}</div>}
        </div>
      )}
      <div className={`p-6 ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
}
