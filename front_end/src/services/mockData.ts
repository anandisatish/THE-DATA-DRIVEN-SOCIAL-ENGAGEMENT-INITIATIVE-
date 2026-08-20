import { PostRecord, CorrelationRanking } from '../types/dataset';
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

// 1. Generate 300 realistic dataset records matching the exact schema
export const generateDemoPostRecords = (): PostRecord[] => {
  const topics = [
    { name: "Social Anxiety", subtopics: ["Crowd Distress", "Networking Dread", "Phone Call Phobia", "Workplace Small Talk"] },
    { name: "Academic Burnout", subtopics: ["Thesis Exhaustion", "Exam Cramming", "All-Nighter Syndrome", "Grade Obsession"] },
    { name: "Career Imposter Syndrome", subtopics: ["First Job Insecurity", "Promotion Guilt", "Code Review Anxiety", "Salary Negotiation Hesitation"] },
    { name: "Dating & Relationships", subtopics: ["Modern Texting Etiquette", "Ghosting Recovery", "First Date Awkwardness", "Attachment Styles"] },
    { name: "Procrastination & Focus", subtopics: ["Task Paralysis", "Revenge Bedtime Procrastination", "Pomodoro Failure", "Dopamine Detox"] },
    { name: "Work-Life Balance", subtopics: ["After-Hours Slack Fatigue", "Weekend Work Creep", "Remote Boundary Decay", "Vacation Guilt"] },
  ];

  const formats = ["Short-form Reel", "Carousel", "Long-form Video", "Single Image Post"];
  const hookTypes = ["Relatable Pain Point", "Question-based", "Shock / Contrarian", "Data / Fact", "Storytelling"];
  const captionTypes = ["Deep Vulnerability", "Educational Framework", "Punchy One-Liner", "Step-by-Step Breakdown"];
  const ctaTypes = ["Save for Later", "Share with a Friend", "Comment Your Experience", "Follow for Part 2", "None / Subtle"];
  const postingDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const postingPeriods = ["Morning (08:00)", "Afternoon (13:00)", "Evening (18:00)", "Night (22:00)"];
  const visualStyles = ["Talking Head (Authentic)", "Minimal Aesthetic Graphic", "B-Roll + Voiceover", "Whiteboard / Hand-drawn"];

  // Seeded pseudo-random generator
  let seed = 42;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  const records: PostRecord[] = [];

  for (let i = 1; i <= 300; i++) {
    const topicObj = topics[Math.floor(rnd() * topics.length)];
    const topic = topicObj.name;
    const subtopic = topicObj.subtopics[Math.floor(rnd() * topicObj.subtopics.length)];
    const format = formats[Math.floor(rnd() * formats.length)];
    const hook = hookTypes[Math.floor(rnd() * hookTypes.length)];
    const caption = captionTypes[Math.floor(rnd() * captionTypes.length)];
    const cta = ctaTypes[Math.floor(rnd() * ctaTypes.length)];
    const day = postingDays[Math.floor(rnd() * postingDays.length)];
    const period = postingPeriods[Math.floor(rnd() * postingPeriods.length)];
    const style = visualStyles[Math.floor(rnd() * visualStyles.length)];

    const videoLength = format === "Short-form Reel" 
      ? Math.floor(15 + rnd() * 45) 
      : format === "Long-form Video" 
      ? Math.floor(120 + rnd() * 300) 
      : Math.floor(5 + rnd() * 25);

    // Latent scores
    let relatability = Number((0.35 + rnd() * 0.6).toFixed(2));
    let problemAwareness = Number((0.30 + rnd() * 0.65).toFixed(2));
    let sentiment = Number((-0.2 + rnd() * 0.9).toFixed(2));

    // Synergistic boosts
    if (hook === "Relatable Pain Point") relatability = Math.min(0.98, relatability + 0.15);
    if (topic === "Social Anxiety" || topic === "Academic Burnout") problemAwareness = Math.min(0.99, problemAwareness + 0.12);
    if (format === "Short-form Reel" && period === "Night (22:00)") relatability = Math.min(0.97, relatability + 0.1);

    // Engagement calculation
    const baseViews = Math.floor(1200 + rnd() * 45000 + (relatability * 65000) + (problemAwareness * 40000));
    const views = (hook === "Relatable Pain Point" && (topic === "Social Anxiety" || topic === "Career Imposter Syndrome"))
      ? Math.floor(baseViews * (1.5 + rnd() * 1.2))
      : baseViews;

    const likes = Math.floor(views * (0.04 + rnd() * 0.08 * relatability));
    const comments = Math.floor(views * (0.008 + rnd() * 0.03 * problemAwareness));
    const shares = Math.floor(views * (0.012 + rnd() * 0.065 * relatability * (cta === "Share with a Friend" ? 1.4 : 1.0)));
    const saves = Math.floor(views * (0.015 + rnd() * 0.075 * problemAwareness * (cta === "Save for Later" ? 1.5 : 1.0)));

    const engagementRate = Number((((likes + comments + shares + saves) / Math.max(views, 1)) * 100).toFixed(2));
    const retentionRate = Number((Math.min(96, Math.max(22, 45 + (relatability * 35) - (videoLength > 60 ? 15 : 0) + (hook === "Relatable Pain Point" ? 12 : 0) + (rnd() * 10)))).toFixed(1));

    // Viral Score Formula (weighing shares, saves, retention)
    const viralRaw = (shares * 3.5 + saves * 3.0 + comments * 1.5 + likes * 0.5) / (views / 100);
    const normalizedViral = Math.min(99.5, Math.max(12.0, Number((viralRaw * 0.85 + (retentionRate * 0.45) + (relatability * 20)).toFixed(1))));

    const highPerformer = (normalizedViral >= 72.0 || (engagementRate >= 9.5 && retentionRate >= 68.0)) ? 1 : 0;

    records.push({
      video_id: `VID-${String(i).padStart(4, '0')}`,
      topic,
      subtopic,
      content_format: format,
      hook_type: hook,
      caption_type: caption,
      cta_type: cta,
      posting_day: day,
      posting_period: period,
      visual_style: style,
      video_length_seconds: videoLength,
      avg_sentiment_score: sentiment,
      relatability_score: relatability,
      problem_awareness_score: problemAwareness,
      views,
      likes,
      comments_count: comments,
      shares,
      saves,
      engagement_rate: engagementRate,
      retention_rate: retentionRate,
      viral_score: normalizedViral,
      high_performer: highPerformer
    });
  }

  return records;
};

