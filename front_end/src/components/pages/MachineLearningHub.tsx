import React, { useState } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  Legend,
  Cell,
} from 'recharts';
import {
  Cpu,
  Trophy,
  CheckCircle2,
  Sliders,
  TrendingUp,
  Activity,
  Layers,
  HelpCircle,
  Award,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { SectionHeader } from '../common/SectionHeader';
import { ChartCard } from '../common/ChartCard';

export const MachineLearningHub: React.FC = () => {
  const {
    regressionResults,
    classificationResults,
    actualVsPredicted,
    confusionMatrix,
    rocCurve,
    classificationReport,
  } = useData();

  const [activeTab, setActiveTab] = useState<'regression' | 'classification'>('regression');

  // Find best models
  const bestRegression = regressionResults.find(r => r.is_best) || regressionResults[0];
  const bestClassification = classificationResults.find(c => c.is_best) || classificationResults[0];

  // Tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-xl text-xs space-y-1">
          {label && <div className="font-bold text-white">{label}</div>}
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color || entry.fill }} />
              <span className="text-slate-400">{entry.name}:</span>
              <span className="font-mono font-bold text-white">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title="Machine Learning Models Hub"
        subtitle="Tasks 8 & 9: Evaluation and diagnostic analysis of Regression and Classification models trained in Google Colab on 80/20 train-test splits."
        badge="Tasks 8 & 9"
        action={
          <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setActiveTab('regression')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'regression'
                  ? 'bg-brand-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Task 8: Regression (Viral Score)
            </button>
            <button
              onClick={() => setActiveTab('classification')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'classification'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Task 9: Classification (High Performer)
            </button>
          </div>
        }
      />

      {/* ==================================================== */}
      {/* SECTION A: REGRESSION MODELING */}
      {/* ==================================================== */}
      {activeTab === 'regression' && (
        <div className="space-y-6">
          {/* Best Model Banner */}
          {bestRegression && (
            <div className="p-5 rounded-2xl bg-gradient-to-r from-brand-950/60 via-slate-900 to-slate-900 border border-brand-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center space-x-3.5">
                <div className="p-3 rounded-xl bg-brand-500/20 text-brand-400">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
                      Best Performing Regression Model
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300 font-mono text-[10px] font-bold">
                      Winner
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mt-0.5">{bestRegression.model_name}</h3>
                  <p className="text-xs text-slate-400 mt-1">{bestRegression.notes}</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 bg-slate-950/60 px-5 py-3 rounded-xl border border-slate-800">
                <div className="text-center">
                  <div className="text-[10px] text-slate-500 uppercase font-mono">R² Score</div>
                  <div className="text-xl font-black text-emerald-400 font-mono">{bestRegression.r2}</div>
                </div>
                <div className="text-center border-l border-slate-800 pl-6">
                  <div className="text-[10px] text-slate-500 uppercase font-mono">MAE</div>
                  <div className="text-xl font-black text-brand-400 font-mono">{bestRegression.mae}</div>
                </div>
                <div className="text-center border-l border-slate-800 pl-6">
                  <div className="text-[10px] text-slate-500 uppercase font-mono">RMSE</div>
                  <div className="text-xl font-black text-cyan-400 font-mono">{bestRegression.rmse}</div>
                </div>
              </div>
            </div>
          )}

          {/* Model Comparison Table */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 shadow-lg shadow-slate-950/40">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-brand-400" />
                <span>Regression Benchmark Evaluation (Test Set, $n=60$)</span>
              </h3>
              <span className="text-xs text-slate-500 font-mono">Target: viral_score</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                    <th className="pb-3 text-left font-semibold">Model Architecture</th>
                    <th className="pb-3 text-center font-semibold">MAE (Mean Abs Error)</th>
                    <th className="pb-3 text-center font-semibold">RMSE (Root Mean Sq Error)</th>
                    <th className="pb-3 text-center font-semibold">R² Score (Variance Explained)</th>
                    <th className="pb-3 text-right font-semibold">Status / Takeaway</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {regressionResults.map((m, idx) => (
                    <tr key={m.model_name} className={`hover:bg-slate-850/60 transition ${m.is_best ? 'bg-brand-500/5' : ''}`}>
                      <td className="py-3.5 text-left font-sans font-bold text-white flex items-center space-x-2">
                        {m.is_best && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                        <span>{m.model_name}</span>
                      </td>
                      <td className="py-3.5 text-center text-slate-300">{m.mae}</td>
                      <td className="py-3.5 text-center text-slate-300">{m.rmse}</td>
                      <td className="py-3.5 text-center">
                        <span className={`px-2 py-0.5 rounded font-bold ${m.is_best ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-300'}`}>
                          {m.r2}
                        </span>
                      </td>
                      <td className="py-3.5 text-right font-sans text-slate-400 text-[11px]">{m.notes || (m.is_best ? 'Top Model' : 'Evaluated')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Diagnostic Charts: Actual vs Predicted & Residuals */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Actual vs Predicted Scatter */}
            <ChartCard
              title="Actual vs. Predicted Viral Score"
              subtitle="Random Forest test set performance against ideal 1:1 parity line"
              icon={TrendingUp}
              badge="Evaluation"
            >
              <ResponsiveContainer width="100%" height={260}>
                <ScatterChart margin={{ top: 15, right: 15, left: -20, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis type="number" dataKey="actual" name="Actual Viral Score" stroke="#64748b" domain={[10, 100]} tick={{ fontSize: 10 }} />
                  <YAxis type="number" dataKey="predicted" name="Predicted Viral Score" stroke="#64748b" domain={[10, 100]} tick={{ fontSize: 10 }} />
                  <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
                  <Scatter name="Test Predictions" data={actualVsPredicted} fill="#0c8ee9">
                    {actualVsPredicted.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={Math.abs(entry.residual) < 3 ? '#10b981' : '#0c8ee9'} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
              <div className="text-[11px] text-slate-500 text-center mt-1 font-mono">
                Green points indicate low residual error (|error| &lt; 3.0 pts)
              </div>
            </ChartCard>

            {/* Residual Plot */}
            <ChartCard
              title="Residual Error Distribution Plot"
              subtitle="Residual = (Actual - Predicted) demonstrating homoscedastic error distribution"
              icon={Activity}
              badge="Diagnostics"
            >
              <ResponsiveContainer width="100%" height={260}>
                <ScatterChart margin={{ top: 15, right: 15, left: -20, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis type="number" dataKey="predicted" name="Predicted Viral Score" stroke="#64748b" domain={[10, 100]} tick={{ fontSize: 10 }} />
                  <YAxis type="number" dataKey="residual" name="Residual Error" stroke="#64748b" domain={[-10, 10]} tick={{ fontSize: 10 }} />
                  <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
                  <Scatter name="Residuals" data={actualVsPredicted} fill="#a855f7" />
                </ScatterChart>
              </ResponsiveContainer>
              <div className="text-[11px] text-slate-500 text-center mt-1 font-mono">
                Residuals clustered tightly around zero confirms linear unbiased predictions
              </div>
            </ChartCard>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* SECTION B: CLASSIFICATION MODELING */}
      {/* ==================================================== */}
      {activeTab === 'classification' && (
        <div className="space-y-6">
          {/* Best Classification Banner */}
          {bestClassification && (
            <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-950/60 via-slate-900 to-slate-900 border border-purple-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center space-x-3.5">
                <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-400">
                      Best Classification Model
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold">
                      Winner
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mt-0.5">{bestClassification.model_name}</h3>
                  <p className="text-xs text-slate-400 mt-1">{bestClassification.notes}</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 bg-slate-950/60 px-5 py-3 rounded-xl border border-slate-800">
                <div className="text-center">
                  <div className="text-[10px] text-slate-500 uppercase font-mono">ROC-AUC</div>
                  <div className="text-xl font-black text-emerald-400 font-mono">{bestClassification.roc_auc}</div>
                </div>
                <div className="text-center border-l border-slate-800 pl-6">
                  <div className="text-[10px] text-slate-500 uppercase font-mono">F1-Score</div>
                  <div className="text-xl font-black text-purple-400 font-mono">{bestClassification.f1_score}</div>
                </div>
                <div className="text-center border-l border-slate-800 pl-6">
                  <div className="text-[10px] text-slate-500 uppercase font-mono">Accuracy</div>
                  <div className="text-xl font-black text-cyan-400 font-mono">{(bestClassification.accuracy * 100).toFixed(1)}%</div>
                </div>
              </div>
            </div>
          )}

          {/* Classification Comparison Table */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 shadow-lg shadow-slate-950/40">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-purple-400" />
                <span>Classification Benchmark Metrics (Test Set, $n=60$)</span>
              </h3>
              <span className="text-xs text-slate-500 font-mono">Target: high_performer (0 or 1)</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                    <th className="pb-3 text-left font-semibold">Classification Model</th>
                    <th className="pb-3 text-center font-semibold">Accuracy</th>
                    <th className="pb-3 text-center font-semibold">Precision</th>
                    <th className="pb-3 text-center font-semibold">Recall</th>
                    <th className="pb-3 text-center font-semibold">F1-Score</th>
                    <th className="pb-3 text-center font-semibold">ROC-AUC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {classificationResults.map((m) => (
                    <tr key={m.model_name} className={`hover:bg-slate-850/60 transition ${m.is_best ? 'bg-purple-500/5' : ''}`}>
                      <td className="py-3.5 text-left font-sans font-bold text-white flex items-center space-x-2">
                        {m.is_best && <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />}
                        <span>{m.model_name}</span>
                      </td>
                      <td className="py-3.5 text-center text-slate-300">{(m.accuracy * 100).toFixed(1)}%</td>
                      <td className="py-3.5 text-center text-slate-300">{(m.precision * 100).toFixed(1)}%</td>
                      <td className="py-3.5 text-center text-slate-300">{(m.recall * 100).toFixed(1)}%</td>
                      <td className="py-3.5 text-center font-bold text-purple-400">{m.f1_score}</td>
                      <td className="py-3.5 text-center">
                        <span className={`px-2 py-0.5 rounded font-bold ${m.is_best ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-300'}`}>
                          {m.roc_auc}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Classification Diagnostics: Confusion Matrix & ROC Curve */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Confusion Matrix Card */}
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 shadow-lg shadow-slate-950/40">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Layers className="w-4 h-4 text-purple-400" />
                  <h3 className="text-sm font-bold text-white">Confusion Matrix (Random Forest Test Set)</h3>
                </div>
                <span className="text-[11px] font-mono text-slate-500">n = 60 Samples</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                {/* True Negative */}
                <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-center">
                  <div className="text-[10px] uppercase tracking-wider font-semibold text-emerald-400">
                    True Negatives (TN)
                  </div>
                  <div className="text-3xl font-black font-mono text-white mt-1">{confusionMatrix.tn}</div>
                  <div className="text-[11px] text-slate-400 mt-1">Normal correctly identified</div>
                </div>

                {/* False Positive */}
                <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30 text-center">
                  <div className="text-[10px] uppercase tracking-wider font-semibold text-rose-400">
                    False Positives (FP)
                  </div>
                  <div className="text-3xl font-black font-mono text-white mt-1">{confusionMatrix.fp}</div>
                  <div className="text-[11px] text-slate-400 mt-1">Type I Error (Normal classified High)</div>
                </div>

                {/* False Negative */}
                <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 text-center">
                  <div className="text-[10px] uppercase tracking-wider font-semibold text-amber-400">
                    False Negatives (FN)
                  </div>
                  <div className="text-3xl font-black font-mono text-white mt-1">{confusionMatrix.fn}</div>
                  <div className="text-[11px] text-slate-400 mt-1">Type II Error (Missed High Performer)</div>
                </div>

                {/* True Positive */}
                <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 text-center">
                  <div className="text-[10px] uppercase tracking-wider font-semibold text-purple-400">
                    True Positives (TP)
                  </div>
                  <div className="text-3xl font-black font-mono text-white mt-1">{confusionMatrix.tp}</div>
                  <div className="text-[11px] text-slate-400 mt-1">High Performer accurately detected</div>
                </div>
              </div>

              {/* Classification Report Summary */}
              <div className="mt-5 pt-4 border-t border-slate-800">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Scikit-Learn Classification Report
                </div>
                <div className="divide-y divide-slate-800/80 text-xs font-mono">
                  {classificationReport.map(r => (
                    <div key={r.className} className="py-1.5 flex items-center justify-between">
                      <span className="font-sans text-slate-300">{r.className}</span>
                      <div className="flex space-x-4 text-slate-400">
                        <span>Prec: <strong className="text-white">{r.precision}</strong></span>
                        <span>Rec: <strong className="text-white">{r.recall}</strong></span>
                        <span>F1: <strong className="text-purple-400">{r.f1_score}</strong></span>
                        <span>Supp: {r.support}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ROC Curve Chart */}
            <ChartCard
              title="Receiver Operating Characteristic (ROC Curve)"
              subtitle="Random Forest Classifier ROC curve (AUC = 0.942)"
              icon={Activity}
              badge="AUC: 0.942"
            >
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={rocCurve} margin={{ top: 15, right: 15, left: -20, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="fpr" stroke="#64748b" tick={{ fontSize: 10 }} label={{ value: 'False Positive Rate (1 - Specificity)', position: 'insideBottom', offset: -5, fill: '#64748b', fontSize: 10 }} />
                  <YAxis dataKey="tpr" stroke="#64748b" tick={{ fontSize: 10 }} domain={[0, 1]} label={{ value: 'True Positive Rate (Sensitivity)', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 10 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="tpr" name="ROC Curve (RF)" stroke="#a855f7" strokeWidth={3} dot={{ r: 4, fill: '#a855f7' }} />
                </LineChart>
              </ResponsiveContainer>
              <div className="text-[11px] text-slate-500 text-center mt-1 font-mono">
                AUC of 0.942 denotes near-optimal discriminatory power on high vs normal content
              </div>
            </ChartCard>
          </div>
        </div>
      )}
    </div>
  );
};
