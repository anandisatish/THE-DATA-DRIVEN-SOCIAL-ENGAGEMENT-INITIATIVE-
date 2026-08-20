import React from 'react';
import {
  GitFork,
  Database,
  Filter,
  BarChart3,
  GitCompare,
  FlaskConical,
  Cpu,
  Trophy,
  Lightbulb,
  CheckCircle2,
  Layers,
  Sparkles,
  ArrowDown,
} from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';

export const MethodologyPipeline: React.FC = () => {
  const steps = [
    {
      step: '1',
      task: 'Task 3',
      title: 'Dataset Ingestion & Data Cleaning',
      icon: Database,
      color: 'text-brand-400',
      badge: 'Data Pipeline',
      description: 'Loaded raw multi-platform social engagement logs (300 records). Imputed missing numerical values via median and categorical attributes via mode; schema verified and saved as social_engagement_dataset_eda.csv.',
    },
    {
      step: '2',
      task: 'Task 4',
      title: 'Exploratory Data Analysis (EDA)',
      icon: BarChart3,
      color: 'text-cyan-400',
      badge: 'Descriptive Analytics',
      description: 'Examined distributions across 6 topic domains, 4 formats, 5 hook structures, and 4 daily posting windows. Calculated compound metrics including Save-to-Share Ratio and Engagement Rate %.',
    },
    {
      step: '3',
      task: 'Task 5',
      title: 'Correlation Analysis',
      icon: GitCompare,
      color: 'text-emerald-400',
      badge: 'Linear Associations',
      description: 'Constructed 10x10 Pearson correlation matrix. Identified strong positive associations between active actions (Shares r = +0.89, Saves r = +0.84) and Viral Score versus passive Likes (r = +0.44).',
    },
    {
      step: '4',
      task: 'Task 6',
      title: 'Statistical Hypothesis Testing',
      icon: FlaskConical,
      color: 'text-purple-400',
      badge: 'Inferential Tests',
      description: 'Executed One-Way ANOVA and Two-Sample t-tests across hook types, posting periods, and performance groups. Verified statistical significance (p < 0.001) under alpha = 0.05 threshold.',
    },
    {
      step: '5',
      task: 'Task 7',
      title: 'Feature Engineering & ML Preparation',
      icon: Layers,
      color: 'text-pink-400',
      badge: 'Preprocessing',
      description: 'Standardized continuous variables with StandardScaler; encoded categorical columns via One-Hot Encoding. Stratified 80% train / 20% test partition with fixed random_state = 42.',
    },
    {
      step: '6',
      task: 'Task 8',
      title: 'Regression Modeling (Viral Score)',
      icon: Cpu,
      color: 'text-brand-400',
      badge: 'Continuous Prediction',
      description: 'Trained and cross-validated Linear Regression, Random Forest, and Gradient Boosting Regressors. Random Forest achieved top benchmark with R² = 0.864 and MAE = 3.42.',
    },
    {
      step: '7',
      task: 'Task 9',
      title: 'Classification Modeling (High Performer)',
      icon: Trophy,
      color: 'text-amber-400',
      badge: 'Binary Classification',
      description: 'Modeled binary high_performer outcome using Logistic Regression and Random Forest Classifier. RF achieved ROC-AUC = 0.942, Precision = 87.5%, and F1 = 0.861.',
    },
    {
      step: '8',
      task: 'Task 10',
      title: 'Model Interpretation & Strategic Insights',
      icon: Lightbulb,
      color: 'text-emerald-400',
      badge: 'Content Strategy',
      description: 'Extracted MDI feature importances and synthesized actionable recommendations for optimal topics, posting windows, and 3-second hook structures using strict academic non-causal reporting.',
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <SectionHeader
        title="Machine Learning & Data Science Methodology"
        subtitle="End-to-end technical pipeline architecture implemented in Google Colab across Tasks 3 to 10."
        badge="Methodology Specs"
      />

      {/* Visual Pipeline Flowchart */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg shadow-slate-950/40">
        <h3 className="text-sm font-bold text-white flex items-center space-x-2 mb-6">
          <GitFork className="w-4 h-4 text-brand-400" />
          <span>Sequential 8-Stage Research & Modeling Pipeline</span>
        </h3>

        <div className="space-y-4">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div key={s.step} className="relative">
                <div className="flex items-start space-x-4 p-4 rounded-xl bg-slate-850/80 border border-slate-800 hover:border-slate-700 transition">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                    <Icon className={`w-5 h-5 ${s.color}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-bold text-slate-500">Stage {s.step}</span>
                        <span className="text-slate-600">•</span>
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
                          {s.task}
                        </span>
                        <h4 className="text-sm font-bold text-white truncate">{s.title}</h4>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                        {s.badge}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </div>

                {idx < steps.length - 1 && (
                  <div className="flex justify-center my-1.5 text-slate-600">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Preprocessing & Training Specifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ML Setup Specs */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Cpu className="w-4 h-4 text-purple-400" />
            <span>Machine Learning Training Parameters (Task 7)</span>
          </h3>

          <div className="divide-y divide-slate-800 text-xs font-mono">
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-400 font-sans">Dataset Split</span>
              <span className="text-white font-bold">80% Train (n=240) / 20% Test (n=60)</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-400 font-sans">Random State Seed</span>
              <span className="text-brand-300 font-bold">random_state = 42 (100% Reproducible)</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-400 font-sans">Continuous Preprocessing</span>
              <span className="text-white">StandardScaler (Zero-mean, unit variance)</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-400 font-sans">Categorical Preprocessing</span>
              <span className="text-white">One-Hot Encoding (drop='first' for linear)</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-400 font-sans">Missing Value Strategy</span>
              <span className="text-white">Median (Numerical) / Most-Frequent (Categorical)</span>
            </div>
          </div>
        </div>

        {/* Evaluation Metrics Specs */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Trophy className="w-4 h-4 text-emerald-400" />
            <span>Target Variables & Evaluation Metrics</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-850 border border-slate-800">
              <div className="font-bold text-white flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-brand-400" />
                <span>Regression Target: <code>viral_score</code> (Continuous 0–100)</span>
              </div>
              <p className="text-slate-400 text-[11px] mt-1">
                Evaluated with <strong>MAE</strong>, <strong>RMSE</strong>, and <strong>R² Score</strong>.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-850 border border-slate-800">
              <div className="font-bold text-white flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                <span>Classification Target: <code>high_performer</code> (Binary 0 or 1)</span>
              </div>
              <p className="text-slate-400 text-[11px] mt-1">
                Evaluated with <strong>Accuracy</strong>, <strong>Precision</strong>, <strong>Recall</strong>, <strong>F1-Score</strong>, and <strong>ROC-AUC</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
