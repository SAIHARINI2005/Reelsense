import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ReelItem, UserInteraction, PlatformSimulation } from '../types';
import {
  Play,
  Pause,
  ChevronUp,
  ChevronDown,
  Heart,
  Bookmark,
  Share2,
  RotateCcw,
  Volume2,
  VolumeX,
  Terminal,
  CheckCircle2,
  ArrowDown,
  Eye,
  FastForward,
  Sparkles,
  Tag,
  ImageIcon,
  Flame,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Music2,
  Check,
  Disc,
  Layers,
  Repeat
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../utils/audioEffects';
import { generateMockReel } from '../data/reelsData';

interface VerticalReelFeedProps {
  reels: ReelItem[];
  activeReelId: string;
  onSelectReel: (reelId: string) => void;
  onRecordInteraction: (
    reelId: string,
    action: UserInteraction['action'],
    watchPercentage?: number,
    watchTimeSeconds?: number
  ) => void;
  interactions: UserInteraction[];
  isTrapActive: boolean;
  onAppendNewReels?: (newReels: ReelItem[]) => void;
  platform?: PlatformSimulation;
  onChangePlatform?: (platform: PlatformSimulation) => void;
}

export const VerticalReelFeed: React.FC<VerticalReelFeedProps> = ({
  reels,
  activeReelId,
  onSelectReel,
  onRecordInteraction,
  interactions,
  isTrapActive,
  onAppendNewReels,
  platform: externalPlatform,
  onChangePlatform
}) => {
  const [internalPlatform, setInternalPlatform] = useState<PlatformSimulation>('instagram');
  const platform = externalPlatform || internalPlatform;

  const handlePlatformToggle = (newPlatform: PlatformSimulation) => {
    if (onChangePlatform) {
      onChangePlatform(newPlatform);
    } else {
      setInternalPlatform(newPlatform);
    }
    soundEffects.playBeep(newPlatform === 'instagram' ? 520 : 440, 0.05);
  };

  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(!soundEffects.soundEnabled);
  const [viewMode, setViewMode] = useState<'interactive' | 'thumbnail'>('interactive');
  const [shareToast, setShareToast] = useState(false);
  const [watchToast, setWatchToast] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [disliked, setDisliked] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const activeIndex = Math.max(0, reels.findIndex((r) => r.id === activeReelId));
  const currentReel = reels[activeIndex] || reels[0];

  const progressRef = useRef<number>(0);
  const elapsedRef = useRef<number>(0);
  const hasCompletedRef = useRef<boolean>(false);
  const onRecordInteractionRef = useRef(onRecordInteraction);
  const generatedCountRef = useRef<number>(0);

  useEffect(() => {
    onRecordInteractionRef.current = onRecordInteraction;
  }, [onRecordInteraction]);

  const isLiked = interactions.some(
    (i) => i.reelId === currentReel.id && i.action === 'like'
  );
  const isSaved = interactions.some(
    (i) => i.reelId === currentReel.id && i.action === 'save'
  );

  // When reel changes: reset progress and automatically play next reel
  useEffect(() => {
    progressRef.current = 0;
    elapsedRef.current = 0;
    hasCompletedRef.current = false;
    setProgress(0);
    setElapsedSeconds(0);
    setIsPlaying(true);
    setIsFollowing(false);
    setDisliked(false);
  }, [currentReel.id]);

  // Autoplay loop timer that updates progress and dwell time smoothly
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        const step = 100 / (currentReel.durationSeconds * 10);
        const newProgress = Math.min(100, progressRef.current + step);
        const newElapsed = Math.min(currentReel.durationSeconds, elapsedRef.current + 0.1);

        progressRef.current = newProgress;
        elapsedRef.current = newElapsed;
        setProgress(newProgress);
        setElapsedSeconds(Math.round(newElapsed));

        if (newProgress >= 100 && !hasCompletedRef.current) {
          hasCompletedRef.current = true;
          onRecordInteractionRef.current(currentReel.id, 'watch', 100, currentReel.durationSeconds);
        }
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentReel.id, currentReel.durationSeconds]);

  // Infinite Scroll Trigger Check
  const checkAndTriggerInfiniteScroll = useCallback(() => {
    if (activeIndex >= reels.length - 2 && onAppendNewReels) {
      const newItems: ReelItem[] = [];
      for (let i = 0; i < 3; i++) {
        generatedCountRef.current += 1;
        newItems.push(generateMockReel(generatedCountRef.current));
      }
      onAppendNewReels(newItems);
    }
  }, [activeIndex, reels.length, onAppendNewReels]);

  // Scroll to Next Reel handler
  const handleNext = useCallback(() => {
    const finalWatchPct = Math.max(35, Math.min(100, Math.round(progressRef.current) || 85));
    const finalSeconds = Math.max(2, Math.round(elapsedRef.current) || Math.round(currentReel.durationSeconds * 0.8));
    onRecordInteractionRef.current(currentReel.id, 'watch', finalWatchPct, finalSeconds);

    checkAndTriggerInfiniteScroll();

    const nextIndex = (activeIndex + 1) % reels.length;
    onSelectReel(reels[nextIndex].id);
    soundEffects.playBeep(520, 0.05);
  }, [activeIndex, currentReel.id, currentReel.durationSeconds, reels, onSelectReel, checkAndTriggerInfiniteScroll]);

  // Scroll to Prev Reel handler
  const handlePrev = useCallback(() => {
    const finalWatchPct = Math.max(35, Math.min(100, Math.round(progressRef.current) || 85));
    const finalSeconds = Math.max(2, Math.round(elapsedRef.current) || Math.round(currentReel.durationSeconds * 0.8));
    onRecordInteractionRef.current(currentReel.id, 'watch', finalWatchPct, finalSeconds);

    const prevIndex = (activeIndex - 1 + reels.length) % reels.length;
    onSelectReel(reels[prevIndex].id);
    soundEffects.playBeep(460, 0.05);
  }, [activeIndex, currentReel.id, currentReel.durationSeconds, reels, onSelectReel]);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 'J') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowUp' || e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        handlePlayToggle();
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        handleLike();
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        handleSave();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        handleReplay();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        soundEffects.soundEnabled = !soundEffects.soundEnabled;
        soundEffects.playBeep(soundEffects.soundEnabled ? 600 : 300, 0.05);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, currentReel.id]);

  // Handle Wheel Scroll
  const wheelLockRef = useRef(false);
  const handleWheel = (e: React.WheelEvent) => {
    if (wheelLockRef.current) return;
    if (Math.abs(e.deltaY) > 35) {
      wheelLockRef.current = true;
      if (e.deltaY > 0) {
        handleNext();
      } else {
        handlePrev();
      }
      setTimeout(() => {
        wheelLockRef.current = false;
      }, 450);
    }
  };

  // Action Handlers
  const handlePlayToggle = () => {
    setIsPlaying((prev) => !prev);
    soundEffects.playBeep(isPlaying ? 380 : 540, 0.04);
  };

  const handleLike = () => {
    const seconds = Math.max(1, Math.round(elapsedRef.current));
    onRecordInteraction(currentReel.id, 'like', Math.max(progressRef.current, 75), seconds);
    soundEffects.playLike();
    confetti({
      particleCount: 30,
      spread: 55,
      origin: { y: 0.6, x: 0.5 }
    });
  };

  const handleSave = () => {
    const seconds = Math.max(1, Math.round(elapsedRef.current));
    onRecordInteraction(currentReel.id, 'save', Math.max(progressRef.current, 80), seconds);
    soundEffects.playSave();
  };

  const handleShare = () => {
    const seconds = Math.max(1, Math.round(elapsedRef.current));
    onRecordInteraction(currentReel.id, 'share', Math.max(progressRef.current, 70), seconds);
    soundEffects.playBeep(600, 0.06);
    setShareToast(true);
    setTimeout(() => setShareToast(false), 2000);
  };

  const handleWatch = () => {
    setIsPlaying(true);
    progressRef.current = 100;
    elapsedRef.current = currentReel.durationSeconds;
    setProgress(100);
    setElapsedSeconds(currentReel.durationSeconds);
    onRecordInteraction(currentReel.id, 'watch', 100, currentReel.durationSeconds);
    soundEffects.playBeep(680, 0.06);
    setWatchToast(true);
    setTimeout(() => setWatchToast(false), 2000);
  };

  const handleSkip = () => {
    const seconds = Math.max(1, Math.round(elapsedRef.current));
    onRecordInteraction(currentReel.id, 'skip', Math.min(Math.round(progressRef.current), 25), seconds);
    soundEffects.playBeep(320, 0.05);
    handleNext();
  };

  const handleReplay = () => {
    progressRef.current = 0;
    elapsedRef.current = 0;
    setProgress(0);
    setElapsedSeconds(0);
    setIsPlaying(true);
    onRecordInteraction(currentReel.id, 'replay', 100, currentReel.durationSeconds);
    soundEffects.playBeep(450, 0.05);
  };

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 sm:p-5 space-y-4 select-none"
    >
      {/* Top Feed Header Bar & Platform Simulator Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 leading-none">
              Social Media Feed Simulator
            </h3>
            <p className="text-[11px] text-slate-400 font-medium mt-0.5">
              Simulating Instagram Reels & YouTube Shorts · Real-time Semantic Agent
            </p>
          </div>
        </div>

        {/* Platform Toggle Pill (Instagram Reels vs YouTube Shorts) */}
        <div className="flex items-center gap-2">
          <div className="flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200 text-[11px] font-bold">
            <button
              onClick={() => handlePlatformToggle('instagram')}
              className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1.5 ${
                platform === 'instagram'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>Instagram Reels</span>
            </button>
            <button
              onClick={() => handlePlatformToggle('youtube')}
              className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1.5 ${
                platform === 'youtube'
                  ? 'bg-red-600 text-white shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>YouTube Shorts</span>
            </button>
          </div>

          {/* Up/Down Reel Switcher Buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={handlePrev}
              title="Previous Reel (Arrow Up)"
              className="p-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              title="Next Reel (Arrow Down / Scroll)"
              className="p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-colors shadow-2xs"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Single Reel Video Simulator Card */}
      <div className="relative w-full h-[540px] sm:h-[580px] rounded-2xl overflow-hidden bg-slate-950 text-white shadow-md flex flex-col justify-between border border-slate-800">
        {/* Dynamic Background Image / Thumbnail / Gradient */}
        {viewMode === 'thumbnail' ? (
          <div className="absolute inset-0 z-0">
            <img
              src={currentReel.thumbnail}
              alt={currentReel.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/70" />
          </div>
        ) : (
          <>
            <div
              className={`absolute inset-0 bg-gradient-to-br ${currentReel.gradient} opacity-85 transition-all duration-700`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60" />
          </>
        )}

        {/* Top Floating Simulator Platform Header */}
        <div className="relative z-20 p-3.5 sm:p-4 flex items-center justify-between">
          {/* Creator Profile / Brand Header */}
          <div className="flex items-center gap-2">
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/40 shadow-sm bg-slate-800">
              <img
                src={currentReel.creator.avatar}
                alt={currentReel.creator.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-xs font-bold text-white leading-none truncate max-w-[140px] sm:max-w-[180px]">
                  {currentReel.creator.handle}
                </span>
                {currentReel.creator.verified && (
                  <CheckCircle2 className="w-3 h-3 text-sky-400 fill-current" />
                )}
              </div>
              <span className="text-[10px] text-white/70 block mt-0.5">
                {platform === 'instagram' ? 'Reels Original' : `${currentReel.creator.subscribers} subscribers`}
              </span>
            </div>

            {/* Follow / Subscribe Button */}
            <button
              onClick={() => setIsFollowing(!isFollowing)}
              className={`ml-1 text-[10px] font-bold px-2 py-0.5 rounded-full transition-all border ${
                isFollowing
                  ? 'bg-white/20 text-white border-white/30'
                  : platform === 'youtube'
                  ? 'bg-red-600 hover:bg-red-700 text-white border-red-500'
                  : 'bg-white text-slate-900 border-white hover:bg-slate-100'
              }`}
            >
              {isFollowing ? 'Following' : platform === 'youtube' ? 'Subscribe' : 'Follow'}
            </button>
          </div>

          {/* Right Top Controls */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() =>
                setViewMode((prev) => (prev === 'interactive' ? 'thumbnail' : 'interactive'))
              }
              className="p-1.5 rounded-full bg-black/50 text-white border border-white/15 hover:bg-black/70 transition-colors"
              title={viewMode === 'interactive' ? 'View Photo Thumbnail' : 'View Code Simulation'}
            >
              {viewMode === 'interactive' ? (
                <ImageIcon className="w-3.5 h-3.5 text-amber-300" />
              ) : (
                <Terminal className="w-3.5 h-3.5 text-indigo-400" />
              )}
            </button>
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-1.5 rounded-full bg-black/50 text-white border border-white/15 hover:bg-black/70 transition-colors"
              title="Toggle Audio"
            >
              {isMuted ? (
                <VolumeX className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
              )}
            </button>
          </div>
        </div>

        {/* Center Simulated Code / Visual Content */}
        <div
          onClick={handlePlayToggle}
          className="relative z-20 flex-1 flex flex-col items-center justify-center p-4 cursor-pointer"
        >
          {viewMode === 'interactive' ? (
            <div className="w-full max-w-md bg-[#080b12]/90 backdrop-blur-md rounded-xl p-3.5 border border-white/15 shadow-xl space-y-2.5">
              {/* Terminal Titlebar */}
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-rose-500" />
                  <div className="w-2 h-2 rounded-full bg-amber-500" />
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-mono text-slate-400 ml-1.5 truncate max-w-[160px]">
                    {currentReel.category.toLowerCase().replace(/\s+/g, '_')}.reel
                  </span>
                </div>
                <div className="text-[10px] font-mono text-indigo-300 font-bold">
                  {elapsedSeconds}s / {currentReel.durationSeconds}s ({Math.round(progress)}%)
                </div>
              </div>

              {/* Code Lines or Simulated Caption */}
              {currentReel.simulatedContent.codeLines ? (
                <div className="font-mono text-[11px] text-emerald-400 space-y-1 py-1">
                  {currentReel.simulatedContent.codeLines.map((line, idx) => (
                    <div key={idx} className="flex gap-2">
                      <span className="text-slate-600 select-none">{idx + 1}</span>
                      <span className="truncate">{line}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-xs font-medium text-white/95 text-center py-3 leading-relaxed">
                  {currentReel.simulatedContent.caption}
                </div>
              )}

              {/* Audio Track Badge */}
              <div className="flex items-center justify-between pt-1.5 border-t border-white/10 text-[10px] text-slate-300">
                <div className="flex items-center gap-1 truncate max-w-[220px]">
                  <Music2 className="w-3 h-3 text-indigo-400 shrink-0" />
                  <span className="truncate">{currentReel.audioTrack.title}</span>
                </div>
                <span className="font-mono text-emerald-400 text-[9px]">LIVE TELEMETRY</span>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-md bg-black/60 backdrop-blur-md rounded-xl p-4 border border-white/20 text-center space-y-2">
              <div className="w-16 h-16 mx-auto rounded-xl overflow-hidden border border-white/30 shadow-lg">
                <img
                  src={currentReel.thumbnail}
                  alt={currentReel.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-white/90 font-medium">{currentReel.simulatedContent.caption}</p>
              <span className="inline-block text-[10px] text-indigo-300 font-mono">
                Click anywhere to {isPlaying ? 'Pause' : 'Play'}
              </span>
            </div>
          )}

          {/* Paused Overlay Indicator */}
          {!isPlaying && (
            <div className="absolute w-14 h-14 rounded-full bg-black/75 backdrop-blur-md flex items-center justify-center text-white border border-white/30 shadow-2xl">
              <Play className="w-6 h-6 fill-current ml-0.5 text-indigo-300" />
            </div>
          )}
        </div>

        {/* Bottom Metadata & Vertical Action Column */}
        <div className="relative z-20 p-4 pt-1">
          <div className="flex items-end justify-between gap-3">
            {/* Reel Title, Description, Category & Tags */}
            <div className="space-y-1.5 max-w-[70%]">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-300">
                <Flame className="w-3.5 h-3.5 text-rose-400" />
                <span>{currentReel.categoryBadge}</span>
              </div>
              <h4 className="text-sm sm:text-base font-bold text-white leading-tight line-clamp-2">
                {currentReel.title}
              </h4>
              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                {currentReel.description}
              </p>

              {/* Tags Pills */}
              <div className="flex flex-wrap items-center gap-1 pt-1">
                {(currentReel.tags || currentReel.hashtags).slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-0.5 text-[10px] font-medium bg-white/10 text-indigo-200 border border-white/15 px-2 py-0.5 rounded-full"
                  >
                    <Tag className="w-2.5 h-2.5 text-indigo-300" />
                    {tag.startsWith('#') ? tag : `#${tag}`}
                  </span>
                ))}
              </div>
            </div>

            {/* Vertical Social Action Column (Right Side of Reel) */}
            <div className="flex flex-col items-center gap-2 pb-1" role="toolbar" aria-label="Reel interaction controls">
              {/* Play / Pause Toggle Button */}
              <button
                onClick={handlePlayToggle}
                aria-label={isPlaying ? 'Pause video (Space)' : 'Play video (Space)'}
                title={isPlaying ? 'Pause Reel (Space)' : 'Play Reel (Space)'}
                className="flex flex-col items-center gap-0.5 text-white group focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none rounded-full"
              >
                <div className="w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 border border-white/20 flex items-center justify-center backdrop-blur-md shadow-md transition-all">
                  {isPlaying ? (
                    <Pause className="w-4 h-4 text-emerald-300 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 text-indigo-300 fill-current ml-0.5" />
                  )}
                </div>
                <span className="text-[9px] font-medium text-slate-300">
                  {isPlaying ? 'Pause' : 'Play'}
                </span>
              </button>

              {/* Watch Button (Explicit requirement: Watch time tracker) */}
              <button
                onClick={handleWatch}
                aria-label="Mark reel as 100% watched"
                title="Watch Full Reel & Record Telemetry"
                className="flex flex-col items-center gap-0.5 text-white group focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none rounded-full"
              >
                <div className="w-9 h-9 rounded-full bg-indigo-600/80 hover:bg-indigo-600 border border-indigo-400/40 flex items-center justify-center backdrop-blur-md shadow-md transition-all">
                  <Eye className="w-4 h-4 text-white" />
                </div>
                <span className="text-[9px] font-medium text-indigo-200">Watch</span>
              </button>

              {/* Like / Thumbs Up Button */}
              <button
                onClick={handleLike}
                aria-label={isLiked ? 'Unlike reel (L)' : 'Like reel (L)'}
                aria-pressed={isLiked}
                title="Like this reel (L)"
                className="flex flex-col items-center gap-0.5 text-white group focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:outline-none rounded-full"
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all shadow-md ${
                    isLiked
                      ? 'bg-rose-600 text-white'
                      : 'bg-black/40 hover:bg-black/60 border border-white/20'
                  }`}
                >
                  {platform === 'youtube' ? (
                    <ThumbsUp className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                  ) : (
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                  )}
                </div>
                <span className="text-[9px] font-medium text-slate-300">
                  {isLiked ? 'Liked' : (currentReel.likesCount / 1000).toFixed(0) + 'K'}
                </span>
              </button>

              {/* Save / Bookmark Button */}
              <button
                onClick={handleSave}
                aria-label={isSaved ? 'Unsave reel (S)' : 'Save reel (S)'}
                aria-pressed={isSaved}
                title="Save this reel (S)"
                className="flex flex-col items-center gap-0.5 text-white group focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none rounded-full"
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all shadow-md ${
                    isSaved
                      ? 'bg-amber-600 text-white'
                      : 'bg-black/40 hover:bg-black/60 border border-white/20'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                </div>
                <span className="text-[9px] font-medium text-slate-300">
                  {isSaved ? 'Saved' : 'Save'}
                </span>
              </button>

              {/* Share Button */}
              <button
                onClick={handleShare}
                aria-label="Share reel link"
                title="Share this reel"
                className="flex flex-col items-center gap-0.5 text-white group focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none rounded-full"
              >
                <div className="w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 border border-white/20 flex items-center justify-center backdrop-blur-md shadow-md">
                  <Share2 className="w-4 h-4 text-slate-200" />
                </div>
                <span className="text-[9px] font-medium text-slate-300">Share</span>
              </button>

              {/* Skip Button */}
              <button
                onClick={handleSkip}
                aria-label="Skip to next reel"
                title="Skip to next reel"
                className="flex flex-col items-center gap-0.5 text-white group focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none rounded-full"
              >
                <div className="w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 border border-white/20 flex items-center justify-center backdrop-blur-md shadow-md">
                  <FastForward className="w-4 h-4 text-slate-300" />
                </div>
                <span className="text-[9px] font-medium text-slate-300">Skip</span>
              </button>
            </div>
          </div>

          {/* Bottom Live Scrub Progress Bar with live watch time counter */}
          <div className="mt-2.5 space-y-1">
            <div className="w-full bg-white/20 h-1 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-400 transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>Watch Time: {elapsedSeconds}s / {currentReel.durationSeconds}s</span>
              <span>{Math.round(progress)}% completion</span>
            </div>
          </div>
        </div>

        {/* Share Toast Notification */}
        {shareToast && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 z-30 bg-black/90 text-white text-xs px-3 py-1.5 rounded-lg border border-white/20 shadow-lg flex items-center gap-1.5 animate-in fade-in">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Reel link shared & interaction recorded!</span>
          </div>
        )}

        {/* Watch Toast Notification */}
        {watchToast && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 z-30 bg-indigo-950/90 text-white text-xs px-3 py-1.5 rounded-lg border border-indigo-400/30 shadow-lg flex items-center gap-1.5 animate-in fade-in">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Marked 100% Watched · Profile Synced</span>
          </div>
        )}
      </div>

      {/* Scroll Navigation Helper Bar with Replay, Skip, and Next Controls */}
      <div
        role="region"
        aria-label="Feed playback controls"
        className="flex items-center justify-between bg-slate-50 px-3.5 py-2.5 rounded-lg border border-slate-100 text-xs text-slate-600"
      >
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
            <ArrowDown className="w-3.5 h-3.5 text-indigo-600 motion-safe:animate-bounce" />
            <span>Scroll / Arrow keys (or J/K) to navigate</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Replay */}
          <button
            onClick={handleReplay}
            aria-label="Replay current video (R)"
            title="Replay Reel (R)"
            className="flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-slate-900 px-2.5 py-1 rounded-lg bg-white border border-slate-200 shadow-2xs hover:bg-slate-50 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            <RotateCcw className="w-3 h-3 text-slate-500" />
            <span>Replay</span>
          </button>

          {/* Skip Button */}
          <button
            onClick={handleSkip}
            aria-label="Skip to next video"
            title="Skip to next video (Arrow Down or K)"
            className="flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-slate-900 px-2.5 py-1 rounded-lg bg-white border border-slate-200 shadow-2xs hover:bg-slate-50 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            <FastForward className="w-3 h-3 text-slate-500" />
            <span>Skip</span>
          </button>

          {/* Next Reel */}
          <button
            onClick={handleNext}
            aria-label="Advance to next video in feed"
            title="Next Reel (Arrow Down or K)"
            className="text-[11px] font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-1 rounded-lg shadow-2xs transition-colors focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            Next Reel →
          </button>
        </div>
      </div>
    </div>
  );
};
