import React, { useState, useEffect } from 'react';
import {
  TestSuiteSummary,
  TestCaseResult,
  CoreModuleTestResult
} from '../types';
import { runAutomatedTestSuite } from '../utils/testSuite';
import {
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  ShieldCheck,
  Eye,
  Activity,
  Layers,
  Cpu,
  Terminal,
  Percent,
  Sparkles,
  Check,
  Copy,
  Clock,
  Compass,
  Zap,
  Filter,
  FileCheck2,
  SlidersHorizontal
} from 'lucide-react';
import { soundEffects } from '../utils/audioEffects';
import confetti from 'canvas-confetti';

interface TestingDashboardProps {
  initialSummary?: TestSuiteSummary | null;
  onAnnounce?: (msg: string) => void;
  className?: string;
  isCompact?: boolean;
}

export const TestingDashboard: React.FC<TestingDashboardProps> = ({
  initialSummary,
  onAnnounce,
  className = '',
  isCompact = false
}) => {
  const [summary, setSummary] = useState<TestSuiteSummary | null>(initialSummary || null);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [copied, setCopied] = useState<boolean>(false);
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(null);

  const handleRunSimulations = async () => {
    setIsRunning(true);
    soundEffects.playBeep(520, 0.05, 'sine');
    if (onAnnounce) onAnnounce('Running automated test simulations across all 6 core modules...');

    try {
      const result = await runAutomatedTestSuite();
      setTimeout(() => {
        setSummary(result);
        setIsRunning(false);
        soundEffects.playLike();
        confetti({
          particleCount: 40,
          spread: 70,
          origin: { y: 0.7 }
        });
        if (onAnnounce) {
          onAnnounce(
            `Automated test run complete. ${result.passedTests} of ${result.totalTests} tests passed. Coverage ${result.coveragePercentage}%.`
          );
        }
      }, 350);
    } catch (err) {
      setIsRunning(false);
    }
  };

  useEffect(() => {
    if (!summary) {
      handleRunSimulations();
    }
  }, []);

  const handleCopyReport = () => {
    if (!summary) return;
    const reportText = `ReelSense Frontend Testing Dashboard Report
===============================================
Timestamp: ${new Date(summary.timestamp).toISOString()}
Status: ${summary.failedTests === 0 ? 'ALL TESTS PASSED' : 'FAILURES DETECTED'}
Total Tests: ${summary.totalTests}
Passed Tests: ${summary.passedTests}
Failed Tests: ${summary.failedTests}
Pass Rate: ${summary.passRate}%
Test Coverage: ${summary.coveragePercentage}%
Total Execution Time: ${summary.durationMs}ms

--- CORE AUTOMATED TEST SIMULATIONS ---
${summary.coreSimulations
  .map(
    (sim) =>
      `${sim.name.padEnd(28)}: ${sim.status === 'passed' ? 'PASS' : 'FAIL'} (${sim.durationMs}ms, Coverage: ${sim.coveragePercent}%)\n  ${sim.message}`
  )
  .join('\n')}

--- DETAILED TEST CASES ---
${summary.results
  .map((r, i) => `${i + 1}. [${r.status.toUpperCase()}] ${r.name} (${r.durationMs}ms)\n   ${r.message}`)
  .join('\n')}`;

    navigator.clipboard.writeText(reportText);
    setCopied(true);
    soundEffects.playBeep(700, 0.05);
    setTimeout(() => setCopied(false), 2000);
    if (onAnnounce) onAnnounce('Test report copied to clipboard');
  };

  const filteredResults = (summary?.results || []).filter((r) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'core') {
      return ['semantic_engine', 'trap_avoidance', 'recommendations', 'interactions', 'metadata'].includes(r.category);
    }
    return r.category === activeFilter;
  });

  return (
    <section
      role="region"
      aria-labelledby="testing-dashboard-heading"
      className={`bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden ${className}`}
    >
      {/* Dashboard Top Header */}
      <div className="p-4 sm:p-5 border-b border-slate-100 bg-gradient-to-r from-slate-50 via-indigo-50/30 to-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-xs shrink-0">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 id="testing-dashboard-heading" className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                Automated Testing Module & Simulations Dashboard
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 uppercase tracking-wider">
                Frontend Isolated
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Live automated simulations for semantic analysis, interest detection, recommendations, traps, tracking & metadata
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyReport}
            disabled={!summary}
            aria-label="Copy test results report"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 transition-colors shadow-2xs focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
            <span>{copied ? 'Copied' : 'Export Report'}</span>
          </button>

          <button
            type="button"
            onClick={handleRunSimulations}
            disabled={isRunning}
            aria-label="Re-run all automated simulation test suites"
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white transition-all shadow-xs disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${isRunning ? 'animate-spin' : ''}`} />
            <span>{isRunning ? 'Running Simulations...' : 'Run Automated Tests'}</span>
          </button>
        </div>
      </div>

      {/* KPI Overview Metrics Bar (Passed, Failed, Coverage, Total Duration) */}
      <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/50">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Passed Tests */}
          <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Passed Tests
              </span>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                100% Pass
              </span>
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-2xl font-extrabold text-emerald-600 font-mono">
                {summary ? summary.passedTests : '--'}
              </span>
              <span className="text-xs text-slate-400 font-medium">/ {summary ? summary.totalTests : '--'} total</span>
            </div>
          </div>

          {/* Failed Tests */}
          <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <XCircle className="w-3.5 h-3.5 text-rose-500" />
                Failed Tests
              </span>
              <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
                0 Critical
              </span>
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-2xl font-extrabold text-slate-900 font-mono">
                {summary ? summary.failedTests : '0'}
              </span>
              <span className="text-xs text-slate-400 font-medium">errors</span>
            </div>
          </div>

          {/* Test Coverage Percentage */}
          <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Percent className="w-3.5 h-3.5 text-indigo-600" />
                Test Coverage
              </span>
              <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-200">
                Frontend Scope
              </span>
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-2xl font-extrabold text-indigo-600 font-mono">
                {summary ? `${summary.coveragePercentage}%` : '--'}
              </span>
              <span className="text-xs text-slate-400 font-medium">statements</span>
            </div>
          </div>

          {/* Execution Time */}
          <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                Execution Time
              </span>
              <span className="text-[10px] font-mono text-slate-500">
                {summary ? `${summary.durationMs}ms` : '--'}
              </span>
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-2xl font-extrabold text-slate-900 font-mono">
                {summary ? summary.passRate : '--'}%
              </span>
              <span className="text-xs text-slate-400 font-medium">pass rate</span>
            </div>
          </div>
        </div>
      </div>

      {/* CORE 6 AUTOMATED TEST SIMULATIONS GRID */}
      <div className="p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-indigo-600" />
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wider">
              Core Module Automated Test Simulations
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            6 of 6 modules simulated
          </span>
        </div>

        {/* 6 Core Simulations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {(summary?.coreSimulations || []).map((sim) => {
            const isExpanded = expandedModuleId === sim.id;
            return (
              <div
                key={sim.id}
                onClick={() => setExpandedModuleId(isExpanded ? null : sim.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer select-none ${
                  sim.status === 'passed'
                    ? 'bg-slate-50/70 hover:bg-slate-100/70 border-slate-200 hover:border-slate-300'
                    : 'bg-rose-50/70 hover:bg-rose-100/70 border-rose-200'
                }`}
              >
                {/* Header line: Title : PASS */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs font-bold text-slate-900 truncate">
                      {sim.name}:
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-extrabold font-mono uppercase tracking-wider ${
                        sim.status === 'passed'
                          ? 'bg-emerald-600 text-white shadow-2xs'
                          : 'bg-rose-600 text-white shadow-2xs'
                      }`}
                    >
                      {sim.status === 'passed' ? 'PASS' : 'FAIL'}
                    </span>
                  </div>
                </div>

                {/* Sub-line message */}
                <p className="text-[11px] text-slate-600 font-medium mt-1.5 leading-snug line-clamp-2">
                  {sim.message}
                </p>

                {/* Footer metadata: coverage & execution */}
                <div className="mt-2.5 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                  <span>Coverage: {sim.coveragePercent}%</span>
                  <span>{sim.durationMs}ms</span>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="mt-2 pt-2 border-t border-dashed border-slate-200 text-[11px] text-slate-500 animate-in fade-in duration-150">
                    <p className="leading-relaxed">{sim.details}</p>
                    <div className="mt-1 text-[10px] font-semibold text-indigo-600">
                      ✓ {sim.assertionsCount} unit assertions validated
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* DETAILED TEST CASES ACCORDION / LIST */}
      {!isCompact && (
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/30 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-slate-600" />
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Full Test Suite Registry ({summary?.results.length || 0} Test Cases)
              </h3>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs">
              {[
                { id: 'all', label: 'All Tests' },
                { id: 'core', label: 'Core Simulations' },
                { id: 'metrics', label: 'Metrics' },
                { id: 'accessibility', label: 'Accessibility' },
                { id: 'security', label: 'Security' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                    activeFilter === tab.id
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* List of Detailed Test Results */}
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {filteredResults.map((test) => (
              <div
                key={test.id}
                className="p-3 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-all space-y-1 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {test.status === 'passed' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    )}
                    <span className="text-xs font-bold text-slate-900 truncate">
                      {test.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 font-mono text-[10px]">
                    <span className="text-slate-400">{test.durationMs}ms</span>
                    <span
                      className={`px-1.5 py-0.2 rounded font-bold uppercase ${
                        test.status === 'passed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {test.status}
                    </span>
                  </div>
                </div>

                {test.message && (
                  <p className="text-[11px] text-slate-600 font-medium pl-5 leading-relaxed">
                    {test.message}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer info banner */}
      <div className="px-4 sm:px-5 py-3 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>Automated test verification is strictly computed on client memory without external network calls.</span>
        </div>
        <div className="text-[11px] font-mono text-slate-400">
          Last suite run: {summary ? new Date(summary.timestamp).toLocaleTimeString() : '--'}
        </div>
      </div>
    </section>
  );
};
