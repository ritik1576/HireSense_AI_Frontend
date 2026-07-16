import React from 'react';

export default function PageContainer({ children, className = '' }) {
  return (
    <div className={`p-4 md:p-8 space-y-6 md:space-y-8 max-w-[1600px] mx-auto pb-20 fade-up ${className}`}>
      {children}
    </div>
  );
}
