/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { TabType, UserInteraction, InteractionHistoryItem, ReelItem, AccessibilityPreferences } from './types';
import { INITIAL_REELS } from './data/reelsData';
import { runSemanticAnalysis, computeDashboardMetrics } from './utils/semanticEngine';
import { Header } from './components/Header';
import { VerticalReelFeed } from './components/VerticalReelFeed';
import { InteractionHistoryPanel } from './components/InteractionHistoryPanel';
import { ExactFormatCard } from './components/ExactFormatCard';
import { TrapDetectionCard } from './components/TrapDetectionCard';
import { AIReasoningCard } from './components/AIReasoningCard';
import { AIInterestCard } from './components/AIInterestCard';
import { RecommendationEngineCard } from './components/RecommendationEngineCard';
import { PlayableReelModal } from './components/PlayableReelModal';
import { ExtensionTrackingModal } from './components/ExtensionTrackingModal';
import { TestResultsModal } from './components/TestResultsModal';
import { QAModal } from './components/QAModal';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { AccessibilityPanel } from './components/AccessibilityPanel';
import { DashboardView } from './components/DashboardView';
import { AIInsightsView } from './components/AIInsightsView';
import { soundEffects } from './utils/audioEffects';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('feed');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [reels, setReels] = useState<ReelItem[]>(INITIAL_REELS);
  const [activeReelId, setActiveReelId] = useState<string>('reel-1');
  const [playerModalReelId, setPlayerModalReelId] = useState<string | null>(null);

  // Accessibility Preferences State (WCAG 2.1 AA)
  const [accessibilityPreferences, setAccessibilityPreferences] = useState<AccessibilityPreferences>(() => {
    try {
      const saved = localStorage.getItem('reelsense_a11y_prefs');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // Fallback
    }
    return {
      highContrast: false,
      largeText: false,
      reduceAnimation: false,
      keyboardNav: true,
      screenReaderSupport: true
    };
  });

  // Screen Reader Live Announcements State
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>(
    'ReelSense AI loaded. Semantic video feed ready.'
  );
  const [liveAnnouncementLog, setLiveAnnouncementLog] = useState<string[]>([
    'ReelSense AI loaded. Semantic video feed ready.'
  ]);

  const announceMessage = useCallback((message: string) => {
    setLiveAnnouncement(message);
    setLiveAnnouncementLog((prev) => [...prev, message].slice(-20));
  }, []);

  const handleUpdateAccessibility = (updates: Partial<AccessibilityPreferences>) => {
    setAccessibilityPreferences((prev) => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem('reelsense_a11y_prefs', JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  };

  const handleResetAccessibility = () => {
    const defaults: AccessibilityPreferences = {
      highContrast: false,
      largeText: false,
      reduceAnimation: false,
      keyboardNav: true,
      screenReaderSupport: true
    };
    setAccessibilityPreferences(defaults);
    try {
      localStorage.setItem('reelsense_a11y_prefs', JSON.stringify(defaults));
    } catch (e) {}
    announceMessage('Accessibility settings reset to default.');
  };

  // Browser Extension Tracking & Modal States
  const [isYouTubeConnected, setIsYouTubeConnected] = useState<boolean>(false);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState<boolean>(false);
  const [isTestModalOpen, setIsTestModalOpen] = useState<boolean>(false);
  const [isQAModalOpen, setIsQAModalOpen] = useState<boolean>(false);
  const [isShortcutsModalOpen, setIsShortcutsModalOpen] = useState<boolean>(false);
  const [isAccessibilityModalOpen, setIsAccessibilityModalOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Global Keyboard Navigation & Accessibility Shortcuts
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        setIsShortcutsModalOpen((prev) => !prev);
      } else if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        setIsAccessibilityModalOpen((prev) => !prev);
      } else if (e.key === 'u' || e.key === 'U') {
        e.preventDefault();
        setIsTestModalOpen((prev) => !prev);
      } else if (e.key === 'q' || e.key === 'Q') {
        e.preventDefault();
        setIsQAModalOpen((prev) => !prev);
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        handleTriggerTrapDemo();
      } else if (e.key === '1') {
        e.preventDefault();
        setActiveTab('feed');
        announceMessage('Switched to Video Feed view');
      } else if (e.key === '2') {
        e.preventDefault();
        setActiveTab('insights');
        announceMessage('Switched to AI Semantic Insights view');
      } else if (e.key === '3') {
        e.preventDefault();
        setActiveTab('dashboard');
        announceMessage('Switched to Analytics Dashboard view');
      } else if (e.key === 'Escape') {
        setIsTestModalOpen(false);
        setIsQAModalOpen(false);
        setIsShortcutsModalOpen(false);
        setIsTrackingModalOpen(false);
        setIsAccessibilityModalOpen(false);
        setPlayerModalReelId(null);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [announceMessage]);

  // Dynamic infinite scroll append handler
  const handleAppendNewReels = (newReels: ReelItem[]) => {
    setReels((prev) => [...prev, ...newReels]);
  };

  // User interactions raw stream
  const [interactions, setInteractions] = useState<UserInteraction[]>([
    {
      reelId: 'reel-1',
      action: 'watch',
      watchPercentage: 100,
      watchTimeSeconds: 15,
      timestamp: Date.now() - 4000
    },
    {
      reelId: 'reel-1',
      action: 'like',
      watchPercentage: 100,
      watchTimeSeconds: 15,
      timestamp: Date.now() - 3000
    }
  ]);

  // Last 8 detailed interaction history items
  const [history, setHistory] = useState<InteractionHistoryItem[]>([
    {
      id: 'hist-init-1',
      reelId: 'reel-1',
      reelTitle: 'When the code finally compiles 😩',
      creatorHandle: '@javadev_daily',
      categoryBadge: 'PROGRAMMING MEMES',
      semanticCategory: 'Programming',
      description: "That 3:45 AM feeling when zero compilation errors after 40 consecutive NullPointerExceptions.",
      hashtags: ['#java', '#devmemes', '#programming', '#coderlife', '#shorts'],
      likesCount: 142800,
      commentsCount: 3840,
      sharesCount: 19200,
      watchTimeSeconds: 15,
      watchPercentage: 100,
      liked: true,
      saved: false,
      skipped: false,
      shared: false,
      replays: 1,
      timestamp: Date.now() - 4000
    }
  ]);

  // Record Interaction Handler (called automatically on scroll or button action)
  const handleRecordInteraction = (
    reelId: string,
    action: UserInteraction['action'],
    watchPercentage?: number,
    watchTimeSeconds?: number
  ) => {
    try {
      if (!reelId) return;
      setActiveReelId(reelId);
      const targetReel = reels.find((r) => r.id === reelId) || INITIAL_REELS.find((r) => r.id === reelId) || INITIAL_REELS[0];
      const now = Date.now();

      const seconds = watchTimeSeconds !== undefined
        ? Math.max(0, watchTimeSeconds)
        : Math.round(((watchPercentage || 100) / 100) * (targetReel?.durationSeconds || 15));

      // 1. Update raw interaction array
      setInteractions((prev) => {
        const filtered = prev.filter((i) => !(i.reelId === reelId && i.action === action));
        return [
          ...filtered,
          {
            reelId,
            action,
            watchPercentage: Math.min(100, Math.max(0, watchPercentage || 100)),
            watchTimeSeconds: seconds,
            timestamp: now
          }
        ];
      });

      // 2. Update detailed History panel state (keep last 8)
      setHistory((prev) => {
        const existingIndex = prev.findIndex((h) => h.reelId === reelId);
        const computedPct = watchPercentage !== undefined
          ? Math.round(watchPercentage)
          : action === 'watch' ? 100 : (existingIndex >= 0 ? prev[existingIndex].watchPercentage : 90);

        if (existingIndex >= 0) {
          const existing = prev[existingIndex];
          const updatedItem: InteractionHistoryItem = {
            ...existing,
            description: targetReel.description || existing.description || '',
            hashtags: targetReel.hashtags || existing.hashtags || [],
            likesCount: targetReel.likesCount ?? existing.likesCount ?? 0,
            commentsCount: targetReel.commentsCount ?? existing.commentsCount ?? 0,
            sharesCount: targetReel.sharesCount ?? existing.sharesCount ?? 0,
            watchTimeSeconds: Math.max(existing.watchTimeSeconds || 0, seconds),
            watchPercentage: Math.max(existing.watchPercentage || 0, computedPct),
            liked: action === 'like' ? true : existing.liked,
            saved: action === 'save' ? true : existing.saved,
            skipped: action === 'skip' ? true : existing.skipped,
            shared: action === 'share' ? true : existing.shared,
            replays: action === 'replay' ? (existing.replays || 0) + 1 : (existing.replays || 0),
            timestamp: now
          };
          const remaining = prev.filter((_, idx) => idx !== existingIndex);
          return [updatedItem, ...remaining].slice(0, 8);
        } else {
          const newItem: InteractionHistoryItem = {
            id: `hist-${now}`,
            reelId,
            reelTitle: targetReel.title || 'Educational Tech Reel',
            creatorHandle: targetReel.creator?.handle || targetReel.creatorHandle || '@tech_curator',
            categoryBadge: targetReel.categoryBadge || 'TECH',
            semanticCategory: targetReel.semanticCategory || 'Programming',
            description: targetReel.description || '',
            hashtags: targetReel.hashtags || targetReel.tags || [],
            likesCount: targetReel.likesCount || 0,
            commentsCount: targetReel.commentsCount || 0,
            sharesCount: targetReel.sharesCount || 0,
            watchTimeSeconds: seconds,
            watchPercentage: computedPct,
            liked: action === 'like',
            saved: action === 'save',
            skipped: action === 'skip',
            shared: action === 'share',
            replays: action === 'replay' ? 1 : 0,
            timestamp: now
          };
          return [newItem, ...prev].slice(0, 8);
        }
      });

      // Announce action for screen reader users
      if (action === 'like') {
        announceMessage(`Liked "${targetReel.title}"`);
      } else if (action === 'save') {
        announceMessage(`Saved "${targetReel.title}" to collection`);
      } else if (action === 'share') {
        announceMessage(`Share link created for "${targetReel.title}"`);
      } else if (action === 'skip') {
        announceMessage(`Skipped "${targetReel.title}"`);
      } else if (action === 'replay') {
        announceMessage(`Replaying "${targetReel.title}"`);
      }
    } catch (err) {
      console.error('Safe Error Handler in handleRecordInteraction:', err);
      setErrorMessage('Encountered an interaction payload edge case. Auto-recovery active.');
    }
  };

  const handleResetInteractions = () => {
    setInteractions([
      {
        reelId: 'reel-1',
        action: 'watch',
        watchPercentage: 100,
        watchTimeSeconds: 15,
        timestamp: Date.now()
      }
    ]);
    setHistory([
      {
        id: `hist-${Date.now()}`,
        reelId: 'reel-1',
        reelTitle: 'When the code finally compiles 😩',
        creatorHandle: '@javadev_daily',
        categoryBadge: 'PROGRAMMING MEMES',
        semanticCategory: 'Programming',
        description: "That 3:45 AM feeling when zero compilation errors after 40 consecutive NullPointerExceptions.",
        hashtags: ['#java', '#devmemes', '#programming', '#coderlife', '#shorts'],
        likesCount: 142800,
        commentsCount: 3840,
        sharesCount: 19200,
        watchTimeSeconds: 15,
        watchPercentage: 100,
        liked: false,
        saved: false,
        skipped: false,
        shared: false,
        replays: 0,
        timestamp: Date.now()
      }
    ]);
    setActiveReelId('reel-1');
  };

  // Browser Extension Demo: Connect YouTube Simulation Handler
  const handleConnectYouTubeClick = () => {
    setIsTrackingModalOpen(true);
  };

  // Load 8 recently watched YouTube Shorts with full extracted metadata
  const handleApplyYouTubeShortsTracking = () => {
    const now = Date.now();
    const watchPcts = [100, 88, 92, 95, 84, 78, 82, 90];

    const newInteractions: UserInteraction[] = INITIAL_REELS.slice(0, 8).map((reel, idx) => {
      const pct = watchPcts[idx];
      const sec = Math.round((pct / 100) * reel.durationSeconds);
      return {
        reelId: reel.id,
        action: idx === 2 ? 'save' : (idx % 2 === 0 ? 'like' : 'watch'),
        watchPercentage: pct,
        watchTimeSeconds: sec,
        timestamp: now - (7 - idx) * 1500
      };
    });

    const newHistory: InteractionHistoryItem[] = INITIAL_REELS.slice(0, 8).map((reel, idx) => {
      const pct = watchPcts[idx];
      const sec = Math.round((pct / 100) * reel.durationSeconds);
      return {
        id: `yt-short-${reel.id}`,
        reelId: reel.id,
        reelTitle: reel.title,
        creatorHandle: reel.creator.handle,
        categoryBadge: reel.categoryBadge,
        semanticCategory: reel.semanticCategory,
        description: reel.description,
        hashtags: reel.hashtags,
        likesCount: reel.likesCount,
        commentsCount: reel.commentsCount,
        sharesCount: reel.sharesCount,
        watchTimeSeconds: sec,
        watchPercentage: pct,
        liked: idx % 2 === 0 || idx === 3 || idx === 7,
        saved: idx === 2 || idx === 4 || idx === 6,
        skipped: false,
        shared: idx === 4 || idx === 5 || idx === 7,
        replays: idx === 0 ? 1 : (idx === 4 ? 1 : 0),
        timestamp: now - (7 - idx) * 1500
      };
    }).reverse(); // Most recent first

    setInteractions(newInteractions);
    setHistory(newHistory);
    setActiveReelId('reel-4');
    setIsYouTubeConnected(true);
    soundEffects.playTrapTriggered();
  };

  // 4-Reel Trap Simulation Handler (Requirement 4 & 5)
  const isTrapActive = useMemo(() => {
    const watchedIds = new Set(
      interactions.filter((i) => i.action !== 'skip').map((i) => i.reelId)
    );
    return (
      watchedIds.has('reel-1') &&
      watchedIds.has('reel-3') &&
      watchedIds.has('reel-4') &&
      watchedIds.has('reel-5')
    );
  }, [interactions]);

  const handleTriggerTrapDemo = () => {
    if (isTrapActive) {
      handleResetInteractions();
    } else {
      const now = Date.now();
      setInteractions([
        { reelId: 'reel-1', action: 'watch', watchPercentage: 100, watchTimeSeconds: 15, timestamp: now - 3000 },
        { reelId: 'reel-3', action: 'watch', watchPercentage: 92, watchTimeSeconds: 18, timestamp: now - 2000 },
        { reelId: 'reel-4', action: 'watch', watchPercentage: 95, watchTimeSeconds: 20, timestamp: now - 1000 },
        { reelId: 'reel-5', action: 'watch', watchPercentage: 84, watchTimeSeconds: 24, timestamp: now }
      ]);
      setHistory([
        {
          id: 'trap-4',
          reelId: 'reel-5',
          reelTitle: 'MacBook Pro M3 Max vs ThinkPad P1 Gen 6 ⚖️',
          creatorHandle: '@hardware_breakdown',
          categoryBadge: 'LAPTOP COMPARISON',
          semanticCategory: 'Developer Tools',
          description: 'Xcode build speeds, Docker compile times, Linux compatibility, and thermal throttling head-to-head.',
          hashtags: ['#laptop', '#techreview', '#macbook', '#thinkpad', '#apple'],
          likesCount: 198000,
          commentsCount: 6500,
          sharesCount: 22100,
          watchTimeSeconds: 24,
          watchPercentage: 84,
          liked: true,
          saved: true,
          skipped: false,
          shared: true,
          replays: 1,
          timestamp: now
        },
        {
          id: 'trap-3',
          reelId: 'reel-4',
          reelTitle: 'Day in the life of a Software Engineer 💻',
          creatorHandle: '@techlead_maya',
          categoryBadge: 'SOFTWARE ENGINEER LIFESTYLE',
          semanticCategory: 'Software Engineering',
          description: 'Standups, code reviews, artisan matcha, production deploy, emergency hotfix, repeat.',
          hashtags: ['#softwareengineer', '#devlife', '#techcareer', '#dayinthelife', '#wfh'],
          likesCount: 450100,
          commentsCount: 12400,
          sharesCount: 68900,
          watchTimeSeconds: 20,
          watchPercentage: 95,
          liked: true,
          saved: false,
          skipped: false,
          shared: false,
          replays: 0,
          timestamp: now - 1000
        },
        {
          id: 'trap-2',
          reelId: 'reel-3',
          reelTitle: 'Coding interview be like 😂',
          creatorHandle: '@leetcode_humor',
          categoryBadge: 'CODING INTERVIEW JOKES',
          semanticCategory: 'Technical Interviews',
          description: 'Reverse a linked list on a whiteboard while three interviewers silently stare through your soul.',
          hashtags: ['#interview', '#coding', '#techjobs', '#softwareengineer', '#leetcode'],
          likesCount: 312000,
          commentsCount: 8120,
          sharesCount: 52000,
          watchTimeSeconds: 18,
          watchPercentage: 92,
          liked: false,
          saved: true,
          skipped: false,
          shared: false,
          replays: 0,
          timestamp: now - 2000
        },
        {
          id: 'trap-1',
          reelId: 'reel-1',
          reelTitle: 'When the code finally compiles 😩',
          creatorHandle: '@javadev_daily',
          categoryBadge: 'PROGRAMMING MEMES',
          semanticCategory: 'Programming',
          description: "That 3:45 AM feeling when zero compilation errors after 40 consecutive NullPointerExceptions.",
          hashtags: ['#java', '#devmemes', '#programming', '#coderlife', '#shorts'],
          likesCount: 142800,
          commentsCount: 3840,
          sharesCount: 19200,
          watchTimeSeconds: 15,
          watchPercentage: 100,
          liked: true,
          saved: false,
          skipped: false,
          shared: false,
          replays: 1,
          timestamp: now - 3000
        }
      ]);
      setActiveReelId('reel-5');
    }
  };

  // Run Real-time Semantic Engine
  const analysis = useMemo(() => {
    return runSemanticAnalysis(interactions, activeReelId, reels);
  }, [interactions, activeReelId, reels]);

  // Compute Dashboard Metrics
  const dashboardMetrics = useMemo(() => {
    return computeDashboardMetrics(interactions, activeReelId, reels);
  }, [interactions, activeReelId, reels]);

  return (
    <div
      className={`min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-600 selection:text-white ${
        accessibilityPreferences.highContrast ? 'a11y-high-contrast' : ''
      } ${accessibilityPreferences.largeText ? 'a11y-large-text' : ''} ${
        accessibilityPreferences.reduceAnimation ? 'a11y-reduce-motion' : ''
      } ${accessibilityPreferences.keyboardNav ? 'a11y-keyboard-mode' : ''}`}
    >
      {/* Skip to Main Content Link for Keyboard and Screen Reader Accessibility */}
      <a href="#main-content" className="sr-only sr-only-focusable">
        Skip to main content
      </a>

      {/* Screen Reader Live Announcement Polite Region */}
      <div
        id="a11y-live-announcer"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {liveAnnouncement}
      </div>

      {/* App Header with Extension Demo Controls & Connect YouTube Button */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          announceMessage(`Switched to ${tab === 'feed' ? 'Video Feed' : tab === 'insights' ? 'AI Semantic Insights' : 'Analytics Dashboard'} view`);
        }}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        onTriggerTrapDemo={handleTriggerTrapDemo}
        isTrapActive={isTrapActive}
        isYouTubeConnected={isYouTubeConnected}
        onConnectYouTube={handleConnectYouTubeClick}
        onOpenTests={() => setIsTestModalOpen(true)}
        onOpenQA={() => setIsQAModalOpen(true)}
        onOpenShortcuts={() => setIsShortcutsModalOpen(true)}
        onOpenAccessibility={() => setIsAccessibilityModalOpen(true)}
        preferences={accessibilityPreferences}
      />

      {/* Main Content Area */}
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 focus:outline-none">
        {/* Error Message Toast / Banner with auto-dismiss & recovery */}
        {errorMessage && (
          <div
            role="alert"
            className="mb-4 bg-rose-50 border border-rose-200 rounded-xl p-3.5 flex items-center justify-between gap-3 text-rose-900 shadow-xs animate-in fade-in"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 animate-ping" />
              <span className="text-xs font-semibold">{errorMessage}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setErrorMessage(null)}
                className="px-2.5 py-1 bg-white border border-rose-200 text-rose-800 text-xs font-semibold rounded-lg hover:bg-rose-100/60 transition-all"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Global Loading State Spinner / Shimmer */}
        {isLoading && (
          <div className="mb-4 bg-indigo-50 border border-indigo-100 rounded-xl p-3 flex items-center justify-center gap-2 text-indigo-700 text-xs font-semibold">
            <span className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            <span>Processing telemetry & updating zero-trust semantic embeddings...</span>
          </div>
        )}

        {activeTab === 'feed' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start animate-in fade-in duration-200">
            {/* Left Column: Vertical Single-Reel Feed + Interaction History Panel (7 cols on lg) */}
            <div className="lg:col-span-7 xl:col-span-7 space-y-4">
              {/* Single Playable Reel Vertical Feed */}
              <VerticalReelFeed
                reels={reels}
                activeReelId={activeReelId}
                onSelectReel={(id) => {
                  handleRecordInteraction(id, 'watch', 40);
                }}
                onRecordInteraction={handleRecordInteraction}
                interactions={interactions}
                isTrapActive={isTrapActive}
                onAppendNewReels={handleAppendNewReels}
              />

              {/* Interaction History Panel: Tracking Last 8 interactions with full metadata */}
              <InteractionHistoryPanel
                history={history}
                currentReelId={activeReelId}
                onSelectReel={(id) => {
                  handleRecordInteraction(id, 'watch');
                }}
                onTriggerTrapDemo={handleTriggerTrapDemo}
                isTrapActive={isTrapActive}
              />
            </div>

            {/* Right Sticky AI Reasoning & Exact Format Sidebar (5 cols on lg) */}
            <div className="lg:col-span-5 xl:col-span-5 space-y-4 lg:sticky lg:top-20">
              {/* Card 1: Required Exact Format Display */}
              <ExactFormatCard analysis={analysis} />

              {/* Card 1.5: Built-in Trap Detection Panel (Requirement 10) */}
              <TrapDetectionCard analysis={analysis} onTriggerTrapDemo={handleTriggerTrapDemo} />

              {/* Card 2: AI Reasoning Progress */}
              <AIReasoningCard analysis={analysis} />

              {/* Card 3: Targeted Recommendations Engine */}
              <RecommendationEngineCard analysis={analysis} />

              {/* Card 4: AI Interest Latent Vector Breakdown */}
              <AIInterestCard analysis={analysis} />
            </div>
          </div>
        )}

        {/* AI Insights & Trap Analysis Tab */}
        {activeTab === 'insights' && (
          <AIInsightsView
            analysis={analysis}
            interactions={interactions}
            onTriggerTrapDemo={handleTriggerTrapDemo}
            isTrapActive={isTrapActive}
            onSelectReel={(id) => {
              setActiveReelId(id);
              handleRecordInteraction(id, 'watch');
            }}
            onInteract={(id, action) => handleRecordInteraction(id, action)}
          />
        )}

        {/* Complete Analytics Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <DashboardView
            metrics={dashboardMetrics}
            analysis={analysis}
            interactions={interactions}
            reels={reels}
            onResetInteractions={handleResetInteractions}
            onTriggerTrapDemo={handleTriggerTrapDemo}
            isTrapActive={isTrapActive}
            preferences={accessibilityPreferences}
            onUpdatePreferences={handleUpdateAccessibility}
            onAnnounce={announceMessage}
          />
        )}
      </main>

      {/* Browser Tracking Extension Simulation Modal */}
      <ExtensionTrackingModal
        isOpen={isTrackingModalOpen}
        onClose={() => setIsTrackingModalOpen(false)}
        onComplete={handleApplyYouTubeShortsTracking}
      />

      {/* Playable Immersive Fullscreen Reel Player Modal */}
      {playerModalReelId && (
        <PlayableReelModal
          currentReelId={playerModalReelId}
          onClose={() => setPlayerModalReelId(null)}
          reels={reels}
          onSelectReel={(id) => {
            setPlayerModalReelId(id);
            handleRecordInteraction(id, 'watch');
          }}
          interactions={interactions}
          onInteract={(id, action) => handleRecordInteraction(id, action)}
          analysis={analysis}
        />
      )}

      {/* Accessibility Settings Panel Modal */}
      <AccessibilityPanel
        isOpen={isAccessibilityModalOpen}
        onClose={() => setIsAccessibilityModalOpen(false)}
        preferences={accessibilityPreferences}
        onUpdatePreferences={handleUpdateAccessibility}
        onResetPreferences={handleResetAccessibility}
        onAnnounce={announceMessage}
        liveAnnouncementLog={liveAnnouncementLog}
      />

      {/* Automated Testing & Verification Suite Modal */}
      <TestResultsModal
        isOpen={isTestModalOpen}
        onClose={() => setIsTestModalOpen(false)}
        onAnnounce={announceMessage}
      />

      {/* AI Quality Assurance Dashboard Modal */}
      <QAModal
        isOpen={isQAModalOpen}
        onClose={() => setIsQAModalOpen(false)}
        onAnnounce={announceMessage}
      />

      {/* Keyboard Navigation Shortcuts Modal */}
      <KeyboardShortcutsModal
        isOpen={isShortcutsModalOpen}
        onClose={() => setIsShortcutsModalOpen(false)}
      />
    </div>
  );
}


