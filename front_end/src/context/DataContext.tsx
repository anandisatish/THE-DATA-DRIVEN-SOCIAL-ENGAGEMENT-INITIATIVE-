import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { PostRecord, SummaryKPIs, FilterState, CorrelationRanking } from '../types/dataset';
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
  computeKPIs,
  filterDataset,
  fetchCsvFile,
  DataSourceStatus,
  parseCsvText,
} from '../services/dataService';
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
} from '../services/mockData';

interface DataContextType {
  posts: PostRecord[];
  filteredPosts: PostRecord[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  updateFilter: (key: keyof FilterState, value: string) => void;
  resetFilters: () => void;
  kpis: SummaryKPIs;
  filteredKpis: SummaryKPIs;
  regressionResults: RegressionModelResult[];
  classificationResults: ClassificationModelResult[];
  regressionFeatureImportance: FeatureImportanceItem[];
  classificationFeatureImportance: FeatureImportanceItem[];
  actualVsPredicted: PredictionActualPair[];
  confusionMatrix: ConfusionMatrixData;
  rocCurve: RocCurvePoint[];
  classificationReport: ClassificationReportRow[];
  correlationRankings: CorrelationRanking[];
  statisticalTests: StatisticalTestResult[];
  strategyInsights: StrategyInsight[];
  dataSourceStatus: DataSourceStatus;
  isLiveColabData: boolean;
  isLoading: boolean;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  loadCustomCsv: (file: File, fileType: string) => Promise<boolean>;
  resetToDefaultData: () => void;
}

const initialFilterState: FilterState = {
  topic: 'all',
  content_format: 'all',
  posting_period: 'all',
  hook_type: 'all',
  cta_type: 'all',
  high_performer: 'all',
  searchQuery: '',
};

const initialDataSourceStatus: DataSourceStatus = {
  edaDataset: { loaded: false, source: 'Demo Data', rowCount: 300 },
  regressionModels: { loaded: false, source: 'Demo Data' },
  classificationModels: { loaded: false, source: 'Demo Data' },
  rfFeatureImportance: { loaded: false, source: 'Demo Data' },
  clfFeatureImportance: { loaded: false, source: 'Demo Data' },
  viralPredictions: { loaded: false, source: 'Demo Data' },
  classificationPredictions: { loaded: false, source: 'Demo Data' },
};

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<PostRecord[]>([]);
  const [filters, setFilters] = useState<FilterState>(initialFilterState);
  const [regressionResults, setRegressionResults] = useState<RegressionModelResult[]>(demoRegressionResults);
  const [classificationResults, setClassificationResults] = useState<ClassificationModelResult[]>(demoClassificationResults);
  const [regressionFeatureImportance, setRegressionFeatureImportance] = useState<FeatureImportanceItem[]>(demoRegressionFeatureImportance);
  const [classificationFeatureImportance, setClassificationFeatureImportance] = useState<FeatureImportanceItem[]>(demoClassificationFeatureImportance);
  const [actualVsPredicted, setActualVsPredicted] = useState<PredictionActualPair[]>(demoActualVsPredicted);
  const [confusionMatrix] = useState<ConfusionMatrixData>(demoConfusionMatrix);
  const [rocCurve] = useState<RocCurvePoint[]>(demoRocCurve);
  const [classificationReport] = useState<ClassificationReportRow[]>(demoClassificationReport);
  const [correlationRankings] = useState<CorrelationRanking[]>(demoCorrelationRankings);
  const [statisticalTests] = useState<StatisticalTestResult[]>(demoStatisticalTests);
  const [strategyInsights] = useState<StrategyInsight[]>(demoStrategyInsights);
  const [dataSourceStatus, setDataSourceStatus] = useState<DataSourceStatus>(initialDataSourceStatus);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Toggle theme
  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  };

  // Load CSV data on initial mount
  useEffect(() => {
    const loadAllData = async () => {
      setIsLoading(true);
      const status: DataSourceStatus = { ...initialDataSourceStatus };

      try {
        // 1. Load main EDA dataset
        const edaData = await fetchCsvFile<PostRecord>('/data/social_engagement_dataset_eda.csv');
        if (edaData && edaData.length > 0) {
          setPosts(edaData);
          status.edaDataset = { loaded: true, source: 'Colab CSV', rowCount: edaData.length, fileName: 'social_engagement_dataset_eda.csv' };
        } else {
          const demo = generateDemoPostRecords();
          setPosts(demo);
          status.edaDataset = { loaded: true, source: 'Demo Data', rowCount: demo.length };
        }

        // 2. Load Regression Results
        const regData = await fetchCsvFile<RegressionModelResult>('/data/regression_model_results.csv');
        if (regData && regData.length > 0) {
          setRegressionResults(regData);
          status.regressionModels = { loaded: true, source: 'Colab CSV', fileName: 'regression_model_results.csv' };
        }

        // 3. Load Classification Results
        const clfData = await fetchCsvFile<ClassificationModelResult>('/data/classification_model_results.csv');
        if (clfData && clfData.length > 0) {
          setClassificationResults(clfData);
          status.classificationModels = { loaded: true, source: 'Colab CSV', fileName: 'classification_model_results.csv' };
        }

        // 4. Load RF Feature Importance
        const rfFeatData = await fetchCsvFile<FeatureImportanceItem>('/data/random_forest_feature_importance.csv');
        if (rfFeatData && rfFeatData.length > 0) {
          setRegressionFeatureImportance(rfFeatData);
          status.rfFeatureImportance = { loaded: true, source: 'Colab CSV', fileName: 'random_forest_feature_importance.csv' };
        }

        // 5. Load Classification Feature Importance
        const clfFeatData = await fetchCsvFile<FeatureImportanceItem>('/data/classification_feature_importance.csv');
        if (clfFeatData && clfFeatData.length > 0) {
          setClassificationFeatureImportance(clfFeatData);
          status.clfFeatureImportance = { loaded: true, source: 'Colab CSV', fileName: 'classification_feature_importance.csv' };
        }

        // 6. Load Viral Predictions
        const predData = await fetchCsvFile<{ actual_viral_score: number; predicted_viral_score: number; residual: number; topic?: string }>('/data/viral_score_predictions.csv');
        if (predData && predData.length > 0) {
          setActualVsPredicted(predData.map(p => ({
            actual: p.actual_viral_score,
            predicted: p.predicted_viral_score,
            residual: p.residual,
            topic: p.topic
          })));
          status.viralPredictions = { loaded: true, source: 'Colab CSV', fileName: 'viral_score_predictions.csv' };
        }

        setDataSourceStatus(status);
      } catch (err) {
        console.error('Error loading initial CSV data, using demo baseline:', err);
        const fallbackPosts = generateDemoPostRecords();
        setPosts(fallbackPosts);
      } finally {
        setIsLoading(false);
      }
    };

    loadAllData();
  }, []);

  // Update a single filter value
  const updateFilter = (key: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  // Reset all filters to default
  const resetFilters = () => {
    setFilters(initialFilterState);
  };

  // Compute filtered posts
  const filteredPosts = useMemo(() => {
    return filterDataset(posts, filters);
  }, [posts, filters]);

  // Overall KPIs & Filtered KPIs
  const kpis = useMemo(() => computeKPIs(posts), [posts]);
  const filteredKpis = useMemo(() => computeKPIs(filteredPosts), [filteredPosts]);

  // Whether at least the main EDA dataset came from Colab CSV
  const isLiveColabData = dataSourceStatus.edaDataset.source === 'Colab CSV';

  // Handle uploading custom CSV file in UI
  const loadCustomCsv = async (file: File, fileType: string): Promise<boolean> => {
    try {
      const text = await file.text();
      const parsed = await parseCsvText(text);
      if (!parsed || parsed.length === 0) return false;

      if (fileType === 'eda' || file.name.includes('social_engagement')) {
        setPosts(parsed as PostRecord[]);
        setDataSourceStatus(prev => ({
          ...prev,
          edaDataset: { loaded: true, source: 'Colab CSV', rowCount: parsed.length, fileName: file.name },
        }));
        return true;
      } else if (fileType === 'regression' || file.name.includes('regression')) {
        setRegressionResults(parsed as RegressionModelResult[]);
        setDataSourceStatus(prev => ({
          ...prev,
          regressionModels: { loaded: true, source: 'Colab CSV', fileName: file.name },
        }));
        return true;
      } else if (fileType === 'classification' || file.name.includes('classification')) {
        setClassificationResults(parsed as ClassificationModelResult[]);
        setDataSourceStatus(prev => ({
          ...prev,
          classificationModels: { loaded: true, source: 'Colab CSV', fileName: file.name },
        }));
        return true;
      } else if (fileType === 'rf_feat' || file.name.includes('random_forest_feature')) {
        setRegressionFeatureImportance(parsed as FeatureImportanceItem[]);
        setDataSourceStatus(prev => ({
          ...prev,
          rfFeatureImportance: { loaded: true, source: 'Colab CSV', fileName: file.name },
        }));
        return true;
      } else if (fileType === 'clf_feat' || file.name.includes('classification_feature')) {
        setClassificationFeatureImportance(parsed as FeatureImportanceItem[]);
        setDataSourceStatus(prev => ({
          ...prev,
          clfFeatureImportance: { loaded: true, source: 'Colab CSV', fileName: file.name },
        }));
        return true;
      }
      return false;
    } catch (e) {
      console.error('Error parsing uploaded CSV:', e);
      return false;
    }
  };

  const resetToDefaultData = () => {
    const demo = generateDemoPostRecords();
    setPosts(demo);
    setRegressionResults(demoRegressionResults);
    setClassificationResults(demoClassificationResults);
    setRegressionFeatureImportance(demoRegressionFeatureImportance);
    setClassificationFeatureImportance(demoClassificationFeatureImportance);
    setActualVsPredicted(demoActualVsPredicted);
    setDataSourceStatus(initialDataSourceStatus);
  };

  return (
    <DataContext.Provider
      value={{
        posts,
        filteredPosts,
        filters,
        setFilters,
        updateFilter,
        resetFilters,
        kpis,
        filteredKpis,
        regressionResults,
        classificationResults,
        regressionFeatureImportance,
        classificationFeatureImportance,
        actualVsPredicted,
        confusionMatrix,
        rocCurve,
        classificationReport,
        correlationRankings,
        statisticalTests,
        strategyInsights,
        dataSourceStatus,
        isLiveColabData,
        isLoading,
        theme,
        toggleTheme,
        loadCustomCsv,
        resetToDefaultData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
