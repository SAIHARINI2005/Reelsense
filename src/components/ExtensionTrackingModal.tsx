import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  Sparkles,
  Youtube,
  Radio,
  FileCode2,
  BrainCircuit,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { soundEffects } from '../utils/audioEffects';

interface ExtensionTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export const ExtensionTrackingModal: React.FC<ExtensionTrackingModalProps> = ({
  isOpen,
  onClose,
  onComplete
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const steps = [
    {
      title: 'Connecting Chrome Extension',
      description: 'Hooking content script to active YouTube Shorts background session...',
      icon: Radio
    },
    {
      title: 'Simulating Browser Tracking',
      description: 'Harvesting telemetry stream for 8 recently watched YouTube Shorts...',
      icon: Youtube
    },
    {
      title: 'Extracting Video Metadata & Signals',
      description: 'Extracting Title, Description, Hashtags, Watch Percentage & Engagement (Likes, Saves, Replays)...',
      icon: FileCode2
    },
    {
      title: 'Multi-Dimensional Latent Semantic Analysis',
      description: 'Projecting into 8-D semantic space (avoiding shallow keyword matching)...',
      icon: BrainCircuit
    },
    {
      title: 'Synthesizing Broader Student Profile',
      description: 'Detected overarching Software Engineering & System Architecture domain + Educational recommendations...',
      icon: Sparkles
    }
  ];

  useEffect(() => {
    if (!isOpen) {
      setCurrentStepIndex(0);
      setIsFinished(false);
      return;
    }

    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      if (current < steps.length) {
        setCurrentStepIndex(current);
        soundEffects.playBeep(450 + current * 60, 0.04);
      } else {
        clearInterval(interval);
        setIsFinished(true);
        soundEffects.playTrapTriggered();
      }
    }, 450);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-5 sm:p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-sm shrink-0">
              <Youtube className="w-5 h-5 fill-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900 leading-tight">
                  YouTube Shorts Tracking Demo
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
                  Extension Live
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Simulating automated browser tracking & metadata extraction
              </p>
            </div>
          </div>
        </div>

        {/* Steps List */}
        <div className="space-y-2.5">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isCompleted = idx < currentStepIndex || isFinished;
            const isCurrent = idx === currentStepIndex && !isFinished;
            const isPending = idx > currentStepIndex && !isFinished;

            return (
              <div
                key={step.title}
                className={`flex items-start gap-3 p-2.5 rounded-xl border transition-all ${
                  isCurrent
                    ? 'bg-indigo-50/80 border-indigo-300 shadow-xs ring-1 ring-indigo-200'
                    : isCompleted
                    ? 'bg-emerald-50/50 border-emerald-200/80 text-slate-800'
                    : 'bg-slate-50/60 border-slate-100 text-slate-400 opacity-60'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : isCurrent
                      ? 'bg-indigo-600 text-white animate-pulse'
                      : 'bg-slate-200 text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                  ) : isCurrent ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Icon className="w-3.5 h-3.5" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold ${
                        isCurrent
                          ? 'text-indigo-950'
                          : isCompleted
                          ? 'text-slate-900'
                          : 'text-slate-500'
                      }`}
                    >
                      {step.title}
                    </span>
                    {isCompleted && (
                      <span className="text-[10px] font-bold text-emerald-600 font-mono">
                        DONE
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-[11px] leading-relaxed ${
                      isCurrent
                        ? 'text-indigo-800 font-medium'
                        : isCompleted
                        ? 'text-slate-600'
                        : 'text-slate-400'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Extracted Metadata Summary pill */}
        {isFinished && (
          <div className="bg-slate-900 text-white p-3 rounded-xl space-y-1.5 font-mono text-xs border border-slate-800">
            <div className="flex items-center justify-between text-[11px] text-slate-300">
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> 8 Shorts Ingested with Full Metadata
              </span>
              <span className="text-indigo-300">Latent Vector: 8-D</span>
            </div>
            <div className="text-[11px] text-slate-400">
              Extracted Title, Description, Hashtags, Watch %, Likes, Comments, Shares, Replays.
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => {
              onComplete();
              onClose();
            }}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm transition-all"
          >
            <span>{isFinished ? 'View Extracted Profile & Feed' : 'Fast-Forward & Complete'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
