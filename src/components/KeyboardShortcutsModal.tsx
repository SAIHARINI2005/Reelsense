import React from 'react';
import { X, Keyboard, ArrowUp, ArrowDown, Sparkles, Volume2, ShieldCheck, Play, RotateCcw } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: '↓ or J or Space', description: 'Next reel in the feed' },
    { key: '↑ or K', description: 'Previous reel in the feed' },
    { key: 'L', description: 'Like current reel (triggers like interaction & confetti)' },
    { key: 'S', description: 'Save current reel to student collection' },
    { key: 'R', description: 'Replay current reel from start' },
    { key: 'A', description: 'Open Accessibility & Assistive Settings panel' },
    { key: '1 / 2 / 3', description: 'Switch tabs: Feed (1), Insights (2), Dashboard (3)' },
    { key: 'M', description: 'Toggle sound / audio synthesizer effects' },
    { key: 'T', description: 'Trigger 4-reel trap demo (Software Engineering synthesis)' },
    { key: 'U', description: 'Open automated testing suite & verification audit' },
    { key: 'Q', description: 'Open AI Quality Assurance Dashboard & Certificate' },
    { key: '?', description: 'Toggle keyboard shortcuts help dialog' },
    { key: 'Esc', description: 'Close any open modal or dialog' }
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        id="shortcuts-panel"
        className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <Keyboard className="w-4 h-4" />
            </div>
            <div>
              <h2 id="shortcuts-title" className="text-sm font-bold text-slate-900 leading-tight">
                Keyboard Navigation Shortcuts
              </h2>
              <p className="text-[11px] text-slate-500">
                Full hands-free desktop presentation & accessibility controls
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close shortcuts dialog"
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-2.5 max-h-[70vh] overflow-y-auto">
          {shortcuts.map((sc, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors"
            >
              <span className="text-xs text-slate-700 font-medium">
                {sc.description}
              </span>
              <kbd className="px-2 py-1 text-xs font-mono font-bold bg-white text-slate-900 border border-slate-300 rounded shadow-2xs">
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between text-xs text-slate-500">
          <span>Accessible screen-reader & keyboard friendly</span>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 text-xs shadow-2xs"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
