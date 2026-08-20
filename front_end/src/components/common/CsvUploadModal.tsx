import React, { useState, useRef } from 'react';
import { Upload, X, CheckCircle, AlertCircle, FileSpreadsheet } from 'lucide-react';
import { useData } from '../../context/DataContext';

interface CsvUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CsvUploadModal: React.FC<CsvUploadModalProps> = ({ isOpen, onClose }) => {
  const { loadCustomCsv } = useData();
  const [selectedType, setSelectedType] = useState<string>('eda');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const fileTypes = [
    { id: 'eda', name: 'Cleaned EDA Dataset (social_engagement_dataset_eda.csv)', task: 'Tasks 3 & 4' },
    { id: 'regression', name: 'Regression Model Benchmarks (regression_model_results.csv)', task: 'Task 8' },
    { id: 'classification', name: 'Classification Model Benchmarks (classification_model_results.csv)', task: 'Task 9' },
    { id: 'rf_feat', name: 'RF Feature Importance (random_forest_feature_importance.csv)', task: 'Task 8' },
    { id: 'clf_feat', name: 'Classification Feature Importance (classification_feature_importance.csv)', task: 'Task 9' },
  ];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setStatusMessage(null);

    const success = await loadCustomCsv(file, selectedType);
    setIsUploading(false);

    if (success) {
      setStatusMessage({
        type: 'success',
        text: `Successfully ingested "${file.name}"! The dashboard charts and tables have updated.`,
      });
    } else {
      setStatusMessage({
        type: 'error',
        text: `Failed to parse "${file.name}". Please check that it is a valid CSV matching the schema.`,
      });
    }

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-850">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-brand-500/20 text-brand-400">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Upload Google Colab CSV Output</h3>
              <p className="text-xs text-slate-400">Import real dataset and ML results generated in Colab</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              1. Select Result File Target
            </label>
            <select
              value={selectedType}
              onChange={e => setSelectedType(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              {fileTypes.map(ft => (
                <option key={ft.id} value={ft.id}>
                  [{ft.task}] {ft.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              2. Upload CSV File
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-700 hover:border-brand-500/60 rounded-2xl p-8 text-center cursor-pointer bg-slate-850/50 hover:bg-slate-800/40 transition group"
            >
              <FileSpreadsheet className="w-10 h-10 text-slate-500 group-hover:text-brand-400 mx-auto transition" />
              <div className="mt-3 text-xs font-medium text-slate-300">
                Click to browse or drag & drop CSV file
              </div>
              <p className="text-[11px] text-slate-500 mt-1">Accepts UTF-8 .csv files with headers</p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,text/csv"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </div>

          {statusMessage && (
            <div
              className={`p-3.5 rounded-xl text-xs flex items-start space-x-2.5 ${
                statusMessage.type === 'success'
                  ? 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300'
                  : 'bg-rose-950/60 border border-rose-500/40 text-rose-300'
              }`}
            >
              {statusMessage.type === 'success' ? (
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              )}
              <div className="leading-relaxed">{statusMessage.text}</div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-850/80 flex items-center justify-between text-xs">
          <span className="text-slate-500">
            Files placed in <code className="text-brand-300">public/data/</code> load automatically on launch.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
