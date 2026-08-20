import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis,
  AreaChart,
  Area,
  Cell,
} from 'recharts';
import {
  Filter,
  RotateCcw,
  BarChart3,
  Flame,
  Clock,
  Zap,
  TrendingUp,
  Eye,
  Percent,
  Bookmark,
  Share2,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { KpiCard } from '../common/KpiCard';
import { ChartCard } from '../common/ChartCard';
import { SectionHeader } from '../common/SectionHeader';

export const AnalyticsDashboard: React.FC = () => {
  const { posts, filteredPosts, filters, updateFilter, resetFilters, filteredKpis } = useData();

  // Extract unique filter options from the dataset
  const filterOptions = useMemo(() => {
    const topics = Array.from(new Set(posts.map(p => p.topic))).filter(Boolean);
    const formats = Array.from(new Set(posts.map(p => p.content_format))).filter(Boolean);
    const periods = Array.from(new Set(posts.map(p => p.posting_period))).filter(Boolean);
    const hooks = Array.from(new Set(posts.map(p => p.hook_type))).filter(Boolean);
    const ctas = Array.from(new Set(posts.map(p => p.cta_type))).filter(Boolean);
    return { topics, formats, periods, hooks, ctas };
  }, [posts]);

  // Active filter count
  const activeFilterCount = Object.entries(filters).filter(
    ([k, v]) => k !== 'searchQuery' && v !== 'all'
  ).length;

  // 1. Chart Data: Engagement by Topic
  const engagementByTopic = useMemo(() => {
    const map: { [key: string]: { total: number; sumEngagement: number } } = {};
    filteredPosts.forEach(p => {
      if (!map[p.topic]) map[p.topic] = { total: 0, sumEngagement: 0 };
      map[p.topic].total += 1;
      map[p.topic].sumEngagement += p.engagement_rate;
    });
    return Object.keys(map).map(topic => ({
      topic,
      avgEngagement: Number((map[topic].sumEngagement / map[topic].total).toFixed(2)),
      count: map[topic].total,
    })).sort((a, b) => b.avgEngagement - a.avgEngagement);
  }, [filteredPosts]);

  // 2. Chart Data: Viral Score by Topic
  const viralByTopic = useMemo(() => {
    const map: { [key: string]: { total: number; sumViral: number } } = {};
    filteredPosts.forEach(p => {
      if (!map[p.topic]) map[p.topic] = { total: 0, sumViral: 0 };
      map[p.topic].total += 1;
      map[p.topic].sumViral += p.viral_score;
    });
    return Object.keys(map).map(topic => ({
      topic,
      avgViral: Number((map[topic].sumViral / map[topic].total).toFixed(1)),
      count: map[topic].total,
    })).sort((a, b) => b.avgViral - a.avgViral);
  }, [filteredPosts]);

  // 3. Chart Data: Viral Score by Posting Period
  const viralByPeriod = useMemo(() => {
    const map: { [key: string]: { total: number; sumViral: number; sumEngagement: number } } = {};
    filteredPosts.forEach(p => {
      if (!map[p.posting_period]) map[p.posting_period] = { total: 0, sumViral: 0, sumEngagement: 0 };
      map[p.posting_period].total += 1;
      map[p.posting_period].sumViral += p.viral_score;
      map[p.posting_period].sumEngagement += p.engagement_rate;
    });
    return Object.keys(map).map(period => ({
      period,
      avgViral: Number((map[period].sumViral / map[period].total).toFixed(1)),
      avgEngagement: Number((map[period].sumEngagement / map[period].total).toFixed(2)),
      count: map[period].total,
    }));
  }, [filteredPosts]);

  // 4. Chart Data: Retention by Hook Type
  const retentionByHook = useMemo(() => {
    const map: { [key: string]: { total: number; sumRetention: number } } = {};
    filteredPosts.forEach(p => {
      if (!map[p.hook_type]) map[p.hook_type] = { total: 0, sumRetention: 0 };
      map[p.hook_type].total += 1;
      map[p.hook_type].sumRetention += p.retention_rate;
    });
    return Object.keys(map).map(hook => ({
      hook,
      avgRetention: Number((map[hook].sumRetention / map[hook].total).toFixed(1)),
      count: map[hook].total,
    })).sort((a, b) => b.avgRetention - a.avgRetention);
  }, [filteredPosts]);

  // 5. Chart Data: Viral Score by CTA Type
  const viralByCta = useMemo(() => {
    const map: { [key: string]: { total: number; sumViral: number } } = {};
    filteredPosts.forEach(p => {
      if (!map[p.cta_type]) map[p.cta_type] = { total: 0, sumViral: 0 };
      map[p.cta_type].total += 1;
      map[p.cta_type].sumViral += p.viral_score;
    });
    return Object.keys(map).map(cta => ({
      cta,
      avgViral: Number((map[cta].sumViral / map[cta].total).toFixed(1)),
      count: map[cta].total,
    })).sort((a, b) => b.avgViral - a.avgViral);
  }, [filteredPosts]);

  // 6. Chart Data: Views vs Engagement Rate (Scatter)
  const viewsVsEngagement = useMemo(() => {
    return filteredPosts.slice(0, 120).map(p => ({
      views: p.views,
      engagement: p.engagement_rate,
      viralScore: p.viral_score,
      topic: p.topic,
      isHigh: p.high_performer === 1,
    }));
  }, [filteredPosts]);

  // 7. Chart Data: Viral Score Distribution
  const viralDistribution = useMemo(() => {
    const bins: { [key: string]: number } = {
      '10-29': 0,
      '30-49': 0,
      '50-69': 0,
      '70-84': 0,
      '85-100': 0,
    };
    filteredPosts.forEach(p => {
      const v = p.viral_score;
      if (v < 30) bins['10-29']++;
      else if (v < 50) bins['30-49']++;
      else if (v < 70) bins['50-69']++;
      else if (v < 85) bins['70-84']++;
      else bins['85-100']++;
    });
    return Object.keys(bins).map(bin => ({
      range: bin,
      count: bins[bin],
    }));
  }, [filteredPosts]);

  // Chart theme custom tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-xl text-xs space-y-1">
          <div className="font-bold text-white">{label || payload[0].payload.topic || payload[0].payload.hook}</div>
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color || entry.fill }} />
              <span className="text-slate-400 capitalize">{entry.name}:</span>
              <span className="font-mono font-bold text-white">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title="Exploratory Analytics Dashboard"
        subtitle="Task 4: Interactive exploration of content variables, engagement metrics, and distribution patterns."
        badge={`${filteredPosts.length} of ${posts.length} Posts`}
        action={
          activeFilterCount > 0 && (
            <button
              onClick={resetFilters}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs border border-slate-700 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset {activeFilterCount} Filter{activeFilterCount > 1 ? 's' : ''}</span>
            </button>
          )
        }
      />

      {/* Interactive Filters Bar */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 shadow-lg shadow-slate-950/40">
        <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-brand-400 mb-3">
          <Filter className="w-4 h-4" />
          <span>Interactive Dataset Filters</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {/* Topic Filter */}
          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1">Topic</label>
            <select
              value={filters.topic}
              onChange={e => updateFilter('topic', e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option value="all">All Topics ({filterOptions.topics.length})</option>
              {filterOptions.topics.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          {/* Content Format Filter */}
          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1">Format</label>
            <select
              value={filters.content_format}
              onChange={e => updateFilter('content_format', e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option value="all">All Formats</option>
              {filterOptions.formats.map(f => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>

          {/* Posting Period Filter */}
          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1">Posting Window</label>
            <select
              value={filters.posting_period}
              onChange={e => updateFilter('posting_period', e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option value="all">All Periods</option>
              {filterOptions.periods.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* Hook Type Filter */}
          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1">Hook Type</label>
            <select
              value={filters.hook_type}
              onChange={e => updateFilter('hook_type', e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option value="all">All Hooks</option>
              {filterOptions.hooks.map(h => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
          </div>

          {/* CTA Type Filter */}
          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1">CTA Type</label>
            <select
              value={filters.cta_type}
              onChange={e => updateFilter('cta_type', e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option value="all">All CTAs</option>
              {filterOptions.ctas.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* High Performer Filter */}
          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1">High Performer</label>
            <select
              value={filters.high_performer}
              onChange={e => updateFilter('high_performer', e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option value="all">All Classes</option>
              <option value="1">High Performers (1)</option>
              <option value="0">Normal Performers (0)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Dynamic Filtered KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KpiCard
          title="Matching Content"
          value={filteredKpis.totalVideos}
          subtitle={`of ${posts.length} total dataset`}
          icon={TrendingUp}
          color="brand"
        />
        <KpiCard
          title="Average Views"
          value={filteredKpis.avgViews.toLocaleString()}
          subtitle="Cohort mean views"
          icon={Eye}
          color="cyan"
        />
        <KpiCard
          title="Avg Engagement"
          value={`${filteredKpis.avgEngagementRate}%`}
          subtitle="Interaction percentage"
          icon={Percent}
          color="purple"
        />
        <KpiCard
          title="Avg Retention"
          value={`${filteredKpis.avgRetentionRate}%`}
          subtitle="Watch completion rate"
          icon={Clock}
          color="emerald"
        />
        <KpiCard
          title="Avg Viral Score"
          value={filteredKpis.avgViralScore}
          subtitle="Weighted virality metric"
          icon={Flame}
          color="rose"
        />
      </div>

      {/* 7 Interactive Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Engagement Rate by Topic */}
        <ChartCard
          title="Engagement Rate by Topic (%)"
          subtitle="Mean interaction percentage across content categories"
          icon={Zap}
          badge="EDA"
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={engagementByTopic} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="topic" stroke="#64748b" tick={{ fontSize: 10 }} interval={0} angle={-15} textAnchor="end" />
              <YAxis stroke="#64748b" tick={{ fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="avgEngagement" name="Avg Engagement %" fill="#0c8ee9" radius={[6, 6, 0, 0]}>
                {engagementByTopic.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#38bdf8' : '#0c8ee9'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* 2. Viral Score by Topic */}
        <ChartCard
          title="Viral Score by Topic"
          subtitle="Mean calculated viral coefficient by subject matter"
          icon={Flame}
          badge="Virality"
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={viralByTopic} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="topic" stroke="#64748b" tick={{ fontSize: 10 }} interval={0} angle={-15} textAnchor="end" />
              <YAxis stroke="#64748b" tick={{ fontSize: 10 }} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="avgViral" name="Avg Viral Score" fill="#a855f7" radius={[6, 6, 0, 0]}>
                {viralByTopic.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#c084fc' : '#a855f7'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* 3. Viral Score by Posting Period */}
        <ChartCard
          title="Viral Score by Posting Period"
          subtitle="Impact of time-of-day windows on virality"
          icon={Clock}
          badge="Timing"
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={viralByPeriod} margin={{ top: 10, right: 10, left: -20, bottom: 15 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="period" stroke="#64748b" tick={{ fontSize: 10 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10 }} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="avgViral" name="Avg Viral Score" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* 4. Retention Rate by Hook Type */}
        <ChartCard
          title="Viewer Retention Rate by Hook Type (%)"
          subtitle="Association between initial 3-second hook and watch completion"
          icon={BarChart3}
          badge="Retention"
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={retentionByHook} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="hook" stroke="#64748b" tick={{ fontSize: 10 }} interval={0} angle={-15} textAnchor="end" />
              <YAxis stroke="#64748b" tick={{ fontSize: 10 }} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="avgRetention" name="Avg Retention %" fill="#f59e0b" radius={[6, 6, 0, 0]}>
                {retentionByHook.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#fbbf24' : '#f59e0b'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* 5. Viral Score by CTA Type */}
        <ChartCard
          title="Viral Score by Call-To-Action Type"
          subtitle="Association between explicit user prompt and overall performance"
          icon={Bookmark}
          badge="CTA"
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={viralByCta} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="cta" stroke="#64748b" tick={{ fontSize: 10 }} interval={0} angle={-15} textAnchor="end" />
              <YAxis stroke="#64748b" tick={{ fontSize: 10 }} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="avgViral" name="Avg Viral Score" fill="#ec4899" radius={[6, 6, 0, 0]}>
                {viralByCta.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#f472b6' : '#ec4899'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* 6. Views vs Engagement Rate (Scatter Plot) */}
        <ChartCard
          title="Views vs. Engagement Rate (%)"
          subtitle="Distribution of reach against interaction density"
          icon={Share2}
          badge="Correlation"
        >
          <ResponsiveContainer width="100%" height={260}>
            <ScatterChart margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis type="number" dataKey="views" name="Views" stroke="#64748b" tick={{ fontSize: 10 }} unit="" />
              <YAxis type="number" dataKey="engagement" name="Engagement %" stroke="#64748b" tick={{ fontSize: 10 }} unit="%" />
              <ZAxis type="number" dataKey="viralScore" range={[40, 200]} name="Viral Score" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomTooltip />} />
              <Scatter name="Posts" data={viewsVsEngagement} fill="#06b6d4">
                {viewsVsEngagement.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.isHigh ? '#10b981' : '#38bdf8'} opacity={0.8} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* 7. Viral Score Distribution */}
        <ChartCard
          title="Viral Score Distribution"
          subtitle="Frequency histogram of calculated viral scores across cohort"
          icon={TrendingUp}
          badge="Task 4"
          className="lg:col-span-2"
        >
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={viralDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
              <defs>
                <linearGradient id="viralDist" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="range" stroke="#64748b" tick={{ fontSize: 10 }} label={{ value: 'Viral Score Range (0 - 100)', position: 'insideBottom', offset: -5, fill: '#64748b', fontSize: 10 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="count" name="Video Count" stroke="#8b5cf6" fillOpacity={1} fill="url(#viralDist)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
};
