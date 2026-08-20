export interface StrategyInsight {
  id: string;
  category: 'topic' | 'timing' | 'hook' | 'cta' | 'content_characteristic';
  headline: string;
  supporting_metric: string;
  metric_value: string;
  explanation: string;
  observed_effect: string;
  tags: string[];
}

export interface StatisticalTestResult {
  test_name: string;
  hypothesis: string;
  variable_tested: string;
  test_statistic_name: string;
  test_statistic_value: number;
  p_value: number;
  degrees_of_freedom?: string | number;
  alpha: number;
  significant: boolean;
  conclusion: string;
  implication: string;
}

export interface CategorySummaryMetric {
  category_name: string;
  group_value: string;
  count: number;
  avg_viral_score: number;
  avg_engagement_rate: number;
  avg_retention_rate: number;
  high_performer_rate: number;
}
