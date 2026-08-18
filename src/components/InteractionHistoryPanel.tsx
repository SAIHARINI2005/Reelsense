import React, { useMemo } from 'react';
import { InteractionHistoryItem } from '../types';
import {
  History,
  Heart,
  Bookmark,
  Share2,
  RotateCcw,
  SkipForward,
  Activity,
  Zap,
  TrendingUp
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';
import { soundEffects } from '../utils/audioEffects';

interface InteractionHistoryPanelProps {
  history: InteractionHistoryItem[];
  currentReelId: string;
  onSelectReel: (reelId: string) => void;
  onTriggerTrapDemo: () => void;
  isTrapActive: boolean;
}

export const InteractionHistoryPanel: React.FC<InteractionHistoryPanelProps> = ({
  history,
  currentReelId,
  onSelectReel,
  onTriggerTrapDemo,
  isTrapActive
}) => {
  // Display last 8 interactions (most recent first for list)
  const last8Interactions = useMemo(() => {
    return [...history].slice(0, 8);
  }, [history]);

  // Compute chronological trend data for the sparkline (oldest -> newest)
  const sparklineData = useMemo(() => {
    const reversed = [...last8Interactions].reverse();
    return reversed.map((item, idx) => {
      // Calculate interest intensity (0 to 100) based on weighted signals
      let intensity = item.watchPercentage * 0.6;
      if (item.liked) intensity += 15;
      if (item.saved) intensity += 15;
      if (item.shared) intensity += 10;
      if (item.replays > 0) intensity += Math.min(20, item.replays * 10);
      if (item.skipped) intensity = Math.min(intensity, item.watchPercentage * 0.4);

      intensity = Math.min(100, Math.max(10, Math.round(intensity)));

      return {
        step: `#${idx + 1}`,
        reelId: item.reelId,
        title: item.reelTitle,
        category: item.categoryBadge,
        watchPercentage: item.watchPercentage,
        intensity
      };
    });
  }, [last8Interactions]);

  // Compute summary stats
  const totalWatched = history.length;
  const avgWatchPct =
    history.length > 0
      ? Math.round(
          history.reduce((sum, item) => sum + item.watchPercentage, 0) /
            history.length
        )
      : 100;
  const totalLikes = history.filter((i) => i.liked).length;
  const totalSaves = history.filter((i) => i.saved).length;
  const totalShares = history.filter((i) => i.shared).length;
  const totalReplays = history.reduce((sum, i) => sum + (i.replays || 0), 0);

  // Latest intensity score
  const latestIntensity =
    sparklineData.length > 0
      ? sparklineData[sparklineData.length - 1].intensity
      : 85;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-2xs">
            <History className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 leading-none">
              Interaction History Panel
            </h3>
            <p className="text-[11px] text-slate-400 font-medium mt-0.5">
              Live multi-touchpoint watch telemetry · Last 8 interactions
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              onTriggerTrapDemo();
              soundEffects.playTrapTriggered();
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold border transition-all ${
              isTrapActive
                ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-2xs'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Zap
              className={`w-3 h-3 ${
                isTrapActive ? 'text-amber-500 fill-amber-500' : 'text-amber-600'
              }`}
            />
            <span>
              {isTrapActive ? 'Trap Stream Active' : 'Load Trap Example (4 Reels)'}
            </span>
          </button>
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-center">
        <div className="space-y-0.5">
          <span className="text-[9px] uppercase font-bold text-slate-400 block">
            Watched
          </span>
          <span className="text-xs font-bold text-slate-900">{totalWatched}</span>
        </div>
        <div className="space-y-0.5">
          <span className="text-[9px] uppercase font-bold text-slate-400 block">
            Avg Watch %
          </span>
          <span className="text-xs font-bold text-indigo-600">{avgWatchPct}%</span>
        </div>
        <div className="space-y-0.5">
          <span className="text-[9px] uppercase font-bold text-slate-400 block">
            Likes
          </span>
          <span className="text-xs font-bold text-rose-600">{totalLikes}</span>
        </div>
        <div className="space-y-0.5">
          <span className="text-[9px] uppercase font-bold text-slate-400 block">
            Saves
          </span>
          <span className="text-xs font-bold text-amber-600">{totalSaves}</span>
        </div>
        <div className="space-y-0.5">
          <span className="text-[9px] uppercase font-bold text-slate-400 block">
            Shares
          </span>
          <span className="text-xs font-bold text-cyan-700">{totalShares}</span>
        </div>
        <div className="space-y-0.5">
          <span className="text-[9px] uppercase font-bold text-slate-400 block">
            Replays
          </span>
          <span className="text-xs font-bold text-purple-700">{totalReplays}</span>
        </div>
      </div>

      {/* Mini Sparkline Chart: Interest Intensity Trend over Last 8 Interactions */}
      <div className="bg-slate-50/80 rounded-lg border border-slate-200/80 p-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
            <TrendingUp className="w-3.5 h-3.5 text-indigo-600" />
            <span>Interest Intensity Trend</span>
            <span className="text-[10px] font-normal text-slate-400">
              (Last {sparklineData.length} interactions)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-indigo-600 bg-indigo-50 border border-indigo-200/60 px-1.5 py-0.5 rounded">
              Current: {latestIntensity}%
            </span>
          </div>
        </div>

        {/* Recharts Mini Sparkline Area Chart */}
        <div className="h-16 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={sparklineData}
              margin={{ top: 4, right: 6, left: 6, bottom: 2 }}
            >
              <defs>
                <linearGradient id="intensityGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="step" hide />
              <YAxis domain={[0, 100]} hide />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-slate-900 text-white text-[11px] p-2 rounded-md shadow-lg border border-slate-700 space-y-0.5 pointer-events-none z-50">
                        <div className="font-bold text-indigo-300 truncate max-w-[200px]">
                          {data.title}
                        </div>
                        <div className="text-[10px] text-slate-300 flex items-center justify-between gap-2">
                          <span>{data.category}</span>
                          <span className="font-mono text-emerald-400">
                            Watch: {data.watchPercentage}%
                          </span>
                        </div>
                        <div className="text-[10px] font-mono text-amber-300 font-bold">
                          Intensity: {data.intensity}%
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="intensity"
                stroke="#4f46e5"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#intensityGradient)"
                dot={{ r: 2.5, fill: '#4f46e5', strokeWidth: 1, stroke: '#ffffff' }}
                activeDot={{ r: 4.5, fill: '#6366f1', strokeWidth: 1.5, stroke: '#ffffff' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Last 8 Reel Interactions List */}
      <div className="space-y-2.5">
        {last8Interactions.map((item, index) => {
          const isCurrentlyActive = item.reelId === currentReelId;

          return (
            <div
              key={`${item.reelId}-${item.timestamp}-${index}`}
              onClick={() => {
                onSelectReel(item.reelId);
                soundEffects.playBeep(480, 0.04);
              }}
              className={`p-3 sm:p-3.5 rounded-lg border transition-all cursor-pointer flex flex-col gap-2.5 ${
                isCurrentlyActive
                  ? 'bg-indigo-50/70 border-indigo-300 shadow-2xs'
                  : 'bg-white hover:bg-slate-50/80 border-slate-200'
              }`}
            >
              {/* Top Row: Category, Creator, Title, and Playing Status */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 px-1.5 py-0.5 bg-slate-100 rounded border border-slate-200">
                      {item.categoryBadge}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {item.creatorHandle}
                    </span>
                    {isCurrentlyActive && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-700 bg-indigo-100/70 px-1.5 py-0.5 rounded border border-indigo-200">
                        <Activity className="w-2.5 h-2.5 animate-spin" /> Playing
                      </span>
                    )}
                  </div>

                  <div className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-1">
                    {item.reelTitle}
                  </div>

                  {item.description && (
                    <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>

                {/* Watch Percentage & Duration */}
                <div className="sm:w-36 space-y-1 shrink-0">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500 font-medium">Watch Depth</span>
                    <span className="font-bold font-mono text-slate-900">
                      {item.watchPercentage}% ({item.watchTimeSeconds}s)
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        item.watchPercentage >= 90
                          ? 'bg-emerald-600'
                          : item.watchPercentage >= 70
                          ? 'bg-indigo-600'
                          : 'bg-amber-500'
                      }`}
                      style={{ width: `${item.watchPercentage}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Row: Hashtags & Engagement Signals */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-2 border-t border-slate-100">
                {/* Hashtags */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {(item.hashtags && item.hashtags.length > 0
                    ? item.hashtags
                    : ['#shorts', '#tech', '#coding']
                  ).slice(0, 4).map((tag, hIdx) => (
                    <span
                      key={hIdx}
                      className="text-[10px] font-medium text-indigo-600 bg-indigo-50/60 px-1.5 py-0.5 rounded"
                    >
                      {tag.startsWith('#') ? tag : `#${tag}`}
                    </span>
                  ))}
                  <span className="text-[10px] text-slate-400 font-mono">
                    · Semantic: <strong className="text-slate-700">{item.semanticCategory}</strong>
                  </span>
                </div>

                {/* Engagement Signals */}
                <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                  {item.likesCount !== undefined && (
                    <span className="text-[10px] font-mono text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">
                      {item.likesCount > 1000 ? `${(item.likesCount / 1000).toFixed(0)}k` : item.likesCount} likes
                    </span>
                  )}
                  {item.liked && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-rose-50 text-rose-700 text-[10px] font-bold rounded border border-rose-200">
                      <Heart className="w-2.5 h-2.5 fill-current text-rose-500" /> Liked
                    </span>
                  )}
                  {item.saved && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-amber-50 text-amber-800 text-[10px] font-bold rounded border border-amber-200">
                      <Bookmark className="w-2.5 h-2.5 fill-current text-amber-500" /> Saved
                    </span>
                  )}
                  {item.shared && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-cyan-50 text-cyan-800 text-[10px] font-bold rounded border border-cyan-200">
                      <Share2 className="w-2.5 h-2.5 text-cyan-600" /> Shared
                    </span>
                  )}
                  {item.replays > 0 && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-purple-50 text-purple-800 text-[10px] font-bold rounded border border-purple-200">
                      <RotateCcw className="w-2.5 h-2.5 text-purple-600" /> {item.replays}x Replay
                    </span>
                  )}
                  {item.skipped && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded border border-slate-200">
                      <SkipForward className="w-2.5 h-2.5" /> Skipped
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
