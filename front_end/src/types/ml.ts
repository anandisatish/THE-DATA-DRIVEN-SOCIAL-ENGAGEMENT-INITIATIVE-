export interface RegressionModelResult {
  model_name: string;
  mae: number;
  rmse: number;
  r2: number;
  is_best?: boolean;
  notes?: string;
}

export interface ClassificationModelResult {
  model_name: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1_score: number;
  roc_auc: number;
  is_best?: boolean;
  notes?: string;
}

export interface FeatureImportanceItem {
  feature: string;
  importance: number;
  category: 'hook' | 'content' | 'audience' | 'temporal' | 'engagement' | 'cta';
}

export interface ConfusionMatrixData {
  tn: number; // True Negative
  fp: number; // False Positive
  fn: number; // False Negative
  tp: number; // True Positive
}

export interface RocCurvePoint {
  fpr: number; // False Positive Rate
  tpr: number; // True Positive Rate
}

export interface PredictionActualPair {
  actual: number;
  predicted: number;
  residual: number;
  topic?: string;
}

export interface ClassificationReportRow {
  className: string;
  precision: number;
  recall: number;
  f1_score: number;
  support: number;
}

export interface WhatIfInput {
  topic: string;
  subtopic: string;
  content_format: string;
  hook_type: string;
  caption_type: string;
  cta_type: string;
  posting_day: string;
  posting_period: string;
  visual_style: string;
  video_length_seconds: number;
  avg_sentiment_score: number;
  relatability_score: number;
  problem_awareness_score: number;
}

export interface WhatIfPredictionResponse {
  predicted_viral_score: number;
  high_performer_probability: number;
  is_high_performer: boolean;
  confidence_interval: [number, number];
  key_drivers: { name: string; impact: 'positive' | 'negative'; weight: string }[];
  isDemoMode: boolean;
}
