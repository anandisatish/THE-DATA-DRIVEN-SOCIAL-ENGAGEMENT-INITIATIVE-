import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import {
  Sliders,
  Sparkles,
  Info,
  HelpCircle,
  CheckCircle2,
  TrendingUp,
  Cpu,
  Layers,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { SectionHeader } from '../common/SectionHeader';
import { ChartCard } from '../common/ChartCard';

export const FeatureImportancePage: React.FC = () => {
  const { regressionFeatureImportance, classificationFeatureImportance } = useData();
  const [activeModelType, setActiveModelType] = useState<'regression' | 'classification'>('regression');

  const currentFeatures =
    activeModelType === 'regression' ? regressionFeatureImportance : classificationFeatureImportance;

  const categoryColors: Record<string, string> = {
    audience: '#38bdf8', // Cyan/Sky for Relatability & Problem Awareness
    hook: '#f59e0b',     // Amber for Hooks
    cta: '#ec4899',      // Pink for CTAs
    content: '#a855f7',  // Purple for Topic & Format
    temporal: '#10b981', // Emerald for Timing & Day
    engagement: '#06b6d4', // Cyan for Engagement
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-xl text-xs space-y-1">
          <div className="font-bold text-white">{data.feature}</div>
          <div className="flex items-center space-x-2 text-slate-400">
            <span>Importance:</span>
            <span className="font-mono font-bold text-brand-400">{(data.importance * 100).toFixed(1)}%</span>
          </div>
          <div className="text-[11px] text-slate-500 capitalize">Category: {data.category}</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title="Random Forest Feature Importance Analysis"
        subtitle="Gini Impurity & MDI (Mean Decrease in Impurity) feature attribution identifying top drivers for Virality and High-Performer Classification."
        badge="Tasks 8 & 9"
        action={
          <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setActiveModelType('regression')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeModelType === 'regression'
                  ? 'bg-brand-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Regression (Viral Score)
            </button>
            <button
              onClick={() => setActiveModelType('classification')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeModelType === 'classification'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Classification (High Performer)
            </button>
          </div>
        }
      />

      {/* Main Chart and Explanation Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Horizontal Bar Chart (Top Features) */}
        <div className="lg:col-span-2 rounded-2xl bg-slate-900 border border-slate-800 p-5 shadow-lg shadow-slate-950/40">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-brand-400" />
                <span>
                  Top Features — {activeModelType === 'regression' ? 'Viral Score Regressor' : 'High Performer Classifier'}
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Relative normalized importance weights summing to 1.0
              </p>
            </div>

            {/* Category Badges */}
            <div className="hidden sm:flex items-center space-x-2 text-[10px]">
              <span className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-[#38bdf8]" /><span>Audience</span></span>
              <span className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-[#f59e0b]" /><span>Hook</span></span>
              <span className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-[#ec4899]" /><span>CTA</span></span>
              <span className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-[#a855f7]" /><span>Content</span></span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={380}>
            <BarChart
              data={[...currentFeatures].reverse()}
              layout="vertical"
              margin={{ top: 10, right: 30, left: 70, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
              <XAxis
                type="number"
                stroke="#64748b"
                tick={{ fontSize: 10 }}
                domain={[0, 0.35]}
                tickFormatter={v => `${(v * 100).toFixed(0)}%`}
              />
              <YAxis
                type="category"
                dataKey="feature"
                stroke="#64748b"
                tick={{ fontSize: 11, fill: '#cbd5e1' }}
                width={130}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="importance" name="Importance" radius={[0, 6, 6, 0]}>
                {[...currentFeatures].reverse().map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={categoryColors[entry.category] || '#0c8ee9'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Feature Explanations Panel */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 shadow-lg shadow-slate-950/40 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-brand-400 mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Feature Interpretation Insights</span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-850 border border-slate-800">
                <div className="font-bold text-white flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>1. Audience Resonance Dominates</span>
                </div>
                <p className="text-slate-400 mt-1 leading-relaxed text-[11px]">
                  <strong>Relatability Score</strong> (~28.5%) and <strong>Problem Awareness Score</strong> (~14.4%) account for over 42% of total predictive power in the Random Forest model.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-850 border border-slate-800">
                <div className="font-bold text-white flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>2. The 3-Second Hook Lever</span>
                </div>
                <p className="text-slate-400 mt-1 leading-relaxed text-[11px]">
                  The <strong>Relatable Pain Point Hook</strong> (~18.2%) is the highest-weighted categorical feature, creating an immediate psychological hook preventing early drop-off.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-850 border border-slate-800">
                <div className="font-bold text-white flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-pink-400" />
                  <span>3. Action-Driven CTAs</span>
                </div>
                <p className="text-slate-400 mt-1 leading-relaxed text-[11px]">
                  Explicit prompts to <strong>Save for Later</strong> and <strong>Share with a Friend</strong> significantly outweigh generic follow prompts in predicting high performer classifications.
                </p>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400">
            <strong>Model Note:</strong> Linear Regression coefficients represent additive unit slopes, whereas Random Forest MDI weights capture non-linear feature interactions.
          </div>
        </div>
      </div>
    </div>
  );
};
