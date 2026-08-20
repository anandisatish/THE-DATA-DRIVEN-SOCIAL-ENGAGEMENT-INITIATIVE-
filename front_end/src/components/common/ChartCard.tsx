import React, { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  badge?: string;
  action?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export const ChartCard: React.FC<ChartCardProps> = ({
  title,
  subtitle,
  icon: Icon,
  badge,
  action,
  children,
  footer,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col rounded-2xl bg-slate-900 border border-slate-800 p-5 shadow-lg shadow-slate-950/40 hover:border-slate-700/80 transition-all ${className}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3">
          {Icon && (
            <div className="p-2 rounded-xl bg-slate-800 text-brand-400 border border-slate-700/60 mt-0.5">
              <Icon className="w-4 h-4" />
            </div>
          )}
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-bold text-white tracking-tight">{title}</h3>
              {badge && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  {badge}
                </span>
              )}
            </div>
            {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>

      <div className="flex-1 min-h-[260px] w-full">{children}</div>

      {footer && (
        <div className="mt-4 pt-3 border-t border-slate-800/80 text-xs text-slate-400">
          {footer}
        </div>
      )}
    </div>
  );
};
