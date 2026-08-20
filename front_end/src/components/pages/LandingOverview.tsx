import React from 'react';
import {
  TrendingUp,
  Award,
  Flame,
  Zap,
  BarChart3,
  GitFork,
  Cpu,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Share2,
  Bookmark,
  ShieldCheck,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { KpiCard } from '../common/KpiCard';
import { NavPage } from '../layout/Sidebar';
import { DataStatusBanner } from '../layout/DataStatusBanner';

interface LandingOverviewProps {
  setActivePage: (page: NavPage) => void;
  onOpenUpload: () => void;
}

export const LandingOverview: React.FC<LandingOverviewProps> = ({
  setActivePage,
  onOpenUpload,
}) => {
  const { kpis, regressionResults, classificationResults, posts } = useData();

  const bestRegression = regressionResults.find(r => r.is_best) || regressionResults[0];
  const bestClassification = classificationResults.find(c => c.is_best) || classificationResults[0];

  return (
    <div className="space-y-8 animate-fade-in">
      <DataStatusBanner onOpenUpload={onOpenUpload} />

      {/* Hero Section */}
      <div className="overview-hero relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-850 to-brand-950/40 border border-slate-800 p-6 sm:p-8 lg:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Student Data Science & ML Project</span>
          </div>

          <h1 className="overview-banner-title text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            The Data-Driven Social Engagement Initiative
          </h1>

          <p className="overview-banner-lead text-base sm:text-lg font-medium mt-3 leading-relaxed">
            Using analytics and machine learning to understand what drives social-media engagement and viral performance.
          </p>

          <p className="overview-banner-description text-xs sm:text-sm mt-2 leading-relaxed">
            A comprehensive investigation decoding the statistical foundations of relatability, viewer retention, and viral distribution across 300 multi-format social content logs. Completed in Google Colab (Tasks 3–10).
          </p>

          {/* Quick CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActivePage('analytics')}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm shadow-lg shadow-brand-600/30 transition transform hover:-translate-y-0.5"
            >
              <BarChart3 className="w-4 h-4" />
              <span>Explore Analytics</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActivePage('simulator')}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-slate-700 transition"
            >
              <Cpu className="w-4 h-4 text-brand-400" />
              <span>View ML Models</span>
            </button>

            <button
              onClick={() => setActivePage('analytics')}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm border border-slate-800 transition"
            >
              <GitFork className="w-4 h-4" />
              <span>10-Step Pipeline</span>
            </button>
          </div>

          {/* Status Pills */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center space-x-2 text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Project Status:</span>
              <strong className="text-emerald-400 font-mono">Completed Analysis</strong>
            </div>
            <div className="hidden sm:block text-slate-700">•</div>
            <div className="flex items-center space-x-2 text-slate-400">
              <span>Environment:</span>
              <span className="font-mono text-slate-300">Google Colab (Python 3.10)</span>
            </div>
            <div className="hidden sm:block text-slate-700">•</div>
            <div className="flex items-center space-x-2 text-slate-400">
              <span>Dataset Split:</span>
              <span className="font-mono text-slate-300">80% Train / 20% Test</span>
            </div>
          </div>
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KpiCard
          title="Total Content Pieces"
          value={kpis.totalVideos.toLocaleString()}
          subtitle="Cleaned EDA Dataset"
          icon={TrendingUp}
          color="brand"
          badge="Task 3 & 4"
        />
        <KpiCard
          title="Avg Engagement Rate"
          value={`${kpis.avgEngagementRate}%`}
          subtitle="Likes + Comments + Shares + Saves / Views"
          icon={Zap}
          color="cyan"
          badge="EDA"
        />
        <KpiCard
          title="Avg Viral Score"
          value={kpis.avgViralScore}
          subtitle="Weighted Virality Index (0-100)"
          icon={Flame}
          color="rose"
          badge="Target"
        />
        <KpiCard
          title="High Performer Rate"
          value={`${kpis.highPerformerRate}%`}
          subtitle={`${kpis.highPerformerCount} High Virality Videos`}
          icon={Award}
          color="emerald"
          badge="Binary Clf"
        />
        <KpiCard
          title="Best Model (R²)"
          value={bestRegression ? `R² = ${bestRegression.r2}` : 'R² = 0.864'}
          subtitle={bestRegression ? bestRegression.model_name : 'Random Forest'}
          icon={ShieldCheck}
          color="rose"
          badge="Task 8"
        />
      </div>

      {/* Quick Project Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Module 1 Card */}
        <div
          onClick={() => setActivePage('analytics')}
          className="group cursor-pointer rounded-2xl bg-slate-900 border border-slate-800 p-6 hover:border-brand-500/50 hover:bg-slate-850 transition shadow-lg"
        >
          <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center mb-4 group-hover:scale-105 transition">
            <BarChart3 className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white group-hover:text-brand-400 transition flex items-center justify-between">
            <span>Exploratory Data Analysis</span>
            <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-transform group-hover:translate-x-1" />
          </h3>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Multi-dimensional analysis across 6 topics, 5 hook types, 4 formats, and posting windows with real-time interactive filters.
          </p>
          <div className="mt-4 flex items-center space-x-2 text-[11px] font-mono text-brand-400">
            <span>7 Interactive Charts</span>
            <span>•</span>
            <span>Task 4</span>
          </div>
        </div>

        {/* Module 2 Card */}
        <div
          onClick={() => setActivePage('simulator')}
          className="group cursor-pointer rounded-2xl bg-slate-900 border border-slate-800 p-6 hover:border-rose-500/50 hover:bg-slate-850 transition shadow-lg"
        >
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center mb-4 group-hover:scale-105 transition">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white group-hover:text-rose-400 transition flex items-center justify-between">
            <span>Machine Learning Models</span>
            <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-transform group-hover:translate-x-1" />
          </h3>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Evaluation of Linear, RF, and Gradient Boosting Regressors plus Logistic Regression & RF Classifiers on test benchmarks.
          </p>
          <div className="mt-4 flex items-center space-x-2 text-[11px] font-mono text-rose-400">
            <span>MAE, RMSE, R², ROC-AUC</span>
            <span>•</span>
            <span>Tasks 8 & 9</span>
          </div>
        </div>

        {/* Module 3 Card */}
        <div
          onClick={() => setActivePage('analytics')}
          className="group cursor-pointer rounded-2xl bg-slate-900 border border-slate-800 p-6 hover:border-emerald-500/50 hover:bg-slate-850 transition shadow-lg"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-105 transition">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition flex items-center justify-between">
            <span>Content Strategy & Insights</span>
            <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-transform group-hover:translate-x-1" />
          </h3>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Data-backed findings on high-performing topics, hooks, and save-to-share ratios with strictly scientific non-causal reporting.
          </p>
          <div className="mt-4 flex items-center space-x-2 text-[11px] font-mono text-emerald-400">
            <span>Actionable Patterns</span>
            <span>•</span>
            <span>Task 10</span>
          </div>
        </div>
      </div>

      {/* Core Insights Callout */}
      <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 rounded-xl bg-brand-500/20 text-brand-400">
            <Share2 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Key Empirical Finding: Saves & Shares Drive Virality</h4>
            <p className="text-xs text-slate-400">Analysis of 300 content records confirms active engagement dominates passive likes</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-850 border border-slate-800/80">
            <div className="text-slate-400 font-medium">Correlation: Shares with Viral Score</div>
            <div className="text-xl font-bold font-mono text-brand-400 mt-1">r = +0.89</div>
            <div className="text-[11px] text-slate-500 mt-1">Strongest organic growth amplifier</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-850 border border-slate-800/80">
            <div className="text-slate-400 font-medium">Correlation: Saves with Viral Score</div>
            <div className="text-xl font-bold font-mono text-cyan-400 mt-1">r = +0.84</div>
            <div className="text-[11px] text-slate-500 mt-1">High long-term utility marker</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-850 border border-slate-800/80">
            <div className="text-slate-400 font-medium">Relatability Impact</div>
            <div className="text-xl font-bold font-mono text-emerald-400 mt-1">+34.7%</div>
            <div className="text-[11px] text-slate-500 mt-1">Mean viral score boost in top quartile</div>
          </div>
        </div>
      </div>
    </div>
  );
};