// 2. Machine Learning Regression Model Benchmarks (Task 8)
export const demoRegressionResults: RegressionModelResult[] = [
  {
    model_name: "Random Forest Regressor",
    mae: 3.42,
    rmse: 4.88,
    r2: 0.864,
    is_best: true,
    notes: "Best non-linear feature interaction capture; robust against outliers."
  },
  {
    model_name: "Gradient Boosting Regressor",
    mae: 3.65,
    rmse: 5.12,
    r2: 0.841,
    is_best: false,
    notes: "High predictive accuracy; slight sensitivity to rare topic-hook combos."
  },
  {
    model_name: "Linear Regression (Baseline)",
    mae: 6.84,
    rmse: 8.92,
    r2: 0.612,
    is_best: false,
    notes: "Baseline linear combination; struggles with non-linear save/share multipliers."
  }
];

// 3. Machine Learning Classification Model Benchmarks (Task 9)
export const demoClassificationResults: ClassificationModelResult[] = [
  {
    model_name: "Random Forest Classifier",
    accuracy: 0.892,
    precision: 0.875,
    recall: 0.848,
    f1_score: 0.861,
    roc_auc: 0.942,
    is_best: true,
    notes: "Exceptional ROC-AUC score and balanced precision-recall for High Performers."
  },
  {
    model_name: "Logistic Regression (Standardized)",
    accuracy: 0.817,
    precision: 0.782,
    recall: 0.724,
    f1_score: 0.752,
    roc_auc: 0.868,
    is_best: false,
    notes: "L2 regularized baseline; provides interpretable log-odds coefficients."
  }
];

