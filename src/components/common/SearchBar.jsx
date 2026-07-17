import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ 
  value, 
  onChange, 
  placeholder = 'Search...', 
  onClear,
  className = ''
}) {
  return (
    <div className={`relative flex-1 w-full ${className}`}>
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/40" size={18} />
      <input 
        type="text" 
        placeholder={placeholder} 
        className="w-full bg-surface-strong/30 border border-border/50 rounded-xl pl-11 pr-10 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors text-foreground placeholder-foreground/45"
        value={value}
        onChange={onChange}
      />
      {value && onClear && (
        <button 
          onClick={onClear}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground transition-colors p-0.5 rounded-full hover:bg-surface-strong"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
