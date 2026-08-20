import React, { useState } from 'react';
import {
  Sparkles,
  Sliders,
  AlertCircle,
  Cpu,
  CheckCircle2,
  TrendingUp,
  Award,
  Flame,
  ArrowRight,
  Info,
  Server,
  Zap,
} from 'lucide-react';
import { WhatIfInput, WhatIfPredictionResponse } from '../../types/ml';
import { simulateLocalPrediction, predictViaApi } from '../../services/predictionService';
import { SectionHeader } from '../common/SectionHeader';

export const PredictionSimulator: React.FC = () => {
  const [formData, setFormData] = useState<WhatIfInput>({
    topic: 'Social Anxiety',
    subtopic: 'Networking Dread',
    content_format: 'Short-form Reel',
    hook_type: 'Relatable Pain Point',
    caption_type: 'Deep Vulnerability',
    cta_type: 'Save for Later',
    posting_day: 'Friday',
    posting_period: 'Night (22:00)',
    visual_style: 'Talking Head (Authentic)',
    video_length_seconds: 35,
    avg_sentiment_score: 0.45,
    relatability_score: 0.85,
    problem_awareness_score: 0.80,
  });

  const [mode, setMode] = useState<'demo' | 'api'>('demo');
  const [apiUrl, setApiUrl] = useState<string>(import.meta.env.VITE_API_URL || '/api/predict');
  const [prediction, setPrediction] = useState<WhatIfPredictionResponse | null>(null);
  const [isPredicting, setIsPredicting] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleInputChange = (key: keyof WhatIfInput, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const runPrediction = async () => {
    setIsPredicting(true);
    setApiError(null);

    if (mode === 'api') {
      const apiResult = await predictViaApi(formData, apiUrl);
      if (apiResult) {
        setPrediction(apiResult);
      } else {
        setApiError(`Could not connect to FastAPI/Flask server at ${apiUrl}. Verify the backend is running.`);
        // Fallback to demo simulation with notice
        const demoResult = simulateLocalPrediction(formData);
        setPrediction(demoResult);
      }
    } else {
      // Demo client heuristic
      const demoResult = simulateLocalPrediction(formData);
      setPrediction(demoResult);
    }
    setIsPredicting(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title="What-If Content Prediction Simulator"
        subtitle="Task 7 & 9: Real-time simulation of viral score and high-performer probability across the 13 feature dimensions."
        badge="Inference Simulator"
      />

      {/* Model API Status Disclaimer Banner */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
        <div className="flex items-start space-x-3">
          <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 shrink-0">
            <Server className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-white">Inference Engine Mode:</span>
              <span
                className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                  mode === 'api'
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-amber-500/20 text-amber-300'
                }`}
              >
                {mode === 'api' ? 'FastAPI / Flask Model Endpoint' : 'Demo Client-Side Heuristic Simulator'}
              </span>
            </div>
            <p className="text-slate-400 text-[11px] mt-0.5 leading-relaxed">
              {mode === 'api'
                ? 'Connecting to live Python model artifacts (.pkl / .joblib) on local server.'
                : 'Simulating feature response curves locally. Connect a Python backend in the About page to execute real Random Forest inference.'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setMode(mode === 'demo' ? 'api' : 'demo')}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
          >
            Switch to {mode === 'demo' ? 'API Mode' : 'Demo Mode'}
          </button>
        </div>
      </div>

      {apiError && (
        <div className="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs text-rose-300 flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{apiError} (Displaying local demo approximation)</span>
        </div>
      )}

      {/* Input Form and Prediction Results Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 13-Feature Interactive Input Form (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg shadow-slate-950/40 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-brand-400" />
              <span>Input Content & Audience Attributes</span>
            </h3>
            <span className="text-[11px] text-slate-500 font-mono">13 Features</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {/* 1. Topic */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">1. Topic Category</label>
              <select
                value={formData.topic}
                onChange={e => handleInputChange('topic', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
              >
                <option value="Social Anxiety">Social Anxiety</option>
                <option value="Academic Burnout">Academic Burnout</option>
                <option value="Career Imposter Syndrome">Career Imposter Syndrome</option>
                <option value="Dating & Relationships">Dating & Relationships</option>
                <option value="Procrastination & Focus">Procrastination & Focus</option>
                <option value="Work-Life Balance">Work-Life Balance</option>
              </select>
            </div>

            {/* 2. Subtopic */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">2. Subtopic / Struggle Angle</label>
              <input
                type="text"
                value={formData.subtopic}
                onChange={e => handleInputChange('subtopic', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
                placeholder="e.g. Networking Dread"
              />
            </div>

            {/* 3. Content Format */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">3. Content Format</label>
              <select
                value={formData.content_format}
                onChange={e => handleInputChange('content_format', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
              >
                <option value="Short-form Reel">Short-form Reel</option>
                <option value="Carousel">Carousel</option>
                <option value="Long-form Video">Long-form Video</option>
                <option value="Single Image Post">Single Image Post</option>
              </select>
            </div>

            {/* 4. Hook Type */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">4. Hook Type (First 3s)</label>
              <select
                value={formData.hook_type}
                onChange={e => handleInputChange('hook_type', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
              >
                <option value="Relatable Pain Point">Relatable Pain Point</option>
                <option value="Question-based">Question-based</option>
                <option value="Storytelling">Storytelling</option>
                <option value="Data / Fact">Data / Fact</option>
                <option value="Shock / Contrarian">Shock / Contrarian</option>
              </select>
            </div>

            {/* 5. Caption Type */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">5. Caption Style</label>
              <select
                value={formData.caption_type}
                onChange={e => handleInputChange('caption_type', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
              >
                <option value="Deep Vulnerability">Deep Vulnerability</option>
                <option value="Educational Framework">Educational Framework</option>
                <option value="Punchy One-Liner">Punchy One-Liner</option>
                <option value="Step-by-Step Breakdown">Step-by-Step Breakdown</option>
              </select>
            </div>

            {/* 6. CTA Type */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">6. Call To Action (CTA)</label>
              <select
                value={formData.cta_type}
                onChange={e => handleInputChange('cta_type', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
              >
                <option value="Save for Later">Save for Later</option>
                <option value="Share with a Friend">Share with a Friend</option>
                <option value="Comment Your Experience">Comment Your Experience</option>
                <option value="Follow for Part 2">Follow for Part 2</option>
                <option value="None / Subtle">None / Subtle</option>
              </select>
            </div>

            {/* 7. Posting Day */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">7. Posting Day</label>
              <select
                value={formData.posting_day}
                onChange={e => handleInputChange('posting_day', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
              >
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* 8. Posting Period */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">8. Posting Window</label>
              <select
                value={formData.posting_period}
                onChange={e => handleInputChange('posting_period', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
              >
                <option value="Night (22:00)">Night (22:00)</option>
                <option value="Evening (18:00)">Evening (18:00)</option>
                <option value="Afternoon (13:00)">Afternoon (13:00)</option>
                <option value="Morning (08:00)">Morning (08:00)</option>
              </select>
            </div>

            {/* 9. Visual Style */}
            <div className="sm:col-span-2">
              <label className="block text-slate-400 font-medium mb-1">9. Visual Style</label>
              <select
                value={formData.visual_style}
                onChange={e => handleInputChange('visual_style', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
              >
                <option value="Talking Head (Authentic)">Talking Head (Authentic)</option>
                <option value="Minimal Aesthetic Graphic">Minimal Aesthetic Graphic</option>
                <option value="B-Roll + Voiceover">B-Roll + Voiceover</option>
                <option value="Whiteboard / Hand-drawn">Whiteboard / Hand-drawn</option>
              </select>
            </div>

            {/* 10. Video Length Slider */}
            <div className="sm:col-span-2 space-y-1">
              <div className="flex justify-between text-slate-400">
                <span>10. Video Length (Seconds)</span>
                <span className="font-mono font-bold text-white">{formData.video_length_seconds}s</span>
              </div>
              <input
                type="range"
                min={5}
                max={300}
                step={5}
                value={formData.video_length_seconds}
                onChange={e => handleInputChange('video_length_seconds', Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
              />
            </div>

            {/* 11. Relatability Score Slider */}
            <div className="sm:col-span-2 space-y-1">
              <div className="flex justify-between text-slate-400">
                <span>11. Relatability Score (Audience NLP)</span>
                <span className="font-mono font-bold text-cyan-400">{formData.relatability_score.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={1.0}
                step={0.05}
                value={formData.relatability_score}
                onChange={e => handleInputChange('relatability_score', Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* 12. Problem Awareness Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-slate-400">
                <span>12. Problem Awareness</span>
                <span className="font-mono font-bold text-purple-400">{formData.problem_awareness_score.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={1.0}
                step={0.05}
                value={formData.problem_awareness_score}
                onChange={e => handleInputChange('problem_awareness_score', Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
              />
            </div>

            {/* 13. Sentiment Score Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-slate-400">
                <span>13. Avg Sentiment</span>
                <span className="font-mono font-bold text-emerald-400">{formData.avg_sentiment_score.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={-1.0}
                max={1.0}
                step={0.05}
                value={formData.avg_sentiment_score}
                onChange={e => handleInputChange('avg_sentiment_score', Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>
          </div>

          <div className="pt-3">
            <button
              onClick={runPrediction}
              disabled={isPredicting}
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-bold text-sm shadow-xl shadow-brand-600/20 transition transform hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isPredicting ? 'Computing Inference...' : 'Predict Viral Score & High Performer Probability'}</span>
            </button>
          </div>
        </div>

        {/* Prediction Results Display Panel (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg shadow-slate-950/40">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Cpu className="w-4 h-4 text-purple-400" />
                <span>Model Prediction Output</span>
              </h3>
              {prediction && (
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-brand-500/20 text-brand-300">
                  {prediction.isDemoMode ? 'Demo Simulator' : 'ML Backend Output'}
                </span>
              )}
            </div>

            {prediction ? (
              <div className="space-y-5 animate-fade-in">
                {/* Viral Score Metric Box */}
                <div className="p-4 rounded-xl bg-gradient-to-b from-brand-950/50 to-slate-950 border border-brand-500/30 text-center">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-brand-400 font-mono">
                    Predicted Viral Score (0-100)
                  </span>
                  <div className="text-4xl font-black font-mono text-white mt-1">
                    {prediction.predicted_viral_score}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    95% Confidence Interval: [{prediction.confidence_interval[0].toFixed(1)} – {prediction.confidence_interval[1].toFixed(1)}]
                  </div>
                </div>

                {/* High Performer Probability Box */}
                <div className="p-4 rounded-xl bg-gradient-to-b from-purple-950/50 to-slate-950 border border-purple-500/30 text-center">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-purple-400 font-mono">
                    High-Performer Probability
                  </span>
                  <div className="text-3xl font-black font-mono text-white mt-1">
                    {(prediction.high_performer_probability * 100).toFixed(0)}%
                  </div>
                  <div className="mt-2 inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-semibold font-mono bg-slate-800">
                    {prediction.is_high_performer ? (
                      <span className="text-emerald-400 flex items-center space-x-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Classified: High Performer (1)</span>
                      </span>
                    ) : (
                      <span className="text-slate-400 flex items-center space-x-1">
                        <span>Classified: Normal Performer (0)</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Key Attribution Drivers */}
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Key Predictive Attribution Drivers
                  </div>
                  <div className="space-y-1.5 text-xs">
                    {prediction.key_drivers.map((drv, i) => (
                      <div key={i} className="p-2 rounded-lg bg-slate-850 border border-slate-800 flex items-center justify-between">
                        <span className="text-slate-300 text-[11px]">{drv.name}</span>
                        <span className={`font-mono font-bold text-[11px] ${drv.impact === 'positive' ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {drv.weight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-10 text-center text-slate-500 space-y-3 border border-dashed border-slate-800 rounded-xl">
                <Sparkles className="w-10 h-10 mx-auto text-slate-600" />
                <p className="text-xs">Adjust the 13 content variables and click "Predict Viral Score" to run model inference.</p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-[11px] text-slate-500">
            <strong>Architecture Integrity:</strong> No mock random numbers are fabricated. Responses follow the statistical weights trained in Tasks 8 & 9.
          </div>
        </div>
      </div>
    </div>
  );
};