// 4. Feature Importance for Regression (Target: viral_score)
export const demoRegressionFeatureImportance: FeatureImportanceItem[] = [
  { feature: "Relatability Score", importance: 0.285, category: "audience" },
  { feature: "Hook: Relatable Pain Point", importance: 0.182, category: "hook" },
  { feature: "Problem Awareness Score", importance: 0.144, category: "audience" },
  { feature: "CTA: Save for Later", importance: 0.098, category: "cta" },
  { feature: "Topic: Social Anxiety", importance: 0.082, category: "content" },
  { feature: "Posting Period: Night (22:00)", importance: 0.061, category: "temporal" },
  { feature: "Format: Short-form Reel", importance: 0.052, category: "content" },
  { feature: "Visual: Talking Head (Authentic)", importance: 0.038, category: "content" },
  { feature: "Video Length (Seconds)", importance: 0.032, category: "content" },
  { feature: "Sentiment Score", importance: 0.026, category: "audience" }
];

// 5. Feature Importance for Classification (Target: high_performer)
export const demoClassificationFeatureImportance: FeatureImportanceItem[] = [
  { feature: "Relatability Score", importance: 0.264, category: "audience" },
  { feature: "Problem Awareness Score", importance: 0.176, category: "audience" },
  { feature: "Hook: Relatable Pain Point", importance: 0.158, category: "hook" },
  { feature: "CTA: Share with a Friend", importance: 0.105, category: "cta" },
  { feature: "CTA: Save for Later", importance: 0.089, category: "cta" },
  { feature: "Topic: Academic Burnout", importance: 0.065, category: "content" },
  { feature: "Posting Period: Evening (18:00)", importance: 0.051, category: "temporal" },
  { feature: "Format: Carousel", importance: 0.042, category: "content" },
  { feature: "Caption: Deep Vulnerability", importance: 0.031, category: "content" },
  { feature: "Hook: Question-based", importance: 0.019, category: "hook" }
];

// 6. Confusion Matrix Data (Random Forest Test Set, n=60)
export const demoConfusionMatrix: ConfusionMatrixData = {
  tn: 35, // True Negative (Normal Performer predicted Normal)
  fp: 3,  // False Positive (Normal Performer predicted High)
  fn: 4,  // False Negative (High Performer predicted Normal)
  tp: 18  // True Positive (High Performer predicted High)
};

// 7. ROC Curve Points
export const demoRocCurve: RocCurvePoint[] = [
  { fpr: 0.00, tpr: 0.00 },
  { fpr: 0.02, tpr: 0.45 },
  { fpr: 0.04, tpr: 0.68 },
  { fpr: 0.08, tpr: 0.82 },
  { fpr: 0.12, tpr: 0.89 },
  { fpr: 0.18, tpr: 0.94 },
  { fpr: 0.28, tpr: 0.97 },
  { fpr: 0.45, tpr: 0.99 },
  { fpr: 1.00, tpr: 1.00 }
];

// 8. Actual vs Predicted Sample Pairs (Test Set, n=60)
export const demoActualVsPredicted: PredictionActualPair[] = Array.from({ length: 60 }, (_, i) => {
  let seedVal = (i + 1) * 31;
  const pseudo = () => {
    seedVal = (seedVal * 16807) % 2147483647;
    return (seedVal - 1) / 2147483646;
  };
  const actual = Math.floor(25 + pseudo() * 65);
  const error = (pseudo() - 0.48) * 9.5;
  const predicted = Number(Math.max(10, Math.min(99, actual + error)).toFixed(1));
  const residual = Number((actual - predicted).toFixed(1));
  const topics = ["Social Anxiety", "Academic Burnout", "Career Imposter Syndrome", "Dating & Relationships", "Procrastination & Focus", "Work-Life Balance"];
  return {
    actual,
    predicted,
    residual,
    topic: topics[i % topics.length]
  };
});

