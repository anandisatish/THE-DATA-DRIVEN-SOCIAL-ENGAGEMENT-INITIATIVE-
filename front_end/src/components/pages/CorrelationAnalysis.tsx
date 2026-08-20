import React, { useMemo, useState } from 'react';
import {
  GitCompare,
  TrendingUp,
  TrendingDown,
  Info,
  ShieldAlert,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Layers,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { computeCorrelationMatrix } from '../../services/dataService';
import { SectionHeader } from '../common/SectionHeader';
import { ChartCard } from '../common/ChartCard';

export const CorrelationAnalysis: React.FC = () => {
  const { posts, correlationRankings } = useData();
  const [selectedCell, setSelectedCell] = useState<{ f1: string; f2: string; val: number } | null>(null);

  // Compute live correlation matrix from active posts
  const { matrix, fields } = useMemo(() => {
    return computeCorrelationMatrix(posts);
  }, [posts]);

  // Color helper for correlation values (-1 to +1)
  const getCorrColor = (val: number) => {
    if (val === 1) return 'bg-brand-600/90 text-white font-bold';
    if (val >= 0.75) return 'bg-emerald-600/80 text-white font-bold';
    if (val >= 0.50) return 'bg-emerald-500/50 text-emerald-100 font-semibold';
    if (val >= 0.25) return 'bg-emerald-500/20 text-emerald-300';
    if (val > 0) return 'bg-slate-800/60 text-slate-300';
    if (val === 0) return 'bg-slate-800 text-slate-400';
    if (val > -0.25) return 'bg-rose-500/20 text-rose-300';
    if (val > -0.50) return 'bg-rose-500/40 text-rose-200 font-semibold';
    return 'bg-rose-600/80 text-white font-bold';
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <SectionHeader
        title="Correlation Analysis Matrix"
        subtitle="Task 5: Pearson correlation coefficients (r) evaluating linear associations across 10 numerical content and engagement features."
        badge="Task 5"
      />

      {/* Academic Caution Banner */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-start space-x-3 text-xs">
        <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 shrink-0">
          <ShieldAlert className="w-4 h-4" />
        </div>
        <div>
          <span className="font-bold text-amber-300">Methodological Note on Correlation vs. Causation:</span>
          <p className="text-slate-400 mt-0.5 leading-relaxed">
            High positive correlation coefficients (e.g., Shares $r \approx 0.89$, Saves $r \approx 0.84$) indicate strong co-directional association in this dataset, not necessarily a direct unilateral cause. All findings represent observed statistical associations under controlled experimental observation.
          </p>
        </div>
      </div>

      {/* Heatmap Grid & Detail Card */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Correlation Heatmap Table */}
        <div className="xl:col-span-2 rounded-2xl bg-slate-900 border border-slate-800 p-5 shadow-lg shadow-slate-950/40 overflow-x-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2 text-sm font-bold text-white">
              <Layers className="w-4 h-4 text-brand-400" />
              <span>Pearson Correlation Heatmap ($r$)</span>
            </div>
            <span className="text-[11px] text-slate-500">Click any cell to inspect relationship</span>
          </div>

          <table className="w-full text-[11px] border-collapse">
            <thead>
              <tr>
                <th className="p-2 text-left text-slate-400 font-semibold sticky left-0 bg-slate-900 z-10">
                  Feature
                </th>
                {fields.map(f => (
                  <th key={f.key} className="p-2 text-center text-slate-300 font-medium font-mono whitespace-nowrap">
                    {f.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fields.map(row => (
                <tr key={row.key} className="border-t border-slate-800/60">
                  <td className="p-2 font-semibold text-slate-300 whitespace-nowrap sticky left-0 bg-slate-900 z-10 border-r border-slate-800/80">
                    {row.label}
                  </td>
                  {fields.map(col => {
                    const val = matrix[row.key]?.[col.key] ?? 0;
                    const isSelected =
                      selectedCell &&
                      ((selectedCell.f1 === row.label && selectedCell.f2 === col.label) ||
                        (selectedCell.f1 === col.label && selectedCell.f2 === row.label));

                    return (
                      <td
                        key={col.key}
                        onClick={() => setSelectedCell({ f1: row.label, f2: col.label, val })}
                        className={`p-2 text-center cursor-pointer transition-all ${getCorrColor(
                          val
                        )} ${isSelected ? 'ring-2 ring-white z-20 scale-105' : 'hover:opacity-80'}`}
                        title={`${row.label} vs ${col.label}: r = ${val}`}
                      >
                        <span className="font-mono">{val.toFixed(2)}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>

          {/* Heatmap Legend */}
          <div className="mt-4 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400">
            <div className="flex items-center space-x-2">
              <span>Negative (-1.0)</span>
              <div className="flex h-3 w-28 rounded overflow-hidden">
                <div className="w-1/4 bg-rose-600" />
                <div className="w-1/4 bg-rose-400/40" />
                <div className="w-1/4 bg-emerald-400/40" />
                <div className="w-1/4 bg-emerald-600" />
              </div>
              <span>Positive (+1.0)</span>
            </div>
            <span>Dataset sample: n = {posts.length} records</span>
          </div>
        </div>

        {/* Selected Cell Inspector */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 shadow-lg shadow-slate-950/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-brand-400 mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Feature Relationship Inspector</span>
            </div>

            {selectedCell ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-850 border border-slate-800">
                  <div className="text-xs text-slate-400">Inspecting Pair:</div>
                  <div className="text-sm font-bold text-white mt-1">
                    {selectedCell.f1} <span className="text-slate-500 font-normal">↔</span> {selectedCell.f2}
                  </div>
                  <div className="mt-3 flex items-baseline space-x-2">
                    <span className="text-3xl font-black font-mono text-brand-400">
                      r = {selectedCell.val.toFixed(2)}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        selectedCell.val > 0.6
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : selectedCell.val > 0.3
                          ? 'bg-brand-500/20 text-brand-400'
                          : selectedCell.val < -0.2
                          ? 'bg-rose-500/20 text-rose-400'
                          : 'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {Math.abs(selectedCell.val) >= 0.7
                        ? 'Strong Correlation'
                        : Math.abs(selectedCell.val) >= 0.4
                        ? 'Moderate Correlation'
                        : Math.abs(selectedCell.val) >= 0.2
                        ? 'Weak Correlation'
                        : 'Negligible Linear Correlation'}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-slate-400 leading-relaxed space-y-2">
                  <p>
                    <strong className="text-slate-200">Coefficient of Determination ($r^2$):</strong>{' '}
                    <span className="font-mono text-brand-300">
                      {(selectedCell.val * selectedCell.val * 100).toFixed(1)}%
                    </span>{' '}
                    of variance in {selectedCell.f1} is linearly shared with {selectedCell.f2}.
                  </p>
                  <p>
                    {selectedCell.val > 0
                      ? `As ${selectedCell.f1} increases, ${selectedCell.f2} tends to increase proportionately in this sample.`
                      : selectedCell.val < 0
                      ? `As ${selectedCell.f1} increases, ${selectedCell.f2} shows a slight downward trajectory.`
                      : `No observable linear trend detected between these variables.`}
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-slate-500 space-y-2 border border-dashed border-slate-800 rounded-xl">
                <Info className="w-8 h-8 mx-auto text-slate-600" />
                <p className="text-xs">Click on any heatmap intersection cell to view statistical breakdown and r² explained variance.</p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-[11px] text-slate-500 font-mono">
            Pearson r formula: r = Σ((x - x̄)(y - ȳ)) / [sqrt(Σ(x - x̄)²) * sqrt(Σ(y - ȳ)²)]
          </div>
        </div>
      </div>

      {/* Strongest Relationships Ranking Section */}
      <div>
        <h3 className="text-base font-bold text-white mb-4 flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
          <span>Strongest Relationships with Viral Performance ($r$ with Viral Score)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {correlationRankings.map((rank, idx) => (
            <div
              key={rank.metric}
              className="rounded-2xl bg-slate-900 border border-slate-800 p-5 shadow-md hover:border-slate-700 transition"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center text-[10px] font-mono font-bold">
                    #{idx + 1}
                  </span>
                  <h4 className="text-sm font-bold text-white">{rank.metric}</h4>
                </div>
                <div
                  className={`flex items-center space-x-1 px-2 py-0.5 rounded-full text-xs font-mono font-bold ${
                    rank.direction === 'positive'
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-rose-500/20 text-rose-400'
                  }`}
                >
                  {rank.direction === 'positive' ? (
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  )}
                  <span>{rank.correlationWithViralScore > 0 ? `+${rank.correlationWithViralScore}` : rank.correlationWithViralScore}</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                {rank.description}
              </p>

              <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                <span className="text-slate-500">Strength:</span>
                <span
                  className={`font-semibold ${
                    rank.strength === 'Strong'
                      ? 'text-emerald-400'
                      : rank.strength === 'Moderate'
                      ? 'text-brand-400'
                      : 'text-slate-400'
                  }`}
                >
                  {rank.strength} Association
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
