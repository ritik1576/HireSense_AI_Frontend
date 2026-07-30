import React from 'react';
import { UserCircle, Mail, MapPin } from 'lucide-react';

export default function ProfileHeader({ data }) {
  const { firstName, lastName, email, currentLocation } = data;
  const fullName = `${firstName || ''} ${lastName || ''}`.trim() || 'Candidate';

  return (
    <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/40 backdrop-blur-md border border-border/50 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 h-40 w-40 bg-accent/5 blur-3xl rounded-full"></div>
      
      {/* Avatar Container */}
      <div className="h-24 w-24 bg-accent/10 rounded-full flex items-center justify-center text-accent border border-accent/20 shadow-inner">
        <UserCircle size={48} />
      </div>

      {/* Details */}
      <div className="flex-1 text-center md:text-left space-y-2">
        <h2 className="font-display text-2xl md:text-3xl text-foreground font-bold leading-tight">
          {fullName}
        </h2>
        
        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-foreground/60">
          {email && (
            <div className="flex items-center gap-1.5">
              <Mail size={16} className="text-primary/70" />
              <span>{email}</span>
            </div>
          )}
          {currentLocation && (
            <div className="flex items-center gap-1.5">
              <MapPin size={16} className="text-accent/70" />
              <span>{currentLocation}</span>
            </div>
          )}
        </div>
      </div>

      {/* Completion Rate Badge */}
      <div className="flex flex-col items-center justify-center bg-background/60 backdrop-blur-sm border border-border/50 rounded-2xl p-4 min-w-[120px]">
        <span className="text-xs font-semibold text-foreground/50 uppercase tracking-wider">Strength</span>
        <span className="text-2xl font-bold text-primary mt-1">85%</span>
      </div>
    </div>
  );
}
