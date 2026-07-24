import React from 'react';
import { BellOff } from 'lucide-react';

export default function NotificationEmptyState({ title = "No notifications yet", message = "We'll let you know when there's an update." }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center card-soft rounded-2xl bg-surface/30 border border-border/40 max-w-lg mx-auto my-8 animate-fade-up">
      <div className="relative mb-6">
        <div className="absolute inset-0 rounded-full bg-primary/5 blur-xl scale-150" />
        <div className="relative h-16 w-16 rounded-full bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shadow-inner">
          <BellOff size={28} className="animate-bounce" style={{ animationDuration: '3s' }} />
        </div>
        <div className="absolute -bottom-1 -right-1 h-4.5 w-4.5 rounded-full bg-accent border-2 border-white flex items-center justify-center">
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
        </div>
      </div>
      
      <h3 className="font-display text-xl font-semibold text-foreground mb-2">
        {title}
      </h3>
      <p className="text-sm text-foreground/60 max-w-sm leading-relaxed">
        {message}
      </p>
    </div>
  );
}
