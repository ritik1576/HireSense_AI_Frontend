import React from 'react';

export default function NotificationFilter({ activeFilter, onFilterChange, counts = {} }) {
  const filters = [
    { id: 'ALL', label: 'All' },
    { id: 'UNREAD', label: 'Unread' },
    { id: 'READ', label: 'Read' },
    { id: 'APPLICATION', label: 'Applications' },
    { id: 'INTERVIEW', label: 'Interviews' },
    { id: 'OFFER', label: 'Offers' },
    { id: 'SYSTEM', label: 'System' }
  ];

  return (
    <div className="w-full overflow-x-auto scrollbar-none py-1 -my-1">
      <div className="flex gap-2 min-w-max pb-1">
        {filters.map((filter) => {
          const isActive = activeFilter === filter.id;
          const count = counts[filter.id] || 0;
          
          return (
            <button
              key={filter.id}
              onClick={() => onFilterChange(filter.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-all duration-200 cursor-pointer select-none flex items-center gap-1.5 ${
                isActive
                  ? 'bg-primary border-primary text-primary-foreground shadow-sm scale-[1.02]'
                  : 'bg-card border-border/80 text-foreground/70 hover:bg-surface hover:text-foreground'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span>{filter.label}</span>
              {count > 0 && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-muted-foreground/15 text-muted-foreground'
                }`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