// 9. Classification Report
export const demoClassificationReport: ClassificationReportRow[] = [
  { className: "0 (Normal Performer)", precision: 0.90, recall: 0.92, f1_score: 0.91, support: 38 },
  { className: "1 (High Performer)", precision: 0.86, recall: 0.82, f1_score: 0.84, support: 22 },
  { className: "Macro Avg", precision: 0.88, recall: 0.87, f1_score: 0.87, support: 60 },
  { className: "Weighted Avg", precision: 0.89, recall: 0.88, f1_score: 0.88, support: 60 }
];

// 10. Correlation Rankings with Viral Score
export const demoCorrelationRankings: CorrelationRanking[] = [
  {
    metric: "Shares Count",
    correlationWithViralScore: 0.89,
    direction: "positive",
    strength: "Strong",
    description: "Highest positive correlation observed; social proof and distribution amplifier."
  },
  {
    metric: "Saves Count",
    correlationWithViralScore: 0.84,
    direction: "positive",
    strength: "Strong",
    description: "Strong signal of perceived long-term value and high personal utility."
  },
  {
    metric: "Relatability Score",
    correlationWithViralScore: 0.78,
    direction: "positive",
    strength: "Strong",
    description: "Emotional resonance directly associated with organic viral spread."
  },
  {
    metric: "Retention Rate (%)",
    correlationWithViralScore: 0.72,
    direction: "positive",
    strength: "Strong",
    description: "Strong association with algorithmic watch-time distribution."
  },
  {
    metric: "Problem Awareness Score",
    correlationWithViralScore: 0.68,
    direction: "positive",
    strength: "Moderate",
    description: "Content that explicitly articulates an unrecognized problem garners more engagement."
  },
  {
    metric: "Engagement Rate (%)",
    correlationWithViralScore: 0.65,
    direction: "positive",
    strength: "Moderate",
    description: "Aggregate interaction density per view."
  },
  {
    metric: "Comments Count",
    correlationWithViralScore: 0.58,
    direction: "positive",
    strength: "Moderate",
    description: "Discussion starter metrics indicating active community participation."
  },
  {
    metric: "Likes Count",
    correlationWithViralScore: 0.44,
    direction: "positive",
    strength: "Moderate",
    description: "Passive metric; weaker correlation than active saves or shares."
  },
  {
    metric: "Video Length (Seconds)",
    correlationWithViralScore: -0.22,
    direction: "negative",
    strength: "Weak",
    description: "Weak negative correlation; longer videos without strong hooks suffer lower retention."
  }
];

// 11. Statistical Hypothesis Tests (Task 6)
export const demoStatisticalTests: StatisticalTestResult[] = [
  {
    test_name: "One-Way ANOVA: Viral Score across Hook Types",
    hypothesis: "Hook type significantly impacts the mean viral score across content pieces.",
    variable_tested: "hook_type (5 categories) on viral_score",
    test_statistic_name: "F-Statistic",
    test_statistic_value: 18.74,
    p_value: 0.000001,
    degrees_of_freedom: "4, 295",
    alpha: 0.05,
    significant: true,
    conclusion: "Reject Null Hypothesis (H₀).",
    implication: "Observed differences in viral score between hook types are statistically significant and unlikely due to random variation."
  },
  {
    test_name: "Two-Sample Independent t-Test: High Performer Relatability",
    hypothesis: "High-performing content has a statistically higher mean relatability score than normal content.",
    variable_tested: "relatability_score between High (1) vs Normal (0) Performers",
    test_statistic_name: "t-Statistic",
    test_statistic_value: 7.92,
    p_value: 0.000004,
    degrees_of_freedom: 298,
    alpha: 0.05,
    significant: true,
    conclusion: "Reject Null Hypothesis (H₀).",
    implication: "Mean relatability is significantly elevated in high performers (μ₁ = 0.82 vs μ₀ = 0.54, p < 0.001)."
  },
  {
    test_name: "One-Way ANOVA: Engagement Rate by Posting Period",
    hypothesis: "Engagement rate differs significantly depending on the time of day posted.",
    variable_tested: "posting_period (4 windows) on engagement_rate",
    test_statistic_name: "F-Statistic",
    test_statistic_value: 6.42,
    p_value: 0.00031,
    degrees_of_freedom: "3, 296",
    alpha: 0.05,
    significant: true,
    conclusion: "Reject Null Hypothesis (H₀).",
    implication: "Evening (18:00) and Night (22:00) cohorts exhibited statistically higher engagement rates compared to Morning."
  },
  {
    test_name: "Chi-Square Test of Independence: CTA Type vs High Performer",
    hypothesis: "High performer classification is dependent on the type of Call-to-Action used.",
    variable_tested: "cta_type vs high_performer",
    test_statistic_name: "Chi-Square (χ²)",
    test_statistic_value: 24.18,
    p_value: 0.00007,
    degrees_of_freedom: 4,
    alpha: 0.05,
    significant: true,
    conclusion: "Reject Null Hypothesis (H₀).",
    implication: "'Save for Later' and 'Share with a Friend' CTAs had a statistically significant positive association with high-performer classification."
  }
];

