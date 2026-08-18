import React from 'react';
import { ShieldCheck, XCircle, CheckCircle2, ArrowRight, Zap, Sparkles } from 'lucide-react';
import { SemanticAnalysisResult } from '../types';

interface TrapDetectionCardProps {
  analysis: SemanticAnalysisResult;
  onTriggerTrapDemo?: () => void;
}

export const TrapDetectionCard: React.FC<TrapDetectionCardProps> = ({
  analysis,
  onTriggerTrapDemo
}) => {
  const isTrap = analysis.isTrapTriggered;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs transition-all space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shadow-xs">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 leading-none">
              Built-in Trap Detection Panel
            </h2>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
              Zero keyword trap engine
            </span>
          </div>
        </div>

        {isTrap ? (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Trap Neutralized
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
            Monitoring Stream
          </span>
        )}
      </div>

      {/* Comparison Grid: Traditional vs ReelSense */}
      <div className="space-y-3">
        {/* Traditional Recommendation (Banned Pattern) */}
        <div className="bg-rose-50/70 rounded-xl p-3.5 border border-rose-200/80 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
              <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
              Traditional Recommendation
            </span>
            <span className="text-xs font-bold text-rose-600 bg-rose-100/80 px-1.5 py-0.5 rounded">
              Keyword Trap ❌
            </span>
          </div>
          <div className="text-xs sm:text-sm font-semibold text-rose-950 flex items-center gap-2 pt-1 font-mono">
            <span>Java meme</span>
            <ArrowRight className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span className="line-through text-rose-700">Another Java meme</span>
            <span className="text-rose-600 font-bold">❌</span>
          </div>
          <p className="text-[11px] text-rose-800/80 pt-0.5 leading-relaxed">
            Naive recommendation engines match identical keywords, trapping students in endless meme echo-chambers without cognitive progression.
          </p>
        </div>

        {/* ReelSense Semantic Recommendation (The Solution) */}
        <div className="bg-emerald-50/70 rounded-xl p-3.5 border border-emerald-200/80 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              ReelSense Recommendation
            </span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 px-1.5 py-0.5 rounded flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-600" />
              Semantic Synthesis ✅
            </span>
          </div>
          <div className="text-xs sm:text-sm font-bold text-emerald-950 flex flex-wrap items-center gap-1.5 pt-1">
            <span className="bg-white/90 px-1.5 py-0.5 rounded border border-emerald-200/70 text-slate-800 text-[11px]">
              Java meme
            </span>
            <span className="text-emerald-700 font-bold">+</span>
            <span className="bg-white/90 px-1.5 py-0.5 rounded border border-emerald-200/70 text-slate-800 text-[11px]">
              Coding interview
            </span>
            <span className="text-emerald-700 font-bold">+</span>
            <span className="bg-white/90 px-1.5 py-0.5 rounded border border-emerald-200/70 text-slate-800 text-[11px]">
              Developer lifestyle
            </span>
            <span className="text-emerald-700 font-bold">+</span>
            <span className="bg-white/90 px-1.5 py-0.5 rounded border border-emerald-200/70 text-slate-800 text-[11px]">
              Hardware review
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="text-indigo-700 font-extrabold text-xs sm:text-sm bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
              Software Engineering
            </span>
            <span className="text-emerald-600 font-bold">✅</span>
          </div>
          <p className="text-[11px] text-emerald-900/80 pt-0.5 leading-relaxed">
            ReelSense analyzes multi-dimensional latent vectors and behavioral signals to recognize holistic learner career intent across diverse surface-level formats.
          </p>
        </div>
      </div>

      {/* Quick Interactive Trigger for Judges */}
      {onTriggerTrapDemo && (
        <div className="pt-1">
          <button
            onClick={onTriggerTrapDemo}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-xs font-bold text-indigo-700 transition-colors shadow-2xs"
          >
            <Zap className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
            <span>Simulate 4-Reel Trap Scenario (Live Judge Demo)</span>
          </button>
        </div>
      )}
    </div>
  );
};
