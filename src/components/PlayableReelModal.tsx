import React, { useState, useEffect } from 'react';
import { ReelItem, UserInteraction, SemanticAnalysisResult } from '../types';
import {
  X,
  Play,
  Pause,
  ChevronUp,
  ChevronDown,
  Heart,
  Bookmark,
  Sparkles,
  Share2,
  Volume2,
  VolumeX,
  RotateCcw
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../utils/audioEffects';

interface PlayableReelModalProps {
  currentReelId: string | null;
  onClose: () => void;
  reels: ReelItem[];
  onSelectReel: (reelId: string) => void;
  interactions: UserInteraction[];
  onInteract: (reelId: string, action: UserInteraction['action']) => void;
  analysis: SemanticAnalysisResult;
}

export const PlayableReelModal: React.FC<PlayableReelModalProps> = ({
  currentReelId,
  onClose,
  reels,
  onSelectReel,
  interactions,
  onInteract,
  analysis
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(!soundEffects.soundEnabled);
  const [showAiOverlay, setShowAiOverlay] = useState(true);

  const activeReelIndex = reels.findIndex((r) => r.id === currentReelId);
  const currentReel = reels[activeReelIndex] || reels[0];

  const isLiked = interactions.some(
    (i) => i.reelId === currentReel.id && i.action === 'like'
  );
  const isSaved = interactions.some(
    (i) => i.reelId === currentReel.id && i.action === 'save'
  );

  // Playback loop
  useEffect(() => {
    setProgress(0);
    setIsPlaying(true);
    onInteract(currentReel.id, 'watch');
  }, [currentReel.id]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            // Auto advance or loop
            return 0;
          }
          return prev + (100 / (currentReel.durationSeconds * 10));
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentReel.durationSeconds]);

  const handleNext = () => {
    const nextIndex = (activeReelIndex + 1) % reels.length;
    onSelectReel(reels[nextIndex].id);
    soundEffects.playBeep(520, 0.05);
  };

  const handlePrev = () => {
    const prevIndex = (activeReelIndex - 1 + reels.length) % reels.length;
    onSelectReel(reels[prevIndex].id);
    soundEffects.playBeep(480, 0.05);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    soundEffects.playBeep(isPlaying ? 350 : 550, 0.04);
  };

  const handleLike = () => {
    onInteract(currentReel.id, 'like');
    soundEffects.playLike();
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.7, x: 0.6 }
    });
  };

  const handleSave = () => {
    onInteract(currentReel.id, 'save');
    soundEffects.playSave();
  };

  if (!currentReelId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-6 animate-in fade-in duration-200">
      {/* Top Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 p-2.5 rounded-full bg-[#181d2e] border border-white/20 text-white hover:bg-white/20 transition-all shadow-xl"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Main Container */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6 w-full max-w-5xl h-full max-h-[92vh]">
        {/* Left: Reel Video Player (Phone-aspect ratio) */}
        <div className="relative w-full max-w-[360px] sm:max-w-[400px] h-[580px] sm:h-[660px] rounded-3xl overflow-hidden border-2 border-[#2b3350] bg-black shadow-2xl flex flex-col justify-between select-none">
          {/* Background Video Simulator */}
          <div className={`absolute inset-0 bg-gradient-to-br ${currentReel.gradient} opacity-90`} />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60" />

          {/* Top Bar inside Player */}
          <div className="relative z-20 p-4 flex items-center justify-between">
            <span className="bg-black/50 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider text-white px-3 py-1 rounded-full border border-white/15">
              {currentReel.categoryBadge}
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowAiOverlay(!showAiOverlay)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-full border transition-all ${
                  showAiOverlay
                    ? 'bg-cyan-500 text-black border-cyan-400 font-bold'
                    : 'bg-black/40 text-slate-300 border-white/20'
                }`}
              >
                AI HUD
              </button>
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-1.5 rounded-full bg-black/40 text-white border border-white/15"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
              </button>
            </div>
          </div>

          {/* Center Visual Action / Simulated Video Content */}
          <div
            onClick={togglePlay}
            className="relative z-20 flex-1 flex flex-col items-center justify-center p-6 cursor-pointer text-white"
          >
            {/* Live Visual Content Terminal */}
            <div className="w-full bg-[#0a0d14]/90 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-2xl space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-mono text-slate-400 ml-2">reel_stream.sh</span>
                </div>
                <div className="text-[10px] font-mono text-cyan-400">
                  {Math.round((progress / 100) * currentReel.durationSeconds)}s / {currentReel.durationSeconds}s
                </div>
              </div>

              {currentReel.simulatedContent.codeLines ? (
                <div className="font-mono text-xs text-emerald-400 space-y-1.5 py-2">
                  {currentReel.simulatedContent.codeLines.map((line, idx) => (
                    <div key={idx} className="flex gap-2">
                      <span className="text-slate-600 select-none">{idx + 1}</span>
                      <span className="truncate">{line}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm font-medium text-white/95 text-center py-4 leading-relaxed">
                  {currentReel.simulatedContent.caption}
                </div>
              )}

              {/* Live Waveform */}
              <div className="flex items-center justify-center gap-1.5 h-6 pt-2 border-t border-white/10">
                {[30, 70, 95, 45, 85, 60, 100, 50, 90, 40, 80, 65, 95, 35].map((h, i) => (
                  <div
                    key={i}
                    className={`w-1 rounded-full ${isPlaying ? 'bg-cyan-400 animate-pulse' : 'bg-slate-600'}`}
                    style={{
                      height: isPlaying ? `${(h * ((progress + i * 7) % 50 + 40)) / 90}%` : '20%'
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Play/Pause Overlay Icon if Paused */}
            {!isPlaying && (
              <div className="absolute w-16 h-16 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white border border-white/30 shadow-2xl">
                <Play className="w-8 h-8 fill-current ml-1 text-cyan-300" />
              </div>
            )}
          </div>

          {/* AI Semantic Live Inspector Overlay on Video */}
          {showAiOverlay && (
            <div className="relative z-20 mx-4 mb-2 bg-[#090c15]/90 backdrop-blur-md rounded-xl p-3 border border-cyan-500/30 text-white text-xs space-y-1 shadow-lg animate-in slide-in-from-bottom-2">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-bold text-cyan-400 text-[11px]">
                  <Sparkles className="w-3.5 h-3.5" /> LIVE SEMANTIC SENSING
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  Affinity: {analysis.confidencePercentage}%
                </span>
              </div>
              <p className="text-[11px] text-slate-300 line-clamp-2">
                Inferring domain: <strong className="text-white">{analysis.detectedInterest}</strong>. {analysis.isTrapTriggered ? '🛡️ Trap Avoided!' : 'Streaming context signals.'}
              </p>
            </div>
          )}

          {/* Reel Bottom Meta & Actions */}
          <div className="relative z-20 p-4 pt-2">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1 max-w-[70%]">
                <h4 className="text-sm font-bold text-white leading-tight">{currentReel.title}</h4>
                <p className="text-xs text-slate-300 line-clamp-2">{currentReel.description}</p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {currentReel.hashtags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-[10px] font-medium text-cyan-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Vertical Side Action Bar */}
              <div className="flex flex-col items-center gap-3">
                <button
                  onClick={handleLike}
                  className="flex flex-col items-center gap-1 text-white group"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                      isLiked ? 'bg-rose-500 text-white' : 'bg-black/40 border border-white/20'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  </div>
                  <span className="text-[10px] font-medium">{isLiked ? 'Liked' : 'Like'}</span>
                </button>

                <button
                  onClick={handleSave}
                  className="flex flex-col items-center gap-1 text-white group"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                      isSaved ? 'bg-amber-500 text-white' : 'bg-black/40 border border-white/20'
                    }`}
                  >
                    <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                  </div>
                  <span className="text-[10px] font-medium">{isSaved ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  onClick={() => {
                    setProgress(0);
                    soundEffects.playBeep(440, 0.05);
                  }}
                  className="flex flex-col items-center gap-1 text-white"
                >
                  <div className="w-10 h-10 rounded-full bg-black/40 border border-white/20 flex items-center justify-center">
                    <RotateCcw className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-medium">Replay</span>
                </button>
              </div>
            </div>

            {/* Bottom Scrub Timeline */}
            <div className="mt-3 w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
              <div
                className="h-full bg-cyan-400 transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right: Vertical Reel Switcher & Instant AI Recommendations */}
        <div className="hidden lg:flex flex-col justify-between h-[660px] w-80 space-y-3.5">
          {/* Navigation Controls */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Reel Navigation</span>
              <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                {activeReelIndex + 1} / {reels.length}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <ChevronUp className="w-4 h-4" />
                <span>Prev</span>
              </button>
              <button
                onClick={handleNext}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-colors"
              >
                <span>Next</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Realtime Recommendation Preview */}
          <div className="flex-1 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between space-y-3 shadow-lg overflow-hidden">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Targeted Tech Step
                </h4>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 space-y-2">
                <div className="text-xs font-bold text-slate-900">
                  {analysis.recommendations[0]?.title}
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-indigo-600 font-bold">{analysis.recommendations[0]?.category}</span>
                  <span className="text-amber-700 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                    {analysis.recommendations[0]?.difficulty}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed pt-1 border-t border-slate-200">
                  {analysis.recommendations[0]?.whyThisRecommendation}
                </p>
              </div>
            </div>

            <div className="text-[11px] text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
              💡 <strong>Semantic Tip:</strong> Watching multiple SWE culture reels automatically elevates recommendations to complete full-stack mastery rather than narrow single syntax tips.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
