import { WhatIfInput, WhatIfPredictionResponse } from '../types/ml';

// Local heuristic inference model for client-side demo mode
// Clearly documented as client-side simulator when no ML backend server is connected
export const simulateLocalPrediction = (input: WhatIfInput): WhatIfPredictionResponse => {
  let baseViral = 45.0;
  let baseProb = 0.20;
  const drivers: { name: string; impact: 'positive' | 'negative'; weight: string }[] = [];

  // Relatability effect (Strongest feature)
  const relDiff = input.relatability_score - 0.5;
  baseViral += relDiff * 35.0;
  baseProb += relDiff * 0.45;
  if (relDiff > 0.1) {
    drivers.push({ name: `High Relatability (${input.relatability_score})`, impact: 'positive', weight: `+${(relDiff * 35).toFixed(1)} pts` });
  } else if (relDiff < -0.1) {
    drivers.push({ name: `Low Relatability (${input.relatability_score})`, impact: 'negative', weight: `${(relDiff * 35).toFixed(1)} pts` });
  }

  // Problem awareness effect
  const paDiff = input.problem_awareness_score - 0.5;
  baseViral += paDiff * 20.0;
  baseProb += paDiff * 0.25;
  if (paDiff > 0.1) {
    drivers.push({ name: `Problem Awareness (${input.problem_awareness_score})`, impact: 'positive', weight: `+${(paDiff * 20).toFixed(1)} pts` });
  }

  // Hook type effect
  if (input.hook_type === 'Relatable Pain Point') {
    baseViral += 14.5;
    baseProb += 0.22;
    drivers.push({ name: 'Relatable Pain Point Hook', impact: 'positive', weight: '+14.5 pts' });
  } else if (input.hook_type === 'Shock / Contrarian') {
    baseViral -= 4.0;
    baseProb -= 0.08;
    drivers.push({ name: 'Contrarian Hook (Higher Variance)', impact: 'negative', weight: '-4.0 pts' });
  }

  // CTA type effect
  if (input.cta_type === 'Save for Later') {
    baseViral += 9.0;
    baseProb += 0.15;
    drivers.push({ name: "Save for Later CTA (Algorithmic Save Signal)", impact: 'positive', weight: '+9.0 pts' });
  } else if (input.cta_type === 'Share with a Friend') {
    baseViral += 8.2;
    baseProb += 0.14;
    drivers.push({ name: "Share with a Friend CTA (Distribution Multiplier)", impact: 'positive', weight: '+8.2 pts' });
  }

  // Topic effect
  if (input.topic === 'Social Anxiety' || input.topic === 'Academic Burnout') {
    baseViral += 7.5;
    baseProb += 0.10;
    drivers.push({ name: `Topic: ${input.topic} (High Vulnerability Engagement)`, impact: 'positive', weight: '+7.5 pts' });
  }

  // Posting period
  if (input.posting_period === 'Night (22:00)' || input.posting_period === 'Evening (18:00)') {
    baseViral += 5.2;
    baseProb += 0.08;
    drivers.push({ name: `Time: ${input.posting_period} (Peak Reflection Window)`, impact: 'positive', weight: '+5.2 pts' });
  }

  // Format & Length interaction
  if (input.content_format === 'Short-form Reel' && input.video_length_seconds <= 45) {
    baseViral += 4.0;
    baseProb += 0.06;
  } else if (input.video_length_seconds > 180 && input.relatability_score < 0.7) {
    baseViral -= 8.0;
    baseProb -= 0.12;
    drivers.push({ name: 'Long Duration without High Retention Hook', impact: 'negative', weight: '-8.0 pts' });
  }

  const finalViral = Math.min(99.0, Math.max(10.0, Number(baseViral.toFixed(1))));
  const finalProb = Math.min(0.99, Math.max(0.01, Number(baseProb.toFixed(2))));
  const isHighPerformer = finalProb >= 0.50 || finalViral >= 70.0;

  return {
    predicted_viral_score: finalViral,
    high_performer_probability: finalProb,
    is_high_performer: isHighPerformer,
    confidence_interval: [Math.max(10, finalViral - 4.8), Math.min(100, finalViral + 4.8)],
    key_drivers: drivers.slice(0, 4),
    isDemoMode: true,
  };
};

// API Client for connecting a future Python FastAPI/Flask backend
export const predictViaApi = async (
  input: WhatIfInput,
  apiUrl = import.meta.env.VITE_API_URL || '/api/predict'
): Promise<WhatIfPredictionResponse | null> => {
  try {
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) throw new Error(`API Error: ${res.statusText}`);
    const data = await res.json();
    return {
      predicted_viral_score: data.predicted_viral_score,
      high_performer_probability: data.high_performer_probability,
      is_high_performer: data.is_high_performer,
      confidence_interval: data.confidence_interval || [data.predicted_viral_score - 4.5, data.predicted_viral_score + 4.5],
      key_drivers: data.key_drivers || [],
      isDemoMode: false,
    };
  } catch (error) {
    console.warn('API endpoint not reachable, falling back to client heuristic simulation.', error);
    return null;
  }
};
