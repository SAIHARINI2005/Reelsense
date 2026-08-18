import React from 'react';
import {
  SemanticAnalysisResult,
  UserInteraction,
  ReelItem
} from '../types';
import {
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  Zap,
  Activity,
  CheckCircle2,
  Sliders
} from 'lucide-react';
import { INITIAL_REELS } from '../data/reelsData';
import { soundEffects } from '../utils/audioEffects';

interface AIInsightsViewProps {
  analysis: SemanticAnalysisResult;
  interactions: UserInteraction[];
  onTriggerTrapDemo: () => void;
  isTrapActive: boolean;
  onSelectReel: (reelId: string) => void;
  onInteract: (reelId: string, action: UserInteraction['action']) => void;
}

export const AIInsightsView: React.FC<AIInsightsViewProps> = ({
  analysis,
  interactions,
  onTriggerTrapDemo,
  isTrapActive,
  onSelectReel,
  onInteract
}) => {
  return (
    <div className="space-y-4 pb-8 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>AI Semantic Insights & Trap Analysis</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Deep-dive into multi-touchpoint semantic inference vs naive keyword matching traps
          </p>
        </div>

        <button
          onClick={() => {
            onTriggerTrapDemo();
            soundEffects.playTrapTriggered();
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
            isTrapActive
              ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-2xs font-bold'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-xs'
          }`}
        >
          <Zap className={`w-3.5 h-3.5 ${isTrapActive ? 'text-amber-500 fill-amber-500' : 'text-white'}`} />
          <span>{isTrapActive ? 'Reset / Toggle Trap State' : 'Trigger 4-Reel Trap Test'}</span>
        </button>
      </div>

      {/* Trap Comparison Card: Naive Keyword Matching vs ReelSense Semantic Engine */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900">
              The Built-in Trap: Keyword Matching vs Semantic Understanding
            </h3>
          </div>
          <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase">
            Req 3 & 4
          </span>
        </div>

        {/* 2-Column Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left: Naive Keyword Trap (FLAWED) */}
          <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-4 space-y-2.5">
            <div className="flex items-center gap-1.5 text-rose-800 text-xs font-bold uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Naive Keyword Matcher (Trap Failure)</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Looks at isolated tokens: sees <code className="text-rose-800 bg-rose-100/80 px-1 py-0.5 rounded font-mono">#java</code>, <code className="text-rose-800 bg-rose-100/80 px-1 py-0.5 rounded font-mono">#interview</code>, <code className="text-rose-800 bg-rose-100/80 px-1 py-0.5 rounded font-mono">#laptop</code>.
            </p>
            <div className="bg-white p-3 rounded-lg border border-rose-200/80 space-y-1.5 text-xs shadow-2xs">
              <div className="text-rose-700 font-bold">❌ Flawed Recommendations:</div>
              <ul className="list-disc list-inside text-slate-600 space-y-0.5 text-[11px]">
                <li>Java 8 vs 17 bytecode differences tutorial</li>
                <li>Top 10 laptop unboxings 2026</li>
                <li>More Java compilation memes</li>
              </ul>
              <div className="text-[11px] text-rose-700/90 pt-1 italic font-medium">
                Result: Traps student in repetitive superficial meme bubbles and hardware consumerism.
              </div>
            </div>
          </div>

          {/* Right: ReelSense Semantic Engine (INTELLIGENT) */}
          <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-2.5">
            <div className="flex items-center gap-1.5 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>ReelSense Semantic Engine (Trap Avoided)</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Analyzes multi-interaction latent intent: recognizes culture, career ambition, and tooling preparation.
            </p>
            <div className="bg-white p-3 rounded-lg border border-emerald-200/80 space-y-1.5 text-xs shadow-2xs">
              <div className="text-emerald-700 font-bold">✅ Holistic Educational Output:</div>
              <ul className="list-disc list-inside text-slate-700 space-y-0.5 text-[11px]">
                <li>Building full-stack apps with React + Node (Software Engineering)</li>
                <li>Data Structures & Algorithms visual crash course (Tech Interviews)</li>
                <li>Git & GitHub practical base (Developer Tools)</li>
              </ul>
              <div className="text-[11px] text-emerald-700 pt-1 font-bold">
                Result: Elevates interest to Software Engineering & structured technical readiness.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Multi-Reel Simulator: Toggle Interactions */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3.5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Live Interaction Stream & Multi-Reel Signal Aggregator
            </h3>
          </div>
          <span className="text-xs font-mono font-semibold text-slate-500">
            {interactions.length} Total Recorded Events
          </span>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">
          Click on any reel below to toggle a simulated watch/interaction. Observe how the real-time semantic engine recalculates weights and shifts recommendations dynamically:
        </p>

        {/* Reel Toggle Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {INITIAL_REELS.map((reel) => {
            const hasInteracted = interactions.some((i) => i.reelId === reel.id);
            const isLiked = interactions.some(
              (i) => i.reelId === reel.id && i.action === 'like'
            );

            return (
              <div
                key={reel.id}
                onClick={() => {
                  onInteract(reel.id, 'watch');
                  onSelectReel(reel.id);
                  soundEffects.playBeep(500, 0.04);
                }}
                className={`p-3 rounded-lg border cursor-pointer transition-all flex flex-col justify-between space-y-2 ${
                  hasInteracted
                    ? 'bg-indigo-50/50 border-indigo-300 shadow-2xs'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    {reel.categoryBadge}
                  </span>
                  {hasInteracted && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                  )}
                </div>

                <div className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">
                  {reel.title}
                </div>

                <div className="flex items-center justify-between text-[10px] pt-1 text-slate-500 border-t border-slate-200/60 font-medium">
                  <span>{reel.semanticCategory}</span>
                  <span className="text-indigo-600 font-bold">
                    {hasInteracted ? (isLiked ? '❤️ Liked' : '👀 Watched') : '+ Tap to Watch'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Semantic Vector Distribution Breakdown */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-600" />
          <h3 className="text-sm font-bold text-slate-900">
            Latent Semantic Vector Breakdown
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
          {(Object.entries(analysis.weightedProfile) as [string, number][]).map(([domain, pct]) => {
            const numPct = Number(pct);
            return (
              <div key={domain} className="bg-slate-50 border border-slate-200 p-3 rounded-lg space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">{domain}</div>
                <div className="text-base font-bold text-slate-900 flex items-center justify-between">
                  <span>{numPct}%</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" style={{ opacity: Math.max(0.2, numPct / 100) }} />
                </div>
                <div className="w-full bg-slate-200 rounded-full h-1 overflow-hidden mt-1">
                  <div
                    className="h-1 bg-indigo-600 rounded-full transition-all duration-300"
                    style={{ width: `${numPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
