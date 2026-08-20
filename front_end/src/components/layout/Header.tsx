import React, { useState } from 'react';
import {
  Menu,
  Upload,
  Database,
  CheckCircle2,
  AlertCircle,
  X,
  FileSpreadsheet,
  RefreshCw,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { NavPage, navItems } from './Sidebar';

interface HeaderProps {
  activePage: NavPage;
  setMobileOpen: (open: boolean) => void;
  onOpenUploadModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  setMobileOpen,
  onOpenUploadModal,
}) => {
  const { isLiveColabData, dataSourceStatus, resetToDefaultData } = useData();
  const [showStatusDetails, setShowStatusDetails] = useState(false);

  const currentItem = navItems.find(i => i.id === activePage);

  return (
    <>
      <header className="sticky top-0 z-30 h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800/80 px-4 lg:px-8 flex items-center justify-between">
        {/* Left Side: Mobile Menu & Current Page */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden transition"
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-400">
                The Data-Driven Social Engagement Initiative
              </span>
            </div>
            <h1 className="text-lg font-bold text-white tracking-tight flex items-center space-x-2">
              <span>{currentItem ? currentItem.label : 'Overview'}</span>
            </h1>
          </div>
        </div>

        {/* Right Side: Data Source Indicator, Upload, Theme Toggle */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Data Source Indicator Button */}
          <button
            onClick={() => setShowStatusDetails(!showStatusDetails)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              isLiveColabData
                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300 hover:bg-emerald-900/50 shadow-sm shadow-emerald-500/10'
                : 'bg-amber-950/50 border-amber-500/40 text-amber-300 hover:bg-amber-900/50'
            }`}
            title="Click to see Colab CSV loaded files"
          >
            {isLiveColabData ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-semibold">Colab CSV Mode</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-semibold">Demo Data</span>
              </>
            )}
            <span className="text-[10px] opacity-75 hidden md:inline">({dataSourceStatus.edaDataset.rowCount} rows)</span>
          </button>

          {/* Quick Upload Button */}
          <button
            onClick={onOpenUploadModal}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition"
            title="Upload Google Colab CSV outputs"
          >
            <Upload className="w-3.5 h-3.5 text-brand-400" />
            <span className="hidden sm:inline">Upload CSV</span>
          </button>

        </div>
      </header>

      {/* Data Source Status Dropdown Modal */}
      {showStatusDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-850">
              <div className="flex items-center space-x-2">
                <Database className="w-5 h-5 text-brand-400" />
                <h3 className="text-sm font-bold text-white">Google Colab Data Pipeline Status</h3>
              </div>
              <button
                onClick={() => setShowStatusDetails(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto text-xs">
              <p className="text-slate-400 leading-relaxed">
                The frontend dynamically reads output files generated from your Google Colab Tasks 3–10 stored in <code className="text-brand-300 font-mono bg-slate-800 px-1 py-0.5 rounded">public/data/</code>.
              </p>

              <div className="space-y-2">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Target CSV Checklist
                </div>

                <div className="divide-y divide-slate-800 border border-slate-800 rounded-xl overflow-hidden bg-slate-950/50">
                  <div className="p-3 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                      <div>
                        <div className="text-white font-medium">social_engagement_dataset_eda.csv</div>
                        <div className="text-slate-500 text-[10px]">Tasks 3 & 4 (Cleaned EDA Dataset)</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px]">
                      {dataSourceStatus.edaDataset.source} ({dataSourceStatus.edaDataset.rowCount} rows)
                    </span>
                  </div>

                  <div className="p-3 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <FileSpreadsheet className="w-4 h-4 text-brand-400" />
                      <div>
                        <div className="text-white font-medium">regression_model_results.csv</div>
                        <div className="text-slate-500 text-[10px]">Task 8 (Linear, RF, Gradient Boosting)</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-brand-500/20 text-brand-400 font-mono text-[10px]">
                      {dataSourceStatus.regressionModels.source}
                    </span>
                  </div>

                  <div className="p-3 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <FileSpreadsheet className="w-4 h-4 text-purple-400" />
                      <div>
                        <div className="text-white font-medium">classification_model_results.csv</div>
                        <div className="text-slate-500 text-[10px]">Task 9 (Logistic Regression, RF Classifier)</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-400 font-mono text-[10px]">
                      {dataSourceStatus.classificationModels.source}
                    </span>
                  </div>

                  <div className="p-3 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <FileSpreadsheet className="w-4 h-4 text-amber-400" />
                      <div>
                        <div className="text-white font-medium">random_forest_feature_importance.csv</div>
                        <div className="text-slate-500 text-[10px]">Task 8 Feature Importances</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-mono text-[10px]">
                      {dataSourceStatus.rfFeatureImportance.source}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  onClick={() => {
                    resetToDefaultData();
                    setShowStatusDetails(false);
                  }}
                  className="flex items-center space-x-1.5 text-xs text-slate-400 hover:text-slate-200 transition"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset to Demo Baseline</span>
                </button>
                <button
                  onClick={() => {
                    setShowStatusDetails(false);
                    onOpenUploadModal();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium text-xs transition"
                >
                  Upload Colab Files
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
