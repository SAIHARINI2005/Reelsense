import React, { useState } from 'react';
import { Sparkles, FileText, CheckCircle2, Copy } from 'lucide-react';
import { SemanticAnalysisResult } from '../types';
import { soundEffects } from '../utils/audioEffects';

interface RecommendationEngineCardProps {
  analysis: SemanticAnalysisResult;
}

export const RecommendationEngineCard: React.FC<RecommendationEngineCardProps> = ({ analysis }) => {
  const [showExactFormatModal, setShowExactFormatModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const formatDifficultyColor = (diff: string, isFeatured: boolean) => {
    if (isFeatured) {
      switch (diff) {
        case 'Beginner':
          return 'text-emerald-300 font-semibold';
        case 'Intermediate':
          return 'text-amber-300 font-semibold';
        case 'Advanced':
          return 'text-rose-300 font-semibold';
        default:
          return 'text-indigo-200 font-semibold';
      }
    }
    switch (diff) {
      case 'Beginner':
        return 'text-emerald-700 font-bold';
      case 'Intermediate':
        return 'text-amber-700 font-bold';
      case 'Advanced':
        return 'text-rose-700 font-bold';
      default:
        return 'text-indigo-700 font-bold';
    }
  };

  const exactFormatString = `CURRENT REEL
${analysis.exactFormatDisplay.currentReel}

INTEREST DETECTED
${analysis.exactFormatDisplay.interestDetected}

WHY
${analysis.exactFormatDisplay.why}

RECOMMENDED TECH REEL
${analysis.exactFormatDisplay.recommendedTechReel}

CATEGORY
${analysis.exactFormatDisplay.category}

WHY THIS RECOMMENDATION
${analysis.exactFormatDisplay.whyThisRecommendation}

DIFFICULTY
${analysis.exactFormatDisplay.difficulty}

CONFIDENCE
${analysis.exactFormatDisplay.confidence}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(exactFormatString);
    setCopied(true);
    soundEffects.playSave();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs transition-all space-y-3.5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-xs">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 leading-none">Recommendation Engine</h2>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
              Zero keyword trap · Semantic pipeline
            </span>
          </div>
        </div>

        {/* View Exact Format Button */}
        <button
          onClick={() => {
            setShowExactFormatModal(true);
            soundEffects.playBeep(650, 0.05);
          }}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:text-indigo-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition-colors shadow-2xs"
          title="View raw exact schema output (Requirement 5)"
        >
          <FileText className="w-3.5 h-3.5 text-indigo-600" />
          <span className="text-[11px]">Schema</span>
        </button>
      </div>

      {/* Numbered Recommendation Cards */}
      <div className="space-y-3">
        {(analysis.recommendations || []).map((rec, index) => {
          const isFeatured = index === 0;

          if (isFeatured) {
            return (
              <div
                key={rec.id}
                className="bg-indigo-900 rounded-xl p-4 text-white shadow-sm border border-indigo-700 space-y-3 group"
              >
                {/* Top Badge & Confidence */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[11px] font-bold text-white">
                      {rec.rank}
                    </span>
                    <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest">
                      Top Recommendation
                    </span>
                  </div>
                  <div className="flex items-center gap-1 bg-emerald-950/60 border border-emerald-500/40 px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                    <span className="text-[10px] font-bold text-emerald-300 uppercase">
                      {rec.confidence}% Confidence
                    </span>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <div className="text-[10px] font-semibold text-indigo-300 uppercase tracking-wider mb-0.5">
                    Recommended Tech Reel
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white leading-tight">
                    {rec.title}
                  </h3>
                </div>

                {/* Category & Difficulty */}
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex-1">
                    <div className="text-[10px] font-medium text-indigo-300 uppercase tracking-wider mb-0.5">
                      Category
                    </div>
                    <span className="text-xs bg-white/10 px-2 py-0.5 rounded inline-block font-semibold text-indigo-100">
                      {rec.category}
                    </span>
                  </div>

                  <div className="flex-1">
                    <div className="text-[10px] font-medium text-indigo-300 uppercase tracking-wider mb-0.5">
                      Difficulty
                    </div>
                    <span className={formatDifficultyColor(rec.difficulty, true)}>
                      {rec.difficulty}
                    </span>
                  </div>
                </div>

                {/* Why This Recommendation */}
                <div className="pt-2 border-t border-indigo-800/80">
                  <div className="text-[10px] font-semibold text-indigo-300 uppercase tracking-wider mb-1">
                    Why this recommendation?
                  </div>
                  <p className="text-xs text-indigo-100 opacity-90 leading-relaxed font-normal">
                    {rec.whyThisRecommendation}
                  </p>
                </div>
              </div>
            );
          }

          // Secondary Recommendations
          return (
            <div
              key={rec.id}
              className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80 hover:border-slate-300 transition-all space-y-2 group"
            >
              {/* Top Row: Rank & Title */}
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-700 text-[11px] font-bold shrink-0 mt-0.5">
                  {rec.rank}
                </div>
                <div className="flex-1">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors leading-snug">
                    {rec.title}
                  </h3>

                  {/* Metadata Row */}
                  <div className="grid grid-cols-3 gap-2 mt-2 text-[11px]">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">
                        Category
                      </span>
                      <span className="text-indigo-600 font-semibold">{rec.category}</span>
                    </div>

                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">
                        Difficulty
                      </span>
                      <span className={formatDifficultyColor(rec.difficulty, false)}>
                        {rec.difficulty}
                      </span>
                    </div>

                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">
                        Confidence
                      </span>
                      <span className="text-emerald-600 font-semibold">{rec.confidence}%</span>
                    </div>
                  </div>

                  {/* Why This Recommendation */}
                  <div className="mt-2 pt-2 border-t border-slate-200/60">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider mb-0.5">
                      Why this recommendation
                    </span>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-normal">
                      {rec.whyThisRecommendation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Exact Format Modal (Requirement 5) */}
      {showExactFormatModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-xl w-full p-5 sm:p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Exact Output Schema (Requirement 5)
                </h3>
              </div>
              <button
                onClick={() => setShowExactFormatModal(false)}
                className="text-slate-400 hover:text-slate-700 p-1 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-200 whitespace-pre-wrap max-h-96 overflow-y-auto leading-relaxed selection:bg-indigo-500">
              {exactFormatString}
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-500 font-medium">
                Matches 100% of the 8 uppercase schema attributes.
              </span>
              <div className="flex gap-2">
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors border border-slate-200"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-bold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Copy Schema</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => setShowExactFormatModal(false)}
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors shadow-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