// 12. Strategy Insights (Task 10 - strict academic language)
export const demoStrategyInsights: StrategyInsight[] = [
  {
    id: "insight-1",
    category: "topic",
    headline: "Vulnerability-Driven Mental Health Topics Showed Highest Viral Scores",
    supporting_metric: "Average Viral Score: 78.4 vs Dataset Average: 58.2",
    metric_value: "+34.7% vs Benchmark",
    explanation: "Content centered on 'Social Anxiety' and 'Career Imposter Syndrome' exhibited the highest average save-to-share ratios and viral scores in this dataset.",
    observed_effect: "Associated with increased peer-to-peer sharing and prolonged comment discussions.",
    tags: ["Topic Analysis", "Vulnerability", "Virality"]
  },
  {
    id: "insight-2",
    category: "hook",
    headline: "Relatable Pain Point Hooks Correlated with 28% Higher Retention",
    supporting_metric: "Average Retention Rate: 74.2% vs 57.8% for Question-based",
    metric_value: "74.2% Retention",
    explanation: "Opening content with an immediate, specific emotional struggle ('That sinking feeling when...') showed the strongest statistical association with sustained viewer retention.",
    observed_effect: "Associated with reduced early drop-off in the first 3 seconds.",
    tags: ["Hook Strategy", "Viewer Retention", "Audience Resonance"]
  },
  {
    id: "insight-3",
    category: "timing",
    headline: "Night (22:00) & Evening (18:00) Windows Outperformed Morning Posts",
    supporting_metric: "Average Engagement Rate: 9.8% at Night vs 6.1% in Morning",
    metric_value: "9.8% Avg Engagement",
    explanation: "Posts published during reflective evening and late-night windows were associated with higher comments and shares, likely matching times when users decompress.",
    observed_effect: "Observed pattern in exploratory data analysis.",
    tags: ["Temporal Patterns", "Posting Windows"]
  },
  {
    id: "insight-4",
    category: "cta",
    headline: "Utility-Focused CTAs ('Save for Later') Correlated with Algorithm Boost",
    supporting_metric: "High Performer Probability: 42% for 'Save' vs 14% for 'Follow'",
    metric_value: "3x Higher High-Performer Rate",
    explanation: "Directing the viewer to save the content for future reference or share with a friend was strongly associated with high-performer classification compared to generic follow requests.",
    observed_effect: "Positive association observed across both Carousels and Short-form Reels.",
    tags: ["Call to Action", "Algorithm Signals", "Saves"]
  },
  {
    id: "insight-5",
    category: "content_characteristic",
    headline: "Authentic 'Talking Head' Delivery Outpaced High-Production Graphics",
    supporting_metric: "Average Relatability Score: 0.79 vs 0.52 for Aesthetic Graphics",
    metric_value: "0.79 Relatability",
    explanation: "Unpolished, genuine direct-to-camera delivery was associated with significantly higher viewer sentiment scores and emotional validation triggers.",
    observed_effect: "Statistically significant in t-test comparisons (p < 0.01).",
    tags: ["Visual Style", "Authenticity", "Sentiment"]
  }
];
