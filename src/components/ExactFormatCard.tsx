import React from 'react';
import { SemanticAnalysisResult } from '../types';
import { Sparkles, FileText, CheckCircle2, ShieldCheck } from 'lucide-react';

interface ExactFormatCardProps {
  analysis: SemanticAnalysisResult;
}

export const ExactFormatCard: React.FC<ExactFormatCardProps> = ({ analysis }) => {
  const display = analysis.exactFormatDisplay;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3.5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <FileText className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-900 leading-none">
              AI Recommendation Inference Output
            </h3>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">
              Standardized semantic specification format
            </p>
          </div>
        </div>

        {analysis.isTrapTriggered ? (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
            <ShieldCheck className="w-3 h-3 text-amber-600" /> Trap Avoided
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Active Profile
          </span>
        )}
      </div>

      {/* Exact Format Key-Value Blocks */}
      <div className="space-y-2 text-xs divide-y divide-slate-100 font-sans">
        {/* CURRENT REEL */}
        <div className="pt-1.5 space-y-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            CURRENT REEL
          </span>
          <div className="text-xs font-semibold text-slate-900">
            {display.currentReel}
          </div>
        </div>

        {/* INTEREST DETECTED */}
        <div className="pt-2 space-y-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            INTEREST DETECTED
          </span>
          <div className="text-xs font-bold text-indigo-600">
            {display.interestDetected}
          </div>
        </div>

        {/* WHY */}
        <div className="pt-2 space-y-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            WHY
          </span>
          <div className="text-xs text-slate-600 leading-relaxed">
            {display.why}
          </div>
        </div>

        {/* RECOMMENDED TECH REEL */}
        <div className="pt-2 space-y-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            RECOMMENDED TECH REEL
          </span>
          <div className="text-xs font-bold text-slate-900">
            {display.recommendedTechReel}
          </div>
        </div>

        {/* CATEGORY */}
        <div className="pt-2 space-y-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            CATEGORY
          </span>
          <div className="text-xs font-semibold text-indigo-600">
            {display.category}
          </div>
        </div>

        {/* WHY THIS RECOMMENDATION */}
        <div className="pt-2 space-y-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            WHY THIS RECOMMENDATION
          </span>
          <div className="text-xs text-slate-600 leading-relaxed">
            {display.whyThisRecommendation}
          </div>
        </div>

        {/* DIFFICULTY & CONFIDENCE Row */}
        <div className="pt-2 grid grid-cols-2 gap-3">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              DIFFICULTY
            </span>
            <span className="inline-block px-1.5 py-0.5 text-[10px] font-bold rounded bg-amber-50 text-amber-800 border border-amber-200">
              {display.difficulty}
            </span>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              CONFIDENCE
            </span>
            <span className="inline-block px-1.5 py-0.5 text-[10px] font-bold rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono">
              {display.confidence}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
