import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ 
  title, 
  subtitle, 
  breadcrumbs = [], 
  action 
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
      <div>
        {/* Breadcrumbs */}
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 text-xs text-foreground/50 mb-2 font-medium">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={idx}>
                  {crumb.path && !isLast ? (
                    <Link to={crumb.path} className="hover:text-primary transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className={isLast ? "text-foreground/75" : ""}>{crumb.label}</span>
                  )}
                  {!isLast && <ChevronRight size={12} className="opacity-70" />}
                </React.Fragment>
              );
            })}
          </nav>
        )}

        <h1 className="font-display text-2xl md:text-3xl text-primary font-semibold tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-foreground/60 mt-1 font-medium">
            {subtitle}
          </p>
        )}
      </div>

      {action && (
        <div className="flex items-center gap-3 shrink-0">
          {action}
        </div>
      )}
    </div>
  );
}
