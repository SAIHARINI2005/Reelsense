import React from 'react';
import { Sparkles, TrendingUp, ShieldCheck } from 'lucide-react';
import { SemanticAnalysisResult } from '../types';

interface AIInterestCardProps {
  analysis: SemanticAnalysisResult;
}

export const AIInterestCard: React.FC<AIInterestCardProps> = ({ analysis }) => {
  const {
    currentReelTitle,
    currentReelMapTo,
    detectedInterest,
    confidencePercentage,
    weightedProfile,
    whyDetected,
    isTrapTriggered
  } = analysis;

  // Filter top 3 weighted domains to display
  const activeDomains = (Object.entries(weightedProfile) as [string, number][])
    .filter(([_, val]) => Number(val) > 0)
    .sort((a, b) => Number(b[1]) - Number(a[1]));

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs transition-all space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-xs">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 leading-none">Interest Detection</h2>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
              Latent interest vector
            </span>
          </div>
        </div>

        <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
          {confidencePercentage}% Matched
        </span>
      </div>

      {/* Trap Alert if active */}
      {isTrapTriggered && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 flex items-start gap-2 text-xs text-amber-900">
          <ShieldCheck className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
          <div>
            <span className="font-bold block text-amber-800 text-[11px] uppercase tracking-wide">
              Built-in Trap Handled
            </span>
            <span className="text-amber-900 text-xs">
              Recognized compound signals across 4 diverse reels. Elevated to holistic Software Engineering instead of repeating Java memes.
            </span>
          </div>
        </div>
      )}

      {/* Box 1: CURRENT REEL */}
      <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">
          CURRENT REEL
        </div>
        <div className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">{currentReelTitle}</div>
        <div className="text-xs text-indigo-600 mt-1 flex items-center gap-1 font-semibold">
          Maps to → <span className="underline underline-offset-2">{currentReelMapTo}</span>
        </div>
      </div>

      {/* Box 2: DETECTED INTEREST + CIRCLE GAUGE */}
      <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">
            DETECTED INTEREST
          </div>
          <div className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
            {detectedInterest}
          </div>
        </div>

        {/* Circular Progress Gauge */}
        <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
          <svg className="w-12 h-12 -rotate-90 transform" viewBox="0 0 48 48">
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke="#e2e8f0"
              strokeWidth="4"
              fill="transparent"
            />
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke="#4f46e5"
              strokeWidth="4"
              strokeDasharray={125.6}
              strokeDashoffset={125.6 - (125.6 * confidencePercentage) / 100}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-700 ease-out"
            />
          </svg>
          <span className="absolute text-[11px] font-extrabold text-slate-800 font-mono">
            {confidencePercentage}%
          </span>
        </div>
      </div>

      {/* Box 3: INTEREST PROFILE (WEIGHTED) */}
      <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2.5">
          INTEREST PROFILE (WEIGHTED)
        </div>
        <div className="space-y-2">
          {activeDomains.length > 0 ? (
            activeDomains.slice(0, 3).map(([domain, pct]) => (
              <div key={domain}>
                <div className="flex justify-between text-xs mb-0.5 font-medium">
                  <span className="text-slate-700 font-medium">{domain}</span>
                  <span className="text-indigo-600 font-bold font-mono">{pct}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-1.5 rounded-full bg-indigo-600 transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            ))
          ) : (
            <div>
              <div className="flex justify-between text-xs mb-0.5 font-medium">
                <span className="text-slate-700">{detectedInterest}</span>
                <span className="text-indigo-600 font-bold font-mono">100%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                <div className="h-1.5 rounded-full bg-indigo-600 w-full" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Box 4: WHY THIS WAS DETECTED */}
      <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">
          <TrendingUp className="w-3 h-3 text-indigo-600" />
          <span>WHY (REASONING)</span>
        </div>
        <p className="text-xs text-slate-600 bg-white p-2.5 rounded border border-slate-200/70 italic leading-relaxed">
          {whyDetected}
        </p>
      </div>
    </div>
  );
};

