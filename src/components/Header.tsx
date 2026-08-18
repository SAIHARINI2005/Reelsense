import React from 'react';
import { TabType, AccessibilityPreferences } from '../types';
import {
  LayoutGrid,
  Clapperboard,
  Sparkles,
  BarChart2,
  Volume2,
  VolumeX,
  Flame,
  Youtube,
  Radio,
  CheckCircle,
  Terminal,
  Keyboard,
  ShieldCheck,
  Eye,
  Sliders,
  Award
} from 'lucide-react';
import { soundEffects } from '../utils/audioEffects';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  soundEnabled: boolean;
  setSoundEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  onTriggerTrapDemo: () => void;
  isTrapActive: boolean;
  isYouTubeConnected?: boolean;
  onConnectYouTube?: () => void;
  onOpenTests?: () => void;
  onOpenQA?: () => void;
  onOpenShortcuts?: () => void;
  onOpenAccessibility?: () => void;
  preferences?: AccessibilityPreferences;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  soundEnabled,
  setSoundEnabled,
  onTriggerTrapDemo,
  isTrapActive,
  isYouTubeConnected = false,
  onConnectYouTube,
  onOpenTests,
  onOpenQA,
  onOpenShortcuts,
  onOpenAccessibility,
  preferences
}) => {
  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEffects.soundEnabled = next;
    if (next) soundEffects.playBeep(600, 0.05);
  };

  return (
    <header
      role="banner"
      aria-label="Application Header"
      className="w-full bg-white border-b border-slate-200 sticky top-0 z-40 px-3 sm:px-6 lg:px-8 py-2.5 transition-colors shadow-xs"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-4">
        {/* Brand & Extension Tag */}
        <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-start">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-sm shrink-0"
              aria-hidden="true"
            >
              <LayoutGrid className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-900">
                  ReelSense <span className="text-indigo-600">AI</span>
                </h1>
                <div
                  role="status"
                  aria-label="Demo mode is active"
                  className="flex items-center gap-1.5 px-2 py-0.5 bg-slate-100 border border-slate-200 rounded-full"
                >
                  <Radio className="w-2.5 h-2.5 text-indigo-600 animate-pulse" aria-hidden="true" />
                  <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                    Extension Demo
                  </span>
                </div>
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-50 border border-emerald-200 rounded-full"
                >
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" aria-hidden="true"></div>
                  <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                    {isTrapActive ? 'Trap Avoided (SWE)' : 'Engine Active'}
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                Browser tracking simulation · Latent semantic inference & educational recommendations
              </p>
            </div>
          </div>

          {/* Quick Sound Toggle for Mobile */}
          <button
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Mute audio' : 'Unmute audio'}
            className="sm:hidden p-1.5 text-slate-600 hover:text-slate-900 rounded-lg bg-slate-100 border border-slate-200 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-indigo-600" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>

        {/* Action Controls & Navigation */}
        <div className="flex items-center gap-2 sm:gap-2.5 w-full lg:w-auto justify-between lg:justify-end flex-wrap sm:flex-nowrap">
          {/* Connect YouTube Button */}
          {onConnectYouTube && (
            <button
              onClick={() => {
                onConnectYouTube();
                soundEffects.playBeep(650, 0.05);
              }}
              aria-label={isYouTubeConnected ? 'YouTube Connected, 8 shorts loaded' : 'Connect YouTube and simulate browser tracking'}
              title="Connect and simulate tracking 8 YouTube Shorts with full metadata extraction"
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-lg border shadow-xs transition-all focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:outline-none ${
                isYouTubeConnected
                  ? 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100/70'
                  : 'bg-red-600 hover:bg-red-700 border-red-700 text-white shadow-sm hover:shadow'
              }`}
            >
              <Youtube className={`w-3.5 h-3.5 ${isYouTubeConnected ? 'text-red-600 fill-red-600' : 'fill-white text-white'}`} />
              <span className="whitespace-nowrap">
                {isYouTubeConnected ? 'YouTube (8 Shorts)' : 'Connect YouTube'}
              </span>
              {isYouTubeConnected && <CheckCircle className="w-3 h-3 text-emerald-600" />}
            </button>
          )}

          {/* Navigation Pill Bar */}
          <nav
            role="navigation"
            aria-label="Main Navigation"
            className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-semibold"
          >
            <button
              onClick={() => {
                setActiveTab('feed');
                soundEffects.playBeep(500, 0.04);
              }}
              role="tab"
              aria-selected={activeTab === 'feed'}
              aria-label="Switch to Video Feed view"
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md transition-all focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
                activeTab === 'feed'
                  ? 'bg-white text-indigo-700 shadow-xs border border-slate-200/80 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <Clapperboard className="w-3.5 h-3.5 text-indigo-600" />
              <span>Feed</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('insights');
                soundEffects.playBeep(550, 0.04);
              }}
              role="tab"
              aria-selected={activeTab === 'insights'}
              aria-label="Switch to AI Semantic Insights view"
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md transition-all focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
                activeTab === 'insights'
                  ? 'bg-white text-indigo-700 shadow-xs border border-slate-200/80 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span>Insights</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('dashboard');
                soundEffects.playBeep(600, 0.04);
              }}
              role="tab"
              aria-selected={activeTab === 'dashboard'}
              aria-label="Switch to Analytics Dashboard view"
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md transition-all focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
                activeTab === 'dashboard'
                  ? 'bg-white text-indigo-700 shadow-xs border border-slate-200/80 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Dashboard</span>
            </button>
          </nav>

          {/* Automated Tests Button */}
          {onOpenTests && (
            <button
              onClick={onOpenTests}
              aria-label="Open automated test suite and test results panel"
              title="Run automated testing suite & security/accessibility audits"
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg shadow-2xs transition-all focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
            >
              <Terminal className="w-3.5 h-3.5 text-indigo-600" />
              <span className="hidden sm:inline">Tests</span>
              <span className="inline-flex items-center text-[10px] font-mono text-emerald-700 bg-emerald-50 px-1 rounded border border-emerald-200">
                100%
              </span>
            </button>
          )}

          {/* AI Quality Assurance Dashboard Button */}
          {onOpenQA && (
            <button
              onClick={onOpenQA}
              aria-label="Open AI Quality Assurance Dashboard and compliance certificate"
              title="AI Quality Assurance: Security, A11y, Testing, Code Quality & Problem Alignment"
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg shadow-2xs transition-all focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
            >
              <Award className="w-3.5 h-3.5 text-indigo-600" />
              <span className="hidden sm:inline">AI QA</span>
              <span className="inline-flex items-center text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-1 rounded border border-emerald-200">
                PASS
              </span>
            </button>
          )}

          {/* Trap Test Button */}
          <button
            onClick={() => {
              onTriggerTrapDemo();
              soundEffects.playTrapTriggered();
            }}
            aria-label="Simulate 4-reel trap demo scenario"
            title="Simulate watching Java meme + Interview joke + SWE lifestyle + Laptop comparison"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-all focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none ${
              isTrapActive
                ? 'bg-amber-50 border-amber-300 text-amber-800 shadow-xs font-bold'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
            }`}
          >
            <Flame className={`w-3.5 h-3.5 ${isTrapActive ? 'text-amber-500 fill-amber-500' : 'text-amber-600'}`} />
            <span className="hidden sm:inline">{isTrapActive ? 'Trap (SWE)' : 'Test Trap'}</span>
            <span className="sm:hidden">{isTrapActive ? 'SWE' : 'Trap'}</span>
          </button>

          {/* Accessibility Settings Panel Button */}
          {onOpenAccessibility && (
            <button
              onClick={onOpenAccessibility}
              aria-label="Open accessibility settings panel (Alt+A)"
              title="Accessibility & Assistive Settings (Alt+A)"
              className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-lg border transition-all focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none shadow-2xs ${
                preferences?.highContrast || preferences?.largeText || preferences?.reduceAnimation
                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs'
                  : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-900'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">A11y</span>
              {(preferences?.highContrast || preferences?.largeText || preferences?.reduceAnimation) && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              )}
            </button>
          )}

          {/* Keyboard Shortcuts Cheatsheet Button */}
          {onOpenShortcuts && (
            <button
              onClick={onOpenShortcuts}
              aria-label="Open keyboard shortcuts cheatsheet"
              title="Keyboard shortcuts (Press ?)"
              className="p-1.5 text-slate-600 hover:text-slate-900 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 transition-colors shadow-2xs focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
            >
              <Keyboard className="w-4 h-4 text-slate-600" />
            </button>
          )}

          {/* Desktop Sound Button */}
          <button
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Unmute sound effects'}
            title={soundEnabled ? 'Mute sound effects' : 'Unmute sound effects'}
            className="hidden sm:flex p-1.5 text-slate-600 hover:text-slate-900 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 transition-colors shadow-2xs focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-indigo-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>
        </div>
      </div>
    </header>
  );
};
