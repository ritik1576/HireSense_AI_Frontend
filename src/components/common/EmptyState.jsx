import React from 'react';

export default function EmptyState({ 
  icon: Icon, 
  title, 
  description, 
  action 
}) {
  return (
    <div className="card-soft rounded-3xl p-12 md:p-16 bg-surface/40 border border-border/50 flex flex-col items-center justify-center text-center">
      {Icon && (
        <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary border border-primary/20">
          <Icon size={28} />
        </div>
      )}
      <h3 className="text-lg md:text-xl font-semibold text-foreground/90 mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-foreground/60 max-w-sm mb-6 leading-relaxed">
          {description}
        </p>
      )}
      {action && (
        <div className="flex items-center justify-center">
          {action}
        </div>
      )}
    </div>
  );
}
