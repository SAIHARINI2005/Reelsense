import React, { useState, useEffect } from 'react';
import { ReelItem, UserInteraction } from '../types';
import {
  Code,
  Brain,
  Gamepad2,
  FileCode,
  Laptop,
  Scale,
  Bug,
  Rocket,
  Heart,
  Bookmark,
  Eye,
  SkipForward,
  Play,
  Pause,
  Maximize2,
  RotateCcw
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../utils/audioEffects';

interface ReelCardProps {
  reel: ReelItem;
  isActive: boolean;
  isLiked: boolean;
  isSaved: boolean;
  isSkipped: boolean;
  onInteract: (reelId: string, action: UserInteraction['action']) => void;
  onOpenPlayer: (reelId: string) => void;
}

export const ReelCard: React.FC<ReelCardProps> = ({
  reel,
  isActive,
  isLiked,
  isSaved,
  isSkipped,
  onInteract,
  onOpenPlayer
}) => {
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0);

  // Sync inline playback with active state
  useEffect(() => {
    if (!isActive && isPlayingInline) {
      setIsPlayingInline(false);
    }
  }, [isActive, isPlayingInline]);

  // Handle inline playback timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlayingInline) {
      timer = setInterval(() => {
        setPlaybackProgress((prev) => {
          if (prev >= 100) {
            return 0;
          }
          return prev + (100 / (reel.durationSeconds * 10));
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isPlayingInline, reel.durationSeconds]);

  const handlePlayToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextState = !isPlayingInline;
    setIsPlayingInline(nextState);
    if (nextState) {
      onInteract(reel.id, 'watch');
      soundEffects.playWatch();
    }
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    onInteract(reel.id, 'like');
    soundEffects.playLike();
    if (!isLiked) {
      confetti({
        particleCount: 25,
        spread: 45,
        origin: { y: 0.8 },
        colors: ['#ec4899', '#f43f5e', '#a855f7']
      });
    }
  };

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    onInteract(reel.id, 'save');
    soundEffects.playSave();
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    onInteract(reel.id, 'skip');
    soundEffects.playBeep(300, 0.05, 'sawtooth');
    setIsPlayingInline(false);
  };

  const renderIcon = () => {
    switch (reel.iconType) {
      case 'code':
        return <Code className="w-8 h-8 stroke-[2.2]" />;
      case 'brain':
        return <Brain className="w-8 h-8 stroke-[2.2]" />;
      case 'gamepad':
        return <Gamepad2 className="w-8 h-8 stroke-[2.2]" />;
      case 'file-code':
        return <FileCode className="w-8 h-8 stroke-[2.2]" />;
      case 'laptop':
        return <Laptop className="w-8 h-8 stroke-[2.2]" />;
      case 'scale':
        return <Scale className="w-8 h-8 stroke-[2.2]" />;
      case 'bug':
        return <Bug className="w-8 h-8 stroke-[2.2]" />;
      case 'rocket':
        return <Rocket className="w-8 h-8 stroke-[2.2]" />;
      default:
        return <Code className="w-8 h-8 stroke-[2.2]" />;
    }
  };

  return (
    <div
      className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col group shadow-xs ${
        isActive
          ? 'border-indigo-600 ring-2 ring-indigo-500/20 shadow-md'
          : isSkipped
          ? 'border-slate-200 opacity-60 bg-slate-50'
          : 'border-slate-200 hover:border-slate-300 hover:shadow-sm'
      }`}
    >
      {/* Top Visual Area / Playable Reel Stage */}
      <div
        onClick={() => onOpenPlayer(reel.id)}
        className={`relative w-full aspect-[4/3] bg-gradient-to-br ${reel.gradient} p-4 flex flex-col justify-between cursor-pointer select-none overflow-hidden`}
      >
        {/* Top Header Badge */}
        <div className="flex items-center justify-between z-10">
          <span className="inline-block bg-black/50 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-white px-2.5 py-1 rounded-full border border-white/15 shadow-xs">
            {reel.categoryBadge}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenPlayer(reel.id);
            }}
            title="Open Fullscreen Player"
            className="p-1 rounded-full bg-black/40 hover:bg-black/60 text-white/90 hover:text-white backdrop-blur transition-all"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Center Interactive Animated Content / Icon */}
        <div className="relative z-10 flex flex-col items-center justify-center my-auto">
          {isPlayingInline ? (
            /* Live Simulated Playback View */
            <div className="w-full max-w-[280px] bg-black/75 backdrop-blur-md rounded-xl p-3.5 border border-white/20 text-white space-y-2 shadow-xl animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between text-[10px] text-cyan-300 font-mono">
                <span className="flex items-center gap-1 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
                  PLAYING
                </span>
                <span>{Math.round((playbackProgress / 100) * reel.durationSeconds)}s / {reel.durationSeconds}s</span>
              </div>

              {reel.simulatedContent.codeLines ? (
                <div className="bg-[#090b10]/95 p-2 rounded font-mono text-[10px] text-emerald-400 space-y-0.5 overflow-hidden border border-white/10">
                  {reel.simulatedContent.codeLines.map((line, i) => (
                    <div key={i} className="truncate">{line}</div>
                  ))}
                </div>
              ) : (
                <div className="text-[11px] text-white/90 font-medium text-center py-1.5 leading-snug">
                  {reel.simulatedContent.caption}
                </div>
              )}

              {/* Dynamic Waveform Simulation */}
              <div className="flex items-center justify-center gap-1 h-3.5">
                {[40, 75, 100, 50, 90, 65, 80, 45, 95, 60, 85].map((h, i) => (
                  <div
                    key={i}
                    className="w-1 bg-cyan-400/80 rounded-full animate-pulse"
                    style={{
                      height: `${(h * (playbackProgress % 30 + 30)) / 60}%`,
                      animationDelay: `${i * 0.08}s`
                    }}
                  />
                ))}
              </div>
            </div>
          ) : (
            /* Default Resting Squircle Icon */
            <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-lg border border-white/25 group-hover:scale-105 transition-transform duration-200">
              {renderIcon()}
            </div>
          )}
        </div>

        {/* Hover / Play Overlay Controls */}
        <div className="z-10 flex items-center justify-between mt-auto pt-1">
          <button
            onClick={handlePlayToggle}
            className="flex items-center gap-1.5 bg-black/50 hover:bg-black/70 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/15 transition-all shadow-xs"
          >
            {isPlayingInline ? (
              <>
                <Pause className="w-3 h-3 fill-current" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-current text-white" />
                <span>Play Reel</span>
              </>
            )}
          </button>

          {isPlayingInline && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setPlaybackProgress(0);
              }}
              title="Restart Reel"
              className="p-1 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Bottom Playback Progress Bar */}
        {isPlayingInline && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/40">
            <div
              className="h-full bg-cyan-400 transition-all duration-100 ease-linear"
              style={{ width: `${playbackProgress}%` }}
            />
          </div>
        )}

        {/* Subtle Gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />
      </div>

      {/* Card Info Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <h3
            onClick={() => onOpenPlayer(reel.id)}
            className="text-sm font-bold text-slate-900 leading-snug cursor-pointer hover:text-indigo-600 transition-colors"
          >
            {reel.title}
          </h3>
          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-normal">
            {reel.description}
          </p>

          {/* Hashtags */}
          <div className="flex flex-wrap gap-1 mt-2.5">
            {reel.hashtags.map((tag) => (
              <span
                key={tag}
                className="bg-slate-100 border border-slate-200 text-indigo-700 text-[10px] font-semibold px-2 py-0.5 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-1">
          <div className="flex items-center gap-1.5">
            {/* Like Button */}
            <button
              onClick={handleLike}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border transition-all ${
                isLiked
                  ? 'bg-rose-50 border-rose-200 text-rose-700 shadow-2xs font-bold'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current text-rose-600' : 'text-slate-500'}`} />
              <span>Like</span>
            </button>

            {/* Save Button */}
            <button
              onClick={handleSave}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border transition-all ${
                isSaved
                  ? 'bg-amber-50 border-amber-200 text-amber-800 shadow-2xs font-bold'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current text-amber-600' : 'text-slate-500'}`} />
              <span>Save</span>
            </button>

            {/* Watch Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onInteract(reel.id, 'watch');
                setIsPlayingInline(true);
                soundEffects.playWatch();
              }}
              className={`flex items-center gap-1 px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white font-bold shadow-xs border border-indigo-700'
                  : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Eye className={`w-3.5 h-3.5 ${isActive ? 'stroke-[2.5]' : 'text-slate-500'}`} />
              <span>Watch</span>
            </button>
          </div>

          {/* Skip Button */}
          <button
            onClick={handleSkip}
            className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium border transition-all ${
              isSkipped
                ? 'bg-slate-100 text-slate-400 border-slate-200'
                : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-100'
            }`}
            title="Skip this reel (down-weights topic)"
          >
            <SkipForward className="w-3 h-3" />
            <span className="hidden sm:inline">Skip</span>
          </button>
        </div>
      </div>
    </div>
  );
};
