import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatsCard({ 
  icon: Icon, 
  value, 
  label, 
  trend, 
  trendDirection = 'up', // 'up' | 'down' | 'none'
  variant = 'primary' // 'primary' | 'success' | 'warning' | 'info'
}) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return { bg: 'bg-emerald-500/10', text: 'text-emerald-500' };
      case 'warning':
        return { bg: 'bg-amber-500/10', text: 'text-amber-500' };
      case 'info':
        return { bg: 'bg-blue-500/10', text: 'text-blue-500' };
      default:
        return { bg: 'bg-primary/10', text: 'text-primary' };
    }
  };

  const styles = getVariantStyles();

  return (
    <div className="card-soft p-5 rounded-2xl bg-surface/50 border border-border/50 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        {Icon && (
          <div className={`h-10 w-10 rounded-full flex items-center justify-center ${styles.bg} ${styles.text}`}>
            <Icon size={18} />
          </div>
        )}
        {trend && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${
            trendDirection === 'up' ? 'text-emerald-500 bg-emerald-500/10' : 'text-destructive bg-destructive/10'
          }`}>
            {trendDirection === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-3xl font-display text-primary leading-none font-bold">{value}</p>
        <p className="text-sm text-foreground/60 mt-1.5 font-medium">{label}</p>
      </div>
    </div>
  );
}
