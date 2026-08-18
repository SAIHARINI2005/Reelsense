import React from 'react';
import { Cpu, Check } from 'lucide-react';
import { SemanticAnalysisResult } from '../types';

interface AIReasoningCardProps {
  analysis: SemanticAnalysisResult;
}

export const AIReasoningCard: React.FC<AIReasoningCardProps> = ({ analysis }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs transition-all flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-xs">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 leading-none">Intelligence Layer</h2>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
              Real-time reasoning steps
            </span>
          </div>
        </div>

        <span className="px-2 py-0.5 bg-indigo-50 border border-indigo-100 text-indigo-700 text-[10px] font-bold rounded uppercase tracking-wider">
          Semantic Match
        </span>
      </div>

      {/* Steps */}
      <div className="space-y-2 font-mono text-xs text-slate-700">
        {(analysis.reasoningSteps || []).map((step, idx) => (
          <div key={idx} className="flex items-center gap-2 py-1 px-2 rounded-md hover:bg-slate-50 transition-colors">
            <div className="w-3.5 h-3.5 rounded-full flex items-center justify-center text-emerald-600 shrink-0">
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
            </div>
            <span className="tracking-tight text-slate-700 font-medium">{step.step}</span>
          </div>
        ))}
      </div>

      {/* Confidence Score Box */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between bg-slate-50 px-3.5 py-2.5 rounded-lg border border-slate-200/60">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
          Confidence Score
        </span>
        <span className="text-xs font-bold text-emerald-700 tracking-wide flex items-center gap-1.5 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/70">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          {analysis.confidenceScoreLabel}
        </span>
      </div>
    </div>
  );
};

