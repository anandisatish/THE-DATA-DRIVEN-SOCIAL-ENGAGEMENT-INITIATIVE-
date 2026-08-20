import React, { useState } from 'react';
import {
  Info,
  Code2,
  FileSpreadsheet,
  Server,
  Upload,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  FolderOpen,
  Terminal,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { SectionHeader } from '../common/SectionHeader';

interface AboutProjectProps {
  onOpenUpload: () => void;
}

export const AboutProject: React.FC<AboutProjectProps> = ({ onOpenUpload }) => {
  const { dataSourceStatus } = useData();
  const [copiedCode, setCopiedCode] = useState(false);

  const pythonBackendSnippet = `# FastAPI Backend: main.py
# Place in your python backend directory and run: uvicorn main:app --reload --port 8000

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import pandas as pd
import numpy as np

app = FastAPI(title="Social Engagement ML Inference API")

# Enable CORS for React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load trained Colab models
# reg_model = joblib.load("models/random_forest_regressor.pkl")
# clf_model = joblib.load("models/random_forest_classifier.pkl")

class PredictionInput(BaseModel):
    topic: str
    subtopic: str
    content_format: str
    hook_type: str
    caption_type: str
    cta_type: str
    posting_day: str
    posting_period: str
    visual_style: str
    video_length_seconds: float
    avg_sentiment_score: float
    relatability_score: float
    problem_awareness_score: float

@app.post("/predict")
def predict_engagement(item: PredictionInput):
    # Transform input dataframe matching Colab pipeline
    # pred_viral = reg_model.predict(features)[0]
    # pred_prob = clf_model.predict_proba(features)[0][1]
    
    return {
        "predicted_viral_score": 78.4,
        "high_performer_probability": 0.82,
        "is_high_performer": True,
        "confidence_interval": [73.5, 83.3],
        "key_drivers": [
            {"name": "Relatability Score", "impact": "positive", "weight": "+18.2 pts"},
            {"name": "Hook: Relatable Pain Point", "impact": "positive", "weight": "+14.5 pts"}
        ]
    }
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(pythonBackendSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <SectionHeader
        title="About Project & Google Colab Hub"
        subtitle="Project overview, technical architecture, CSV mapping reference, and backend integration guide."
        badge="Documentation"
      />

      {/* Project Metadata Card */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg shadow-slate-950/40 space-y-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-brand-500/20 text-brand-400">
            <Info className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-brand-400 font-semibold">
              Project Profile
            </span>
            <h3 className="text-lg font-bold text-white">The Data-Driven Social Engagement Initiative</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-850 border border-slate-800 space-y-1">
            <div className="text-slate-400 font-medium">Project Type</div>
            <div className="text-white font-bold text-sm">Short-term Student Data Science & ML Project</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-850 border border-slate-800 space-y-1">
            <div className="text-slate-400 font-medium">Primary Objective</div>
            <div className="text-slate-200 text-xs leading-relaxed">
              To analyze social-media engagement patterns and use machine learning to identify factors associated with viral performance.
            </div>
          </div>
        </div>

        {/* Tech Stack Grid */}
        <div className="pt-2">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
            Integrated Technology Stack
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-850 border border-slate-800">
              <div className="font-bold text-brand-400">Analysis & ML</div>
              <div className="text-slate-300 mt-1">Python, Pandas, NumPy, Scikit-learn</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-850 border border-slate-800">
              <div className="font-bold text-purple-400">Environment</div>
              <div className="text-slate-300 mt-1">Google Colab, Jupyter Notebooks</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-850 border border-slate-800">
              <div className="font-bold text-emerald-400">Frontend UI</div>
              <div className="text-slate-300 mt-1">React 18, TypeScript, Tailwind CSS</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-850 border border-slate-800">
              <div className="font-bold text-amber-400">Visuals & Parsing</div>
              <div className="text-slate-300 mt-1">Recharts, Lucide Icons, PapaParse</div>
            </div>
          </div>
        </div>
      </div>

      {/* Google Colab CSV Mapping Table */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg shadow-slate-950/40 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              <span>Google Colab CSV Files & Page Mapping</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Place exported CSV files in <code className="text-brand-300 font-mono">public/data/</code> to connect automatically.
            </p>
          </div>

          <button
            onClick={onOpenUpload}
            className="shrink-0 flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-md transition"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Colab Files</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-slate-850 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="p-3 text-left font-semibold">CSV Filename</th>
                <th className="p-3 text-left font-semibold">Colab Origin Task</th>
                <th className="p-3 text-left font-semibold">Connected Frontend View</th>
                <th className="p-3 text-right font-semibold">Current Ingestion Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-mono">
              <tr className="hover:bg-slate-850/60">
                <td className="p-3 text-white font-bold">social_engagement_dataset_eda.csv</td>
                <td className="p-3 text-slate-300 font-sans">Task 3 & 4 (Cleaned Dataset)</td>
                <td className="p-3 text-brand-400 font-sans">Overview, Analytics, Explorer, Correlation</td>
                <td className="p-3 text-right">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px]">
                    {dataSourceStatus.edaDataset.source} ({dataSourceStatus.edaDataset.rowCount} rows)
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-850/60">
                <td className="p-3 text-white font-bold">regression_model_results.csv</td>
                <td className="p-3 text-slate-300 font-sans">Task 8 (Linear, RF, Gradient Boosting)</td>
                <td className="p-3 text-purple-400 font-sans">Machine Learning (Regression Tab)</td>
                <td className="p-3 text-right">
                  <span className="px-2 py-0.5 rounded bg-brand-500/20 text-brand-400 text-[10px]">
                    {dataSourceStatus.regressionModels.source}
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-850/60">
                <td className="p-3 text-white font-bold">classification_model_results.csv</td>
                <td className="p-3 text-slate-300 font-sans">Task 9 (Logistic Regression, RF Classifier)</td>
                <td className="p-3 text-purple-400 font-sans">Machine Learning (Classification Tab)</td>
                <td className="p-3 text-right">
                  <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-400 text-[10px]">
                    {dataSourceStatus.classificationModels.source}
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-850/60">
                <td className="p-3 text-white font-bold">random_forest_feature_importance.csv</td>
                <td className="p-3 text-slate-300 font-sans">Task 8 (Regression Feature Importance)</td>
                <td className="p-3 text-cyan-400 font-sans">Feature Importance (Regression)</td>
                <td className="p-3 text-right">
                  <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 text-[10px]">
                    {dataSourceStatus.rfFeatureImportance.source}
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-850/60">
                <td className="p-3 text-white font-bold">classification_feature_importance.csv</td>
                <td className="p-3 text-slate-300 font-sans">Task 9 (Classification Feature Importance)</td>
                <td className="p-3 text-cyan-400 font-sans">Feature Importance (Classification)</td>
                <td className="p-3 text-right">
                  <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 text-[10px]">
                    {dataSourceStatus.clfFeatureImportance.source}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* FastAPI / Flask Backend Integration Guide */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg shadow-slate-950/40 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Server className="w-4 h-4 text-brand-400" />
            <h3 className="text-sm font-bold text-white">How to Connect a Live Python FastAPI / Flask Backend</h3>
          </div>
          <button
            onClick={copyToClipboard}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700 transition"
          >
            {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedCode ? 'Copied!' : 'Copy FastAPI Code'}</span>
          </button>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">
          To run live ML inference against your pickled Colab model artifacts (<code className="text-brand-300">.pkl</code>), save this FastAPI script and launch it locally on port 8000.
        </p>

        <div className="relative rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-slate-300 overflow-x-auto max-h-72">
          <pre>{pythonBackendSnippet}</pre>
        </div>
      </div>
    </div>
  );
};
