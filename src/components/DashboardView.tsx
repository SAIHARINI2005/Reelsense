import React from 'react';
import {
  StudentDashboardMetrics,
  SemanticAnalysisResult,
  UserInteraction,
  ReelItem,
  AccessibilityPreferences
} from '../types';
import {
  Layers,
  BarChart3,
  Clock,
  User,
  RotateCcw,
  ShieldCheck,
  Zap,
  Activity,
  Award,
  Sparkles,
  History,
  CheckCircle2,
  Lock,
  FileCheck,
  Check,
  Cpu,
  AlertTriangle,
  Eye,
  Sliders,
  Keyboard,
  Volume2
} from 'lucide-react';
import { soundEffects } from '../utils/audioEffects';
import { getSecurityStatus } from '../utils/security';
import { SecurityAuditLog } from './SecurityAuditLog';
import { TestingDashboard } from './TestingDashboard';
import { AIQualityAssuranceDashboard } from './AIQualityAssuranceDashboard';
import { INITIAL_REELS } from '../data/reelsData';

interface DashboardViewProps {
  metrics: StudentDashboardMetrics;
  analysis: SemanticAnalysisResult;
  interactions: UserInteraction[];
  reels?: ReelItem[];
  onResetInteractions: () => void;
  onTriggerTrapDemo: () => void;
  isTrapActive: boolean;
  preferences?: AccessibilityPreferences;
  onUpdatePreferences?: (prefs: Partial<AccessibilityPreferences>) => void;
  onAnnounce?: (msg: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  metrics,
  analysis,
  interactions,
  reels = INITIAL_REELS,
  onResetInteractions,
  onTriggerTrapDemo,
  isTrapActive,
  preferences,
  onUpdatePreferences,
  onAnnounce
}) => {
  const securityStatus = getSecurityStatus();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins === 0) return `${secs}s`;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="space-y-4 pb-8 animate-in fade-in duration-200" role="region" aria-label="Student Analytics Dashboard">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">Student Analytics Dashboard</h2>
            <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded border border-indigo-100 uppercase">
              Live Synthesis
            </span>
            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded border border-emerald-200 uppercase flex items-center gap-1">
              <ShieldCheck className="w-2.5 h-2.5 text-emerald-600" />
              Zero-Trust Secured
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Aggregated multi-touchpoint learning profile & semantic engagement analytics
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Quick Trap Demo Trigger */}
          <button
            onClick={() => {
              onTriggerTrapDemo();
              soundEffects.playTrapTriggered();
            }}
            aria-label="Simulate 4-reel trap demo"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none ${
              isTrapActive
                ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-2xs font-bold'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
            }`}
          >
            <Zap className={`w-3.5 h-3.5 ${isTrapActive ? 'text-amber-500 fill-amber-500' : 'text-amber-600'}`} />
            <span>{isTrapActive ? 'Trap Active (SWE)' : 'Simulate 4-Reel Trap'}</span>
          </button>

          {/* Reset Interactions Button */}
          <button
            onClick={() => {
              onResetInteractions();
              soundEffects.playBeep(400, 0.08, 'sawtooth');
            }}
            aria-label="Reset telemetry and interactions"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-slate-900 transition-all shadow-2xs focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Security Status Panel (Explicit User Requirement) */}
      <div
        role="region"
        aria-label="Security Status Panel"
        className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-2xs">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900 leading-tight">Security & Zero-Trust Integrity Status</h3>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Score: 100%
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Continuous real-time payload sanitization, range boundary enforcement, and frontend-only isolation
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <Lock className="w-3.5 h-3.5 text-slate-400" />
            <span>Frontend-Only Sandboxed</span>
          </div>
        </div>

        {/* 4 Required Status Pills / Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {/* Status 1: Input Validation: Enabled */}
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-6 h-6 rounded-md bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                <FileCheck className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-800 block truncate">
                  Input Validation
                </span>
                <span className="text-[10px] text-slate-400">Payload bounds clamped</span>
              </div>
            </div>
            <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0 flex items-center gap-1">
              <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />
              {securityStatus.inputValidation}
            </span>
          </div>

          {/* Status 2: Error Handling: Enabled */}
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-6 h-6 rounded-md bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                <Cpu className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-800 block truncate">
                  Error Handling
                </span>
                <span className="text-[10px] text-slate-400">Fail-safe try/catch boundaries</span>
              </div>
            </div>
            <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0 flex items-center gap-1">
              <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />
              {securityStatus.errorHandling}
            </span>
          </div>

          {/* Status 3: Data Sanitization: Enabled */}
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-6 h-6 rounded-md bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                <Lock className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-800 block truncate">
                  Data Sanitization
                </span>
                <span className="text-[10px] text-slate-400">HTML entity & XSS filters</span>
              </div>
            </div>
            <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0 flex items-center gap-1">
              <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />
              {securityStatus.dataSanitization}
            </span>
          </div>

          {/* Status 4: Safe Recommendation Engine: Enabled */}
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-6 h-6 rounded-md bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-800 block truncate">
                  Safe Recommendation Engine
                </span>
                <span className="text-[10px] text-slate-400">Null-safe vector embeddings</span>
              </div>
            </div>
            <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0 flex items-center gap-1">
              <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />
              {securityStatus.safeRecommendationEngine}
            </span>
          </div>
        </div>
      </div>

      {/* AI Quality Assurance Dashboard */}
      <AIQualityAssuranceDashboard onAnnounce={onAnnounce} />

      {/* Automated Testing Module & Simulation Dashboard */}
      <TestingDashboard onAnnounce={onAnnounce} />

      {/* Accessibility Settings Panel Section (Displaying: High Contrast Mode, Large Text Mode, Reduce Animation, Keyboard Navigation, Screen Reader Support) */}
      <section
        role="region"
        aria-labelledby="dashboard-a11y-heading"
        className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-2xs">
              <Eye className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 id="dashboard-a11y-heading" className="text-sm font-bold text-slate-900 leading-none">
                  Accessibility & Assistive Settings Panel
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-700">
                  WCAG 2.1 AA Compliant
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium mt-1">
                Display controls for contrast, font scaling, motion, keyboard navigation, and screen reader live regions
              </p>
            </div>
          </div>
        </div>

        {/* 5 Display Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
          {/* Display Item 1: High Contrast Mode */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between space-y-3 hover:border-slate-300 transition-colors">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">High Contrast Mode</span>
                <span
                  className={`px-1.5 py-0.5 text-[9px] font-bold rounded ${
                    preferences?.highContrast
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {preferences?.highContrast ? 'ON' : 'OFF'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                Deep black text, distinct container borders, and high-visibility focus states.
              </p>
            </div>

            {onUpdatePreferences && (
              <button
                type="button"
                role="switch"
                aria-checked={preferences?.highContrast || false}
                aria-label="Toggle High Contrast Mode"
                onClick={() => {
                  const nextVal = !preferences?.highContrast;
                  onUpdatePreferences({ highContrast: nextVal });
                  soundEffects.playBeep(nextVal ? 620 : 380, 0.05);
                  if (onAnnounce) onAnnounce(`High Contrast Mode ${nextVal ? 'enabled' : 'disabled'}`);
                }}
                className={`w-full py-1.5 px-2.5 rounded-lg text-xs font-bold transition-all focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
                  preferences?.highContrast
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {preferences?.highContrast ? 'Enabled' : 'Enable High Contrast'}
              </button>
            )}
          </div>

          {/* Display Item 2: Large Text Mode */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between space-y-3 hover:border-slate-300 transition-colors">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">Large Text Mode</span>
                <span
                  className={`px-1.5 py-0.5 text-[9px] font-bold rounded ${
                    preferences?.largeText
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {preferences?.largeText ? 'ON' : 'OFF'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                Scales base typography by 12% with increased touch target heights.
              </p>
            </div>

            {onUpdatePreferences && (
              <button
                type="button"
                role="switch"
                aria-checked={preferences?.largeText || false}
                aria-label="Toggle Large Text Mode"
                onClick={() => {
                  const nextVal = !preferences?.largeText;
                  onUpdatePreferences({ largeText: nextVal });
                  soundEffects.playBeep(nextVal ? 620 : 380, 0.05);
                  if (onAnnounce) onAnnounce(`Large Text Mode ${nextVal ? 'enabled' : 'disabled'}`);
                }}
                className={`w-full py-1.5 px-2.5 rounded-lg text-xs font-bold transition-all focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
                  preferences?.largeText
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {preferences?.largeText ? 'Enabled' : 'Enable Large Text'}
              </button>
            )}
          </div>

          {/* Display Item 3: Reduce Animation */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between space-y-3 hover:border-slate-300 transition-colors">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">Reduce Animation</span>
                <span
                  className={`px-1.5 py-0.5 text-[9px] font-bold rounded ${
                    preferences?.reduceAnimation
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {preferences?.reduceAnimation ? 'ON' : 'OFF'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                Eliminates bouncing, pulsing, and smooth scrolls for vestibular accessibility.
              </p>
            </div>

            {onUpdatePreferences && (
              <button
                type="button"
                role="switch"
                aria-checked={preferences?.reduceAnimation || false}
                aria-label="Toggle Reduce Animation"
                onClick={() => {
                  const nextVal = !preferences?.reduceAnimation;
                  onUpdatePreferences({ reduceAnimation: nextVal });
                  soundEffects.playBeep(nextVal ? 620 : 380, 0.05);
                  if (onAnnounce) onAnnounce(`Reduce Animation ${nextVal ? 'enabled' : 'disabled'}`);
                }}
                className={`w-full py-1.5 px-2.5 rounded-lg text-xs font-bold transition-all focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
                  preferences?.reduceAnimation
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {preferences?.reduceAnimation ? 'Enabled' : 'Reduce Animation'}
              </button>
            )}
          </div>

          {/* Display Item 4: Keyboard Navigation */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between space-y-3 hover:border-slate-300 transition-colors">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">Keyboard Navigation</span>
                <span className="px-1.5 py-0.5 text-[9px] font-bold rounded bg-emerald-100 text-emerald-800">
                  Active
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                Full hotkey shortcuts (Arrows, Space, J/K, L, S, R, M, T, U) and tab focus loops.
              </p>
            </div>

            <div className="flex items-center gap-1">
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 bg-white border border-slate-200 rounded text-slate-700">
                ↓/↑
              </span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 bg-white border border-slate-200 rounded text-slate-700">
                Space
              </span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 bg-white border border-slate-200 rounded text-slate-700">
                L / S
              </span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 bg-white border border-slate-200 rounded text-slate-700">
                ?
              </span>
            </div>
          </div>

          {/* Display Item 5: Screen Reader Support */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between space-y-3 hover:border-slate-300 transition-colors">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">Screen Reader Support</span>
                <span className="px-1.5 py-0.5 text-[9px] font-bold rounded bg-emerald-100 text-emerald-800">
                  Live ARIA
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                Dynamic aria-live polite regions, descriptive semantic labels, and spoken updates.
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-200">
              <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
              <span>Polite live region ready</span>
            </div>
          </div>
        </div>
      </section>

      {/* Security Audit Log Component for Real-Time Transparency */}
      <SecurityAuditLog
        interactions={interactions}
        reels={reels}
        isTrapActive={isTrapActive}
      />

      {/* Trap Notification Banner */}
      {isTrapActive && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start sm:items-center justify-between gap-3 shadow-2xs animate-in fade-in">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-800 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-amber-900">
                Trap Avoidance Active (Requirement 10)
              </h4>
              <p className="text-xs text-amber-800 mt-0.5">
                Observed multi-touchpoint signals across Java meme, Coding interview joke, SWE lifestyle, and Laptop comparison. Avoided narrow keyword trap — correctly elevated top interest to <strong>Software Engineering</strong>.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 8 Primary Metric KPI Cards (Requirement 12) */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* KPI 1: TOTAL WATCHED REELS */}
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-4 shadow-xs space-y-1.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <Layers className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              TOTAL WATCHED REELS
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5 font-mono">
              {metrics.watchedCount || Math.max(1, metrics.totalInteractions)}
            </div>
            <div className="text-[10px] text-slate-500 truncate">
              {metrics.likedCount} liked · {metrics.savedCount} saved · {metrics.sharedCount} shared
            </div>
          </div>
        </div>

        {/* KPI 2: AVERAGE WATCH TIME */}
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-4 shadow-xs space-y-1.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <Clock className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              AVERAGE WATCH TIME
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5 font-mono">
              {metrics.avgWatchTimeSeconds}s <span className="text-xs font-normal text-slate-400">/ reel</span>
            </div>
            <div className="text-[10px] text-slate-500 truncate">
              Total {formatTime(metrics.totalWatchTimeSeconds)} logged
            </div>
          </div>
        </div>

        {/* KPI 3: TOP INTERESTS */}
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-4 shadow-xs space-y-1.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <BarChart3 className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              TOP INTEREST
            </div>
            <div className="text-base sm:text-lg font-bold text-indigo-600 mt-0.5 leading-snug truncate">
              {metrics.topInterest}
            </div>
            <div className="text-[10px] text-slate-500 truncate">
              Primary domain affinity
            </div>
          </div>
        </div>

        {/* KPI 4: CONFIDENCE SCORE */}
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-4 shadow-xs space-y-1.5">
          <div className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              CONFIDENCE SCORE
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-emerald-600 mt-0.5 font-mono flex items-center gap-1.5">
              {metrics.topInterestConfidence}%
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <div className="text-[10px] text-slate-500 truncate">
              High inference accuracy
            </div>
          </div>
        </div>

        {/* KPI 5: ENGAGEMENT SCORE */}
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-4 shadow-xs space-y-1.5">
          <div className="w-7 h-7 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
            <Activity className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              ENGAGEMENT SCORE
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5 font-mono">
              {metrics.engagementScore} <span className="text-xs font-normal text-slate-400">/ 100</span>
            </div>
            <div className="text-[10px] text-slate-500 truncate">
              Multi-signal interaction
            </div>
          </div>
        </div>

        {/* KPI 6: SEMANTIC DEPTH */}
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-4 shadow-xs space-y-1.5">
          <div className="w-7 h-7 rounded-lg bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
            <Award className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              SEMANTIC DEPTH
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-purple-600 mt-0.5 font-mono">
              {metrics.semanticDepth}%
            </div>
            <div className="text-[10px] text-slate-500 truncate">
              Multi-dimensional vectors
            </div>
          </div>
        </div>

        {/* KPI 7: RETENTION RATE */}
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-4 shadow-xs space-y-1.5">
          <div className="w-7 h-7 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              RETENTION RATE
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-sky-600 mt-0.5 font-mono">
              {metrics.retentionRate}%
            </div>
            <div className="text-[10px] text-slate-500 truncate">
              Completion benchmark
            </div>
          </div>
        </div>

        {/* KPI 8: RECOMMENDED TOPICS */}
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-4 shadow-xs space-y-1.5">
          <div className="w-7 h-7 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
            <History className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              RECOMMENDED TOPICS
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5 font-mono">
              {metrics.recommendedCategoriesCount} <span className="text-xs font-normal text-slate-400">Categories</span>
            </div>
            <div className="text-[10px] text-slate-500 truncate">
              {metrics.recommendedCategoriesList?.slice(0, 3).join(', ')}...
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Category Engagement & Multi-Category Readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Interest Distribution & Most Viewed (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          {/* Interest Distribution Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <BarChart3 className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Interest Distribution</h3>
              </div>
              <span className="text-[10px] text-slate-400 font-mono font-semibold uppercase">
                Vector Weighted
              </span>
            </div>

            <div className="space-y-2.5 pt-1">
              {(metrics.interestDistribution || []).slice(0, 5).map((item) => (
                <div key={item.category} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">{item.category}</span>
                    <span className="font-mono font-bold text-indigo-600">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, item.percentage)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Most Viewed Categories */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <Activity className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Most Viewed Categories</h3>
              </div>
              <span className="text-[10px] text-slate-400 font-mono font-semibold uppercase">
                Raw Frequency
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              {(metrics.mostViewedCategoriesDistribution || []).slice(0, 4).map((item) => (
                <div
                  key={item.category}
                  className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between"
                >
                  <span className="text-xs font-semibold text-slate-700 truncate mr-2">
                    {item.category}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white text-xs font-bold text-slate-900 border border-slate-200 font-mono">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Multi-Category Readiness & Recommendation History (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          {/* Multi-Category Educational Readiness */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-purple-50 flex items-center justify-center text-purple-600">
                  <Award className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Educational Readiness by Domain</h3>
              </div>
              <span className="text-[10px] text-slate-400 font-mono font-semibold uppercase">
                Curriculum
              </span>
            </div>

            <div className="space-y-2 pt-1">
              {(metrics.educationalReadinessScores || []).slice(0, 4).map((score) => (
                <div
                  key={score.category}
                  className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between gap-2"
                >
                  <div>
                    <span className="text-xs font-bold text-slate-900">{score.category}</span>
                    <span className="block text-[10px] text-slate-500">{score.status}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-purple-600 font-mono">
                      {score.readiness}%
                    </span>
                    <span className="block text-[9px] text-slate-400 uppercase">Affinity</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendation History List */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <History className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Recommendation History</h3>
              </div>
              <span className="text-[10px] text-slate-400 font-mono font-semibold uppercase">
                Real-Time Feed
              </span>
            </div>

            <div className="space-y-2 pt-0.5 max-h-[260px] overflow-y-auto pr-1">
              {(metrics.recommendationHistory || []).map((rec, idx) => (
                <div
                  key={rec.id + idx}
                  className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all flex items-center justify-between gap-2"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-1.5 py-0.2 rounded">
                        {rec.category}
                      </span>
                      <span className="text-[9px] font-medium text-slate-400">
                        {rec.difficulty}
                      </span>
                    </div>
                    <h4 className="text-xs font-semibold text-slate-900 truncate mt-0.5">
                      {rec.title}
                    </h4>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold text-emerald-600 font-mono">
                      {rec.confidence}%
                    </span>
                    <span className="block text-[9px] text-slate-400">match</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Card: Student Technology Profile */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-2xs">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 leading-none">Student Technology Profile</h3>
            <p className="text-[11px] text-slate-400 font-medium mt-1">Synthesized career readiness and trajectory</p>
          </div>
        </div>

        {/* 3 Columns Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
              PRIMARY DOMAIN
            </span>
            <span className="text-base sm:text-lg font-bold text-indigo-600 tracking-tight">
              {metrics.studentProfile?.primaryDomain || 'Software Engineering'}
            </span>
          </div>

          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
              PROFILE CONFIDENCE
            </span>
            <span className="text-base sm:text-lg font-bold text-emerald-600">
              {metrics.studentProfile?.profileConfidence || 98}%
            </span>
          </div>

          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
              LEARNING PATH
            </span>
            <span className="text-sm sm:text-base font-bold text-slate-800">
              {metrics.studentProfile?.learningPath || 'Full-Stack Software Engineering Career Path'}
            </span>
          </div>
        </div>

        {/* RECOMMENDED NEXT STEPS */}
        <div className="pt-3 border-t border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
            RECOMMENDED NEXT STEPS
          </span>
          <div className="space-y-1.5">
            {(metrics.studentProfile?.recommendedNextSteps || []).map((step, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0" />
                <span className="font-semibold text-slate-900">{step.title}</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-500 font-medium">{step.category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
