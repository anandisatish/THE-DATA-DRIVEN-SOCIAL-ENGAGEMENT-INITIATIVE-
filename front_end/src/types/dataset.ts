export interface PostRecord {
  video_id: string;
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
  views: number;
  likes: number;
  comments_count: number;
  shares: number;
  saves: number;
  engagement_rate: number;
  retention_rate: number;
  viral_score: number;
  high_performer: number; // 0 or 1
  [key: string]: any;
}

export interface SummaryKPIs {
  totalVideos: number;
  avgViews: number;
  avgEngagementRate: number;
  avgRetentionRate: number;
  avgViralScore: number;
  highPerformerRate: number;
  highPerformerCount: number;
  avgSavesToShares: number;
}

export interface FilterState {
  topic: string;
  content_format: string;
  posting_period: string;
  hook_type: string;
  cta_type: string;
  high_performer: string; // 'all' | '1' | '0'
  searchQuery: string;
}

export interface CorrelationMatrixItem {
  feature1: string;
  feature2: string;
  correlation: number;
}

export interface CorrelationRanking {
  metric: string;
  correlationWithViralScore: number;
  direction: 'positive' | 'negative';
  strength: 'Strong' | 'Moderate' | 'Weak';
  description: string;
}
