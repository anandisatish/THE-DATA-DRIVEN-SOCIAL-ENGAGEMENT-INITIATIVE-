import Papa from 'papaparse';
import { PostRecord, SummaryKPIs, FilterState, CorrelationRanking, CorrelationMatrixItem } from '../types/dataset';
import {
  RegressionModelResult,
  ClassificationModelResult,
  FeatureImportanceItem,
  ConfusionMatrixData,
  RocCurvePoint,
  PredictionActualPair,
  ClassificationReportRow,
} from '../types/ml';
import { StrategyInsight, StatisticalTestResult } from '../types/insights';
import {
  generateDemoPostRecords,
  demoRegressionResults,
  demoClassificationResults,
  demoRegressionFeatureImportance,
  demoClassificationFeatureImportance,
  demoConfusionMatrix,
  demoRocCurve,
  demoActualVsPredicted,
  demoClassificationReport,
  demoCorrelationRankings,
  demoStatisticalTests,
  demoStrategyInsights,
} from './mockData';

export interface DataSourceStatus {
  edaDataset: { loaded: boolean; source: 'Colab CSV' | 'Demo Data'; rowCount: number; fileName?: string };
  regressionModels: { loaded: boolean; source: 'Colab CSV' | 'Demo Data'; fileName?: string };
  classificationModels: { loaded: boolean; source: 'Colab CSV' | 'Demo Data'; fileName?: string };
  rfFeatureImportance: { loaded: boolean; source: 'Colab CSV' | 'Demo Data'; fileName?: string };
  clfFeatureImportance: { loaded: boolean; source: 'Colab CSV' | 'Demo Data'; fileName?: string };
  viralPredictions: { loaded: boolean; source: 'Colab CSV' | 'Demo Data'; fileName?: string };
  classificationPredictions: { loaded: boolean; source: 'Colab CSV' | 'Demo Data'; fileName?: string };
}

// Compute summary KPIs from an array of PostRecords
export const computeKPIs = (posts: PostRecord[]): SummaryKPIs => {
  if (!posts || posts.length === 0) {
    return {
      totalVideos: 0,
      avgViews: 0,
      avgEngagementRate: 0,
      avgRetentionRate: 0,
      avgViralScore: 0,
      highPerformerRate: 0,
      highPerformerCount: 0,
      avgSavesToShares: 0,
    };
  }

  const total = posts.length;
  const sumViews = posts.reduce((acc, p) => acc + (p.views || 0), 0);
  const sumEngagement = posts.reduce((acc, p) => acc + (p.engagement_rate || 0), 0);
  const sumRetention = posts.reduce((acc, p) => acc + (p.retention_rate || 0), 0);
  const sumViral = posts.reduce((acc, p) => acc + (p.viral_score || 0), 0);
  const highPerformers = posts.filter(p => p.high_performer === 1).length;
  const sumSaves = posts.reduce((acc, p) => acc + (p.saves || 0), 0);
  const sumShares = posts.reduce((acc, p) => acc + (p.shares || 0), 0);

  return {
    totalVideos: total,
    avgViews: Math.round(sumViews / total),
    avgEngagementRate: Number((sumEngagement / total).toFixed(2)),
    avgRetentionRate: Number((sumRetention / total).toFixed(1)),
    avgViralScore: Number((sumViral / total).toFixed(1)),
    highPerformerRate: Number(((highPerformers / total) * 100).toFixed(1)),
    highPerformerCount: highPerformers,
    avgSavesToShares: sumShares > 0 ? Number((sumSaves / sumShares).toFixed(2)) : 1.0,
  };
};

// Filter dataset based on current filter state
export const filterDataset = (posts: PostRecord[], filters: FilterState): PostRecord[] => {
  return posts.filter(post => {
    if (filters.topic && filters.topic !== 'all' && post.topic !== filters.topic) return false;
    if (filters.content_format && filters.content_format !== 'all' && post.content_format !== filters.content_format) return false;
    if (filters.posting_period && filters.posting_period !== 'all' && post.posting_period !== filters.posting_period) return false;
    if (filters.hook_type && filters.hook_type !== 'all' && post.hook_type !== filters.hook_type) return false;
    if (filters.cta_type && filters.cta_type !== 'all' && post.cta_type !== filters.cta_type) return false;
    if (filters.high_performer !== 'all') {
      const isHigh = filters.high_performer === '1' ? 1 : 0;
      if (post.high_performer !== isHigh) return false;
    }
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const match =
        (post.video_id && post.video_id.toLowerCase().includes(q)) ||
        (post.topic && post.topic.toLowerCase().includes(q)) ||
        (post.subtopic && post.subtopic.toLowerCase().includes(q)) ||
        (post.hook_type && post.hook_type.toLowerCase().includes(q)) ||
        (post.visual_style && post.visual_style.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });
};

// Pearson correlation coefficient calculation
export const calculatePearsonCorrelation = (x: number[], y: number[]): number => {
  if (x.length !== y.length || x.length === 0) return 0;
  const n = x.length;
  const avgX = x.reduce((a, b) => a + b, 0) / n;
  const avgY = y.reduce((a, b) => a + b, 0) / n;

  let numerator = 0;
  let denomX = 0;
  let denomY = 0;

  for (let i = 0; i < n; i++) {
    const diffX = x[i] - avgX;
    const diffY = y[i] - avgY;
    numerator += diffX * diffY;
    denomX += diffX * diffX;
    denomY += diffY * diffY;
  }

  const denominator = Math.sqrt(denomX * denomY);
  if (denominator === 0) return 0;
  return Number((numerator / denominator).toFixed(2));
};

// Compute correlation matrix across key numerical variables
export const computeCorrelationMatrix = (posts: PostRecord[]) => {
  const fields = [
    { key: 'views', label: 'Views' },
    { key: 'likes', label: 'Likes' },
    { key: 'comments_count', label: 'Comments' },
    { key: 'shares', label: 'Shares' },
    { key: 'saves', label: 'Saves' },
    { key: 'engagement_rate', label: 'Engagement %' },
    { key: 'retention_rate', label: 'Retention %' },
    { key: 'viral_score', label: 'Viral Score' },
    { key: 'relatability_score', label: 'Relatability' },
    { key: 'problem_awareness_score', label: 'Problem Aware' },
  ];

  const matrix: { [key: string]: { [key: string]: number } } = {};
  const pairs: CorrelationMatrixItem[] = [];

  fields.forEach(f1 => {
    matrix[f1.key] = {};
    const values1 = posts.map(p => Number(p[f1.key]) || 0);

    fields.forEach(f2 => {
      const values2 = posts.map(p => Number(p[f2.key]) || 0);
      const corr = calculatePearsonCorrelation(values1, values2);
      matrix[f1.key][f2.key] = corr;
      pairs.push({
        feature1: f1.label,
        feature2: f2.label,
        correlation: corr,
      });
    });
  });

  return { matrix, fields, pairs };
};

// Generic CSV parser via PapaParse
export const parseCsvText = <T = any>(csvText: string): Promise<T[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: results => {
        resolve(results.data as T[]);
      },
      error: (err: any) => {
        reject(err);
      },
    });
  });
};

// Fetch and load a CSV file from URL or public path
export const fetchCsvFile = async <T = any>(url: string): Promise<T[] | null> => {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const text = await res.text();
    if (!text || text.trim().length === 0) return null;
    return await parseCsvText<T>(text);
  } catch (e) {
    console.warn(`Could not load CSV from ${url}, using fallback.`);
    return null;
  }
};
