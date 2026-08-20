import React from 'react';
import { AlertCircle, FileSpreadsheet, ArrowRight } from 'lucide-react';
import { useData } from '../../context/DataContext';

interface DataStatusBannerProps {
  onOpenUpload: () => void;
}

export const DataStatusBanner: React.FC<DataStatusBannerProps> = ({ onOpenUpload }) => {
  const { isLiveColabData, dataSourceStatus } = useData();

  if (isLiveColabData) return null;

  return (
    <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-slate-900/40 border border-amber-500/30 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg shadow-amber-950/20">
      <div className="flex items-start space-x-3">
        <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0 mt-0.5 sm:mt-0">
          <AlertCircle className="w-4 h-4" />
        </div>
        <div>
          <div className="font-semibold text-amber-200 flex items-center space-x-2">
            <span>Demo Data Mode Active</span>
            <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[10px] font-mono">
              300 Synthesized Records
            </span>
          </div>
          <p className="text-slate-400 text-[11px] mt-0.5 leading-relaxed">
            Displaying statistically grounded baseline data. Place your Google Colab CSV outputs into <code className="text-amber-300 font-mono">public/data/</code> or click upload to dynamically load your dataset.
          </p>
        </div>
      </div>

      <button
        onClick={onOpenUpload}
        className="shrink-0 flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-medium transition"
      >
        <FileSpreadsheet className="w-3.5 h-3.5" />
        <span>Load Colab Files</span>
        <ArrowRight className="w-3 h-3 ml-0.5" />
      </button>
    </div>
  );
};
