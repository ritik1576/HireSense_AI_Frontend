import React from 'react';

export default function LoadingSpinner({ 
  size = 'md', 
  color = 'text-primary' 
}) {
  const getSizeClass = () => {
    switch (size) {
      case 'sm':
        return 'h-6 w-6 border-2';
      case 'lg':
        return 'h-12 w-12 border-4';
      default:
        return 'h-8 w-8 border-3';
    }
  };

  return (
    <div className="flex items-center justify-center py-8">
      <div className={`animate-spin rounded-full border-t-transparent border-current ${color} ${getSizeClass()}`} />
    </div>
  );
}
