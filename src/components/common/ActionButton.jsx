import React from 'react';
import { Loader2 } from 'lucide-react';

export default function ActionButton({ 
  children, 
  onClick, 
  type = 'button', 
  variant = 'primary', // 'primary' | 'outline' | 'ghost' | 'destructive'
  size = 'md', // 'sm' | 'md' | 'lg'
  disabled = false, 
  loading = false,
  icon: Icon,
  className = ''
}) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'outline':
        return 'btn-outline bg-surface-strong/30 border-border hover:border-primary text-foreground';
      case 'ghost':
        return 'bg-transparent hover:bg-surface-strong/50 text-foreground/80 hover:text-foreground';
      case 'destructive':
        return 'bg-destructive/10 text-destructive border border-destructive/20 hover:bg-destructive/20';
      default:
        return 'btn-primary text-primary-foreground';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 text-xs rounded-lg';
      case 'lg':
        return 'px-6 py-3.5 text-base rounded-full';
      default:
        return 'px-4 py-2.5 text-sm rounded-xl';
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center font-medium transition-all shadow-sm duration-200 disabled:opacity-50 disabled:cursor-not-allowed gap-2 ${getVariantStyles()} ${getSizeStyles()} ${className}`}
    >
      {loading ? (
        <Loader2 size={16} className="animate-spin text-current" />
      ) : (
        Icon && <Icon size={16} className="text-current" />
      )}
      {children}
    </button>
  );
}
