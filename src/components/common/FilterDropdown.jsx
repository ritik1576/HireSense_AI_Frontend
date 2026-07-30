import React from 'react';

export default function FilterDropdown({ 
  value, 
  onChange, 
  options = [], 
  placeholder = 'Select option',
  className = ''
}) {
  return (
    <div className={`relative w-full lg:w-auto ${className}`}>
      <select 
        value={value}
        onChange={onChange}
        className="w-full bg-surface-strong/30 border border-border/50 rounded-xl pl-4 pr-10 py-2.5 text-sm focus:outline-none focus:border-primary appearance-none text-foreground font-medium cursor-pointer"
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-foreground/60">
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
