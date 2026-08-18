import React, { useState } from 'react';
import { AccessibilityPreferences } from '../types';
import {
  X,
  Eye,
  Sliders,
  Type,
  Sparkles,
  Keyboard,
  Volume2,
  Check,
  RotateCcw,
  Zap,
  Activity,
  Maximize2,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  ArrowDown,
  ArrowUp
} from 'lucide-react';
import { soundEffects } from '../utils/audioEffects';

interface AccessibilityPanelProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: AccessibilityPreferences;
  onUpdatePreferences: (prefs: Partial<AccessibilityPreferences>) => void;
  onResetPreferences: () => void;
  onAnnounce: (message: string) => void;
  liveAnnouncementLog: string[];
}

export const AccessibilityPanel: React.FC<AccessibilityPanelProps> = ({
  isOpen,
  onClose,
  preferences,
  onUpdatePreferences,
  onResetPreferences,
  onAnnounce,
  liveAnnouncementLog
}) => {
  const [activeTab, setActiveTab] = useState<'settings' | 'shortcuts' | 'screen_reader'>('settings');

  if (!isOpen) return null;

  const handleToggle = (key: keyof AccessibilityPreferences, label: string) => {
    const nextVal = !preferences[key];
    onUpdatePreferences({ [key]: nextVal });
    soundEffects.playBeep(nextVal ? 650 : 420, 0.05);
    onAnnounce(`${label} is now ${nextVal ? 'enabled' : 'disabled'}`);
  };

  const keyboardShortcuts = [
    { key: '↓ or J', description: 'Next reel in feed simulator' },
    { key: '↑ or K', description: 'Previous reel in feed simulator' },
    { key: 'Space', description: 'Play / Pause current reel video' },
    { key: 'L', description: 'Like active reel (record positive affinity)' },
    { key: 'S', description: 'Save active reel to learning bookmarks' },
    { key: 'R', description: 'Replay active reel from 0:00' },
    { key: 'M', description: 'Mute / Unmute audio sound effects' },
    { key: 'T', description: 'Simulate 4-reel trap scenario (Software Engineering)' },
    { key: 'U', description: 'Open automated testing & validation suite' },
    { key: 'A or Alt+A', description: 'Toggle accessibility settings panel' },
    { key: '1, 2, 3', description: 'Switch tabs: Feed (1), Insights (2), Dashboard (3)' },
    { key: '?', description: 'Open keyboard shortcuts cheatsheet' },
    { key: 'Esc', description: 'Close any active dialog or popup' }
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="a11y-panel-title"
      aria-describedby="a11y-panel-desc"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        id="accessibility-settings-panel"
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50/80 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="a11y-panel-title" className="text-base font-bold text-slate-900 leading-tight">
                  Accessibility & Assistive Settings
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-700">
                  WCAG 2.1 AA
                </span>
              </div>
              <p id="a11y-panel-desc" className="text-xs text-slate-500">
                Customize visual contrast, typography, motion, keyboard navigation, and screen reader announcements
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close accessibility settings"
            title="Close accessibility panel (Esc)"
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200/60 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation in Panel */}
        <div className="flex items-center gap-1 px-5 pt-3 pb-1 border-b border-slate-100 bg-white shrink-0">
          <button
            onClick={() => setActiveTab('settings')}
            aria-selected={activeTab === 'settings'}
            role="tab"
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
              activeTab === 'settings'
                ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Display & Modes</span>
          </button>

          <button
            onClick={() => setActiveTab('shortcuts')}
            aria-selected={activeTab === 'shortcuts'}
            role="tab"
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
              activeTab === 'shortcuts'
                ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Keyboard className="w-3.5 h-3.5" />
            <span>Keyboard Navigation</span>
          </button>

          <button
            onClick={() => setActiveTab('screen_reader')}
            aria-selected={activeTab === 'screen_reader'}
            role="tab"
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
              activeTab === 'screen_reader'
                ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Screen Reader Support</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 overflow-y-auto flex-1">
          {/* TAB 1: Display & Modes */}
          {activeTab === 'settings' && (
            <div className="space-y-3.5">
              {/* Option 1: High Contrast Mode */}
              <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="space-y-0.5 max-w-[80%]">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">High Contrast Mode</span>
                    {preferences.highContrast && (
                      <span className="px-2 py-0.2 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    Increases contrast ratios across text, badges, borders, and controls for maximum readability.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={preferences.highContrast}
                  onClick={() => handleToggle('highContrast', 'High Contrast Mode')}
                  aria-label="Toggle High Contrast Mode"
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
                    preferences.highContrast ? 'bg-indigo-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      preferences.highContrast ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Option 2: Large Text Mode */}
              <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="space-y-0.5 max-w-[80%]">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">Large Text Mode</span>
                    {preferences.largeText && (
                      <span className="px-2 py-0.2 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    Enlarges base typography by 12%, elevates button touch targets, and expands line heights.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={preferences.largeText}
                  onClick={() => handleToggle('largeText', 'Large Text Mode')}
                  aria-label="Toggle Large Text Mode"
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
                    preferences.largeText ? 'bg-indigo-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      preferences.largeText ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Option 3: Reduce Animation */}
              <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="space-y-0.5 max-w-[80%]">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">Reduce Animation</span>
                    {preferences.reduceAnimation && (
                      <span className="px-2 py-0.2 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    Disables bouncing animations, pulsing badges, and smooth scroll transitions for vestibular comfort.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={preferences.reduceAnimation}
                  onClick={() => handleToggle('reduceAnimation', 'Reduce Animation Mode')}
                  aria-label="Toggle Reduce Animation"
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
                    preferences.reduceAnimation ? 'bg-indigo-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      preferences.reduceAnimation ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Option 4: Keyboard Navigation Focus Rings */}
              <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="space-y-0.5 max-w-[80%]">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">Keyboard Navigation</span>
                    <span className="px-2 py-0.2 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      Always Active
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Enforces prominent focus indicator rings and hotkey listeners (Arrows, Space, J/K, L, S, R, M, T, U).
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={preferences.keyboardNav}
                  onClick={() => handleToggle('keyboardNav', 'Enhanced Keyboard Focus Rings')}
                  aria-label="Toggle Keyboard Navigation Focus Rings"
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
                    preferences.keyboardNav ? 'bg-indigo-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      preferences.keyboardNav ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Option 5: Screen Reader Support */}
              <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="space-y-0.5 max-w-[80%]">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">Screen Reader Support</span>
                    <span className="px-2 py-0.2 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      Always Active
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Live ARIA announcements, semantic regions, descriptive labels, and state notifications.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={preferences.screenReaderSupport}
                  onClick={() => handleToggle('screenReaderSupport', 'Screen Reader Announcements')}
                  aria-label="Toggle Screen Reader Support"
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
                    preferences.screenReaderSupport ? 'bg-indigo-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      preferences.screenReaderSupport ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: Keyboard Navigation Cheatsheet */}
          {activeTab === 'shortcuts' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-1">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Available Keyboard Hotkeys
                </span>
                <span className="text-[11px] text-slate-500">Press hotkey anywhere outside text inputs</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {keyboardShortcuts.map((sc, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors"
                  >
                    <span className="text-xs text-slate-700 font-medium truncate pr-2">
                      {sc.description}
                    </span>
                    <kbd className="px-2 py-1 text-xs font-mono font-bold bg-white text-slate-900 border border-slate-300 rounded shadow-2xs shrink-0">
                      {sc.key}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Screen Reader Support & Live Region Logs */}
          {activeTab === 'screen_reader' && (
            <div className="space-y-3">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <Volume2 className="w-4 h-4 text-indigo-600" />
                  <span>Live ARIA Region Status: Active</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  ReelSense uses <code className="bg-slate-200 px-1 py-0.5 rounded text-[11px] font-mono">aria-live="polite"</code> regions to announce active reel titles, category shifts, like/save actions, semantic inference updates, and trap avoidance status directly to screen readers (NVDA, JAWS, VoiceOver).
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Recent Screen Reader Spoken Activity
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {liveAnnouncementLog.length} announcements
                  </span>
                </div>

                <div className="max-h-[180px] overflow-y-auto space-y-1.5 p-2 bg-slate-900 text-slate-100 rounded-xl font-mono text-xs border border-slate-800">
                  {liveAnnouncementLog.length === 0 ? (
                    <div className="text-slate-400 py-3 text-center">
                      No announcements dispatched yet. Interacting with reels will stream live speech events here.
                    </div>
                  ) : (
                    liveAnnouncementLog.slice(-8).reverse().map((msg, idx) => (
                      <div key={idx} className="flex items-start gap-2 py-0.5">
                        <span className="text-emerald-400 select-none">&gt;</span>
                        <span className="text-slate-200">{msg}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between shrink-0">
          <button
            onClick={() => {
              onResetPreferences();
              soundEffects.playBeep(450, 0.05);
              onAnnounce('Accessibility preferences reset to system defaults');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Reset to Defaults</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-xs transition-all focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
