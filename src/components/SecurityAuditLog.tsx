import React, { useState, useMemo } from 'react';
import { SecurityAuditEntry, UserInteraction, ReelItem } from '../types';
import { generateSecurityAuditLogs } from '../utils/security';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  FileCheck,
  Search,
  Filter,
  Copy,
  Check,
  Eye,
  Heart,
  Bookmark,
  Share2,
  SkipForward,
  RotateCcw,
  Sparkles,
  Zap,
  Terminal,
  Activity,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { soundEffects } from '../utils/audioEffects';

interface SecurityAuditLogProps {
  interactions: UserInteraction[];
  reels: ReelItem[];
  isTrapActive: boolean;
}

export const SecurityAuditLog: React.FC<SecurityAuditLogProps> = ({
  interactions,
  reels,
  isTrapActive
}) => {
  const [filterType, setFilterType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  // Generate real-time chronological audit trail
  const allLogs: SecurityAuditEntry[] = useMemo(() => {
    return generateSecurityAuditLogs(interactions, reels, isTrapActive);
  }, [interactions, reels, isTrapActive]);

  // Filter and search logs
  const filteredLogs = useMemo(() => {
    return allLogs.filter((log) => {
      const matchesFilter =
        filterType === 'all' ||
        (filterType === 'verified' && log.validationStatus === 'Verified') ||
        (filterType === 'clamped' && log.validationStatus === 'Clamped') ||
        (filterType === 'trap' && log.eventType === 'trap_synthesis') ||
        (filterType === 'telemetry' && ['watch', 'like', 'save', 'share', 'replay', 'skip'].includes(log.eventType));

      const matchesSearch =
        searchQuery.trim() === '' ||
        log.targetTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.sanitizationAction.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.eventType.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [allLogs, filterType, searchQuery]);

  const handleCopyLogs = () => {
    soundEffects.playLike();
    const formatted = JSON.stringify(filteredLogs, null, 2);
    navigator.clipboard.writeText(formatted);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'watch':
        return <Eye className="w-3.5 h-3.5 text-indigo-600" />;
      case 'like':
        return <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />;
      case 'save':
        return <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />;
      case 'share':
        return <Share2 className="w-3.5 h-3.5 text-sky-500" />;
      case 'skip':
        return <SkipForward className="w-3.5 h-3.5 text-slate-400" />;
      case 'replay':
        return <RotateCcw className="w-3.5 h-3.5 text-emerald-500" />;
      case 'trap_synthesis':
        return <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />;
      case 'vector_compute':
        return <Sparkles className="w-3.5 h-3.5 text-purple-600" />;
      default:
        return <FileCheck className="w-3.5 h-3.5 text-emerald-600" />;
    }
  };

  const getStatusBadge = (status: SecurityAuditEntry['validationStatus']) => {
    switch (status) {
      case 'Verified':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
            <Check className="w-2.5 h-2.5 stroke-[3]" />
            Verified
          </span>
        );
      case 'Clamped':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200 flex items-center gap-1">
            <ShieldCheck className="w-2.5 h-2.5" />
            Clamped
          </span>
        );
      case 'Sanitized':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200 flex items-center gap-1">
            <Lock className="w-2.5 h-2.5" />
            Sanitized
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
            Fallback Guard
          </span>
        );
    }
  };

  const formatTimestamp = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div
      id="security-audit-log-panel"
      role="region"
      aria-label="Security Audit Log & Telemetry Verification"
      className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4"
    >
      {/* Header with Title, Live Badge, and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-2xs">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900 leading-tight">Security Audit Log</h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Zero-Trust Logger
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Chronological ledger of user events, input boundary validations, and sanitization actions
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Copy Report Button */}
          <button
            onClick={handleCopyLogs}
            aria-label="Copy security audit log as JSON"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-slate-900 transition-all shadow-2xs focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            {isCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>Export Log</span>
              </>
            )}
          </button>

          {/* Expand/Collapse Toggle */}
          <button
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-label={isExpanded ? 'Collapse audit log' : 'Expand audit log'}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-all focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <>
          {/* Filter & Search Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-0.5">
            {/* Filter Buttons */}
            <div className="flex items-center gap-1.5 flex-wrap" role="toolbar" aria-label="Audit log filters">
              <button
                onClick={() => setFilterType('all')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                  filterType === 'all'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                }`}
              >
                All Events ({allLogs.length})
              </button>
              <button
                onClick={() => setFilterType('telemetry')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                  filterType === 'telemetry'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                }`}
              >
                Telemetry Signals
              </button>
              <button
                onClick={() => setFilterType('clamped')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                  filterType === 'clamped'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                }`}
              >
                Range Clamped
              </button>
              <button
                onClick={() => setFilterType('verified')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                  filterType === 'verified'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                }`}
              >
                Verified
              </button>
              {isTrapActive && (
                <button
                  onClick={() => setFilterType('trap')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1 ${
                    filterType === 'trap'
                      ? 'bg-amber-600 text-white shadow-2xs'
                      : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200'
                  }`}
                >
                  <Zap className="w-3 h-3 fill-current" />
                  Trap Synthesis
                </button>
              )}
            </div>

            {/* Search Box */}
            <div className="relative min-w-[200px]">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search audit trail..."
                aria-label="Search security audit log"
                className="w-full pl-8 pr-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
              />
            </div>
          </div>

          {/* Audit Entries Feed List */}
          <div
            className="space-y-2 max-h-[320px] overflow-y-auto pr-1 border border-slate-100 rounded-lg p-1.5 bg-slate-50/50"
            role="feed"
            aria-label="Chronological security audit events"
          >
            {filteredLogs.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                No security audit events match the current filter criteria.
              </div>
            ) : (
              filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className="bg-white p-3 rounded-lg border border-slate-200/90 hover:border-slate-300 hover:shadow-2xs transition-all space-y-1.5"
                >
                  {/* Row 1: Timestamp, Event Type, Status Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-5 h-5 rounded-md bg-slate-100 flex items-center justify-center shrink-0">
                        {getEventIcon(log.eventType)}
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 shrink-0 font-medium">
                        {formatTimestamp(log.timestamp)}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 truncate">
                        {log.eventType.replace('_', ' ')}
                      </span>
                    </div>

                    <div className="shrink-0">
                      {getStatusBadge(log.validationStatus)}
                    </div>
                  </div>

                  {/* Row 2: Target Title */}
                  <div className="text-xs font-semibold text-slate-900 truncate pl-7">
                    {log.targetTitle}
                  </div>

                  {/* Row 3: Action & Sanitization Detail */}
                  <div className="pl-7 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-600 bg-slate-50/80 p-2 rounded border border-slate-100">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        Action Applied
                      </span>
                      <span className="font-medium text-indigo-700">
                        {log.sanitizationAction}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        Verification Detail
                      </span>
                      <span className="text-slate-600 truncate block">
                        {log.details}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Bottom Security Telemetry Summary Counter Bar */}
          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 font-medium">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Total Audited Events: <strong className="text-slate-800">{allLogs.length}</strong></span>
              </span>
              <span className="hidden sm:inline text-slate-300">·</span>
              <span className="hidden sm:inline">
                Sanitization Mode: <strong className="text-slate-800 font-mono">HTML-Escaped / Range-Clamped</strong>
              </span>
            </div>

            <div className="text-[10px] font-mono text-slate-400">
              Zero Trust Sandbox: client://sandbox.local
            </div>
          </div>
        </>
      )}
    </div>
  );
};
