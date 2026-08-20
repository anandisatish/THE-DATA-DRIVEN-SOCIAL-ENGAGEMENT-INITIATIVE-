import React from 'react';
import {
  FlaskConical,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  TrendingUp,
  Award,
  Clock,
  Layers,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { SectionHeader } from '../common/SectionHeader';

export const StatisticalTestingPage: React.FC = () => {
  const { statisticalTests } = useData();

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title="Statistical Hypothesis Testing"
        subtitle="Task 6: Formal inferential statistics evaluating whether differences across content variables and performance cohorts are statistically meaningful."
        badge="Task 6"
      />

      {/* Overview Explanation */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-400 leading-relaxed space-y-2">
        <div className="flex items-center space-x-2 text-white font-bold text-sm">
          <FlaskConical className="w-4 h-4 text-cyan-400" />
          <span>Inferential Significance Framework ($\alpha = 0.05$)</span>
        </div>
        <p>
          Hypothesis testing confirms whether observed differences across groups (e.g. Hooks, Timings, High Performers) reflect true population patterns rather than random sampling noise. P-values below $\alpha = 0.05$ indicate rejection of the Null Hypothesis ($H_0$).
        </p>
      </div>

      {/* Tests Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {statisticalTests.map((test, idx) => (
          <div
            key={test.test_name}
            className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg shadow-slate-950/40 flex flex-col justify-between hover:border-slate-700 transition"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                  Test #{idx + 1}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold ${
                    test.significant
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {test.significant ? 'Significant (p < α)' : 'Not Significant'}
                </span>
              </div>

              <h3 className="text-base font-bold text-white mt-2">{test.test_name}</h3>

              <div className="mt-3 p-3.5 rounded-xl bg-slate-850 border border-slate-800 text-xs space-y-2">
                <div>
                  <span className="text-slate-500 font-medium">Hypothesis ($H_1$): </span>
                  <span className="text-slate-200">{test.hypothesis}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-medium">Variables: </span>
                  <span className="text-brand-300 font-mono">{test.variable_tested}</span>
                </div>
              </div>

              {/* Metric stats */}
              <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-[10px] text-slate-500 font-mono">{test.test_statistic_name}</div>
                  <div className="text-base font-black text-white font-mono mt-0.5">
                    {test.test_statistic_value.toFixed(2)}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-[10px] text-slate-500 font-mono">p-value</div>
                  <div className="text-base font-black text-emerald-400 font-mono mt-0.5">
                    {test.p_value < 0.0001 ? '< 0.0001' : test.p_value.toFixed(4)}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-[10px] text-slate-500 font-mono">Significance (α)</div>
                  <div className="text-base font-black text-slate-300 font-mono mt-0.5">
                    {test.alpha}
                  </div>
                </div>
              </div>

              {/* Conclusion & Implication */}
              <div className="mt-4 space-y-1.5 text-xs">
                <div className="flex items-center space-x-1.5 text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{test.conclusion}</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  {test.implication}
                </p>
              </div>
            </div>

            {test.degrees_of_freedom && (
              <div className="mt-4 pt-3 border-t border-slate-800/80 text-[10px] font-mono text-slate-500 flex justify-between">
                <span>Degrees of Freedom (df): {test.degrees_of_freedom}</span>
                <span>Scipy.stats / Statsmodels</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
