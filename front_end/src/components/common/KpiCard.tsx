import React from 'react';
import { LucideIcon } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  color?: 'brand' | 'emerald' | 'purple' | 'amber' | 'cyan' | 'rose';
  badge?: string;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  subtitle,
  change,
  changeType = 'positive',
  icon: Icon,
  color = 'brand',
  badge,
}) => {
  const colorMap = {
    brand: {
      bg: 'from-brand-500/10 to-transparent',
      border: 'border-brand-500/20',
      iconBg: 'bg-brand-500/20 text-brand-400',
      text: 'text-brand-400',
    },
    emerald: {
      bg: 'from-emerald-500/10 to-transparent',
      border: 'border-emerald-500/20',
      iconBg: 'bg-emerald-500/20 text-emerald-400',
      text: 'text-emerald-400',
    },
    purple: {
      bg: 'from-purple-500/10 to-transparent',
      border: 'border-purple-500/20',
      iconBg: 'bg-purple-500/20 text-purple-400',
      text: 'text-purple-400',
    },
    amber: {
      bg: 'from-amber-500/10 to-transparent',
      border: 'border-amber-500/20',
      iconBg: 'bg-amber-500/20 text-amber-400',
      text: 'text-amber-400',
    },
    cyan: {
      bg: 'from-cyan-500/10 to-transparent',
      border: 'border-cyan-500/20',
      iconBg: 'bg-cyan-500/20 text-cyan-400',
      text: 'text-cyan-400',
    },
    rose: {
      bg: 'from-rose-500/10 to-transparent',
      border: 'border-rose-500/20',
      iconBg: 'bg-rose-500/20 text-rose-400',
      text: 'text-rose-400',
    },
  };

  const scheme = colorMap[color] || colorMap.brand;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-b ${scheme.bg} bg-slate-900 border ${scheme.border} p-5 shadow-lg shadow-slate-950/40 hover:border-opacity-50 transition-all`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</span>
        <div className={`p-2.5 rounded-xl ${scheme.iconBg}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="mt-3 flex items-baseline justify-between">
        <div className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight font-mono">
          {value}
        </div>
        {badge && (
          <span className="text-[10px] font-semibold font-mono px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
            {badge}
          </span>
        )}
      </div>

      {(subtitle || change) && (
        <div className="mt-2 flex items-center justify-between text-xs">
          {subtitle && <span className="text-slate-500 truncate">{subtitle}</span>}
          {change && (
            <span
              className={`font-medium ${
                changeType === 'positive'
                  ? 'text-emerald-400'
                  : changeType === 'negative'
                  ? 'text-rose-400'
                  : 'text-slate-400'
              }`}
            >
              {change}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
