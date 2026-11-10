import React, { useState, useEffect, useRef } from 'react';
import { 
  Gamepad2, 
  Sparkles, 
  Cpu, 
  GitBranch, 
  RotateCw,
  ArrowRight,
  Layers
} from 'lucide-react';
import { soundManager } from '../../utils/sound';

interface CinematicIntroProps {
  onComplete: () => void;
}

const STANDARD_DURATION = 4200; // ms: Master timeline authoritative duration
const REDUCED_MOTION_DURATION = 1200; // ms: Fast accessible static presentation

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  // Check reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const totalDuration = prefersReducedMotion ? REDUCED_MOTION_DURATION : STANDARD_DURATION;

  const [currentScene, setCurrentScene] = useState<1 | 2 | 3 | 4 | 5>(() => prefersReducedMotion ? 5 : 1);
  const [progress, setProgress] = useState<number>(0); // Strictly 0 at mount
  const [isFadingOut, setIsFadingOut] = useState<boolean>(false);

  const startTimestampRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const isFinishedRef = useRef<boolean>(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Prevent background scrolling while intro overlay is active
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Single authoritative master timeline driven by requestAnimationFrame & performance.now()
  useEffect(() => {
    if (isFinishedRef.current) return;

    const finishIntro = () => {
      if (isFinishedRef.current) return;
      isFinishedRef.current = true;
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      setProgress(1);
      setIsFadingOut(true);
      soundManager.playClick();
      setTimeout(() => {
        onCompleteRef.current();
      }, 300);
    };

    // Fail-safe fallback timeout: never leave the user stuck on black
    const fallbackTimer = setTimeout(() => {
      if (!isFinishedRef.current) {
        finishIntro();
      }
    }, totalDuration + 1000);

    const tick = (now: number) => {
      if (isFinishedRef.current) return;

      if (startTimestampRef.current === null) {
        startTimestampRef.current = now;
      }

      const elapsed = now - startTimestampRef.current;
      const clampedProgress = Math.min(1, Math.max(0, elapsed / totalDuration));
      setProgress(clampedProgress);

      if (prefersReducedMotion) {
        setCurrentScene(5);
      } else {
        if (elapsed < 750) {
          setCurrentScene(1);
        } else if (elapsed < 1550) {
          setCurrentScene(2);
        } else if (elapsed < 2450) {
          setCurrentScene(3);
        } else if (elapsed < 3250) {
          setCurrentScene(4);
        } else {
          setCurrentScene(5);
        }
      }

      if (elapsed >= totalDuration) {
        finishIntro();
      } else {
        rafIdRef.current = requestAnimationFrame(tick);
      }
    };

    rafIdRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      clearTimeout(fallbackTimer);
    };
  }, [prefersReducedMotion, totalDuration]);

  const progressPercent = Math.min(100, Math.round(progress * 100));

  // Ambient floating C runes for Scene 1 (Awakening)
  const codeRunes = [
    { char: 'int main(void)', x: '8%', y: '22%' },
    { char: '{ ... }', x: '84%', y: '18%' },
    { char: 'char *ptr;', x: '80%', y: '68%' },
    { char: '&memory', x: '10%', y: '72%' },
    { char: '->', x: '50%', y: '14%' },
    { char: '0x7FFE_4A20', x: '10%', y: '46%' },
    { char: 'return 0;', x: '82%', y: '46%' },
  ];

  const handleSkip = () => {
    if (isFinishedRef.current) return;
    isFinishedRef.current = true;
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    setProgress(1);
    setIsFadingOut(true);
    soundManager.playClick();
    setTimeout(() => {
      onCompleteRef.current();
    }, 150);
  };

  return (
    <div 
      className={`fixed inset-0 z-[9999] bg-background text-text flex flex-col justify-between overflow-hidden select-none transition-all duration-300 revplay-cinematic-intro intro-active-scene-${currentScene} ${
        isFadingOut ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      aria-label="RevPlay Cinematic Introduction"
      data-scene={currentScene}
    >
      {/* Top Header: Responsive branding */}
      <header className="relative z-20 px-3 sm:px-8 py-3 sm:py-6 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-sm bg-primary/10 border border-primary/30 flex items-center justify-center text-primary shrink-0 shadow-sm">
            <Gamepad2 className="w-4 h-4 text-primary" />
          </div>
          <div className="min-w-0">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-primary block truncate">
              Cinematic Intro
            </span>
            <span className="text-xs sm:text-sm font-black tracking-wider text-text font-display uppercase truncate max-w-[170px] sm:max-w-none block">
              THE C REALM — CODE BECOMES A WORLD
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-mono text-muted hidden sm:inline">
            Entering Home...
          </span>
          <button
            onClick={handleSkip}
            className="px-3 py-1 rounded-sm bg-surface hover:bg-surface/80 border border-line text-xs font-mono text-muted hover:text-text transition-colors"
            title="Skip intro to Home"
          >
            Skip to Practice
          </button>
        </div>
      </header>

      {/* Center Stage: Sequential, finite playback of all 5 scenes */}
      <main className="relative z-20 flex-1 flex items-center justify-center px-4 sm:px-6">
        {/* ========================================================= */}
        {/* SCENE 01: AWAKENING (0.0s – 0.75s)                         */}
        {/* ========================================================= */}
        {currentScene === 1 && (
          <div className="revplay-intro-scene revplay-intro-scene-1 revplay-intro-scene-active text-center space-y-6 max-w-2xl relative w-full px-4">
            {/* Ambient floating C runes */}
            {codeRunes.map((rune, idx) => (
              <span
                key={idx}
                className="absolute font-mono text-xs font-bold text-primary/40 select-none pointer-events-none hidden sm:inline intro-rune"
                style={{ 
                  left: rune.x, 
                  top: rune.y,
                  animationDelay: `${idx * 0.25}s`
                }}
              >
                {rune.char}
              </span>
            ))}

            {/* Top row fragments */}
            <div className="flex items-center justify-between w-full max-w-lg mx-auto">
              <span className="font-mono text-xs font-bold text-progress px-3 py-1.5 rounded-sm bg-surface border border-line shadow-sm intro-fragment-left">
                int main(void)
              </span>
              <span className="font-mono text-xs font-bold text-correct px-3 py-1.5 rounded-sm bg-surface border border-line shadow-sm intro-fragment-right">
                int x = 10;
              </span>
            </div>

            {/* Central Awakening Identity */}
            <div className="space-y-3 py-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-xs font-mono text-primary shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span>Scene 01 • Awakening</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-text font-display tracking-tight leading-tight">
                The C Realm Awakes.
              </h1>
              <p className="text-xs sm:text-sm text-muted font-sans max-w-md mx-auto leading-relaxed">
                Syntax fragments assemble into an interactive computational world.
              </p>
            </div>

            {/* Bottom row fragments */}
            <div className="flex items-center justify-between w-full max-w-lg mx-auto">
              <span className="font-mono text-xs font-bold text-brand px-3 py-1.5 rounded-sm bg-surface border border-line shadow-sm intro-fragment-left">
                char *ptr;
              </span>
              <span className="font-mono text-xs font-bold text-progress px-3 py-1.5 rounded-sm bg-surface border border-line shadow-sm intro-fragment-right">
                &x
              </span>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCENE 02: MEMORY COMES ALIVE (0.75s – 1.55s)               */}
        {/* ========================================================= */}
        {currentScene === 2 && (
          <div className="revplay-intro-scene revplay-intro-scene-2 revplay-intro-scene-active intro-scene-fade text-center space-y-4 max-w-2xl w-full px-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-correct/10 border border-correct/30 text-xs font-mono text-correct shadow-sm">
              <Cpu className="w-3.5 h-3.5 text-correct" />
              <span>Scene 02 • Memory Comes Alive</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-text font-display">
              Addresses & Pointers Form
            </h2>

            {/* 3 RAM Cell Blocks */}
            <div className="relative max-w-md mx-auto py-4">
              {/* Animated Pointer Vector */}
              <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
                <svg className="w-full h-12 overflow-visible" viewBox="0 0 300 48">
                  <path
                    d="M 230 24 C 180 0, 120 0, 70 20"
                    fill="none"
                    stroke="#5BE0A0"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="pointer-beam-svg"
                  />
                  <polygon points="17,22 22,18 22,26" fill="#5BE0A0" className="pointer-beam-arrow" />
                </svg>
              </div>

              {/* Memory Cells Grid */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 relative z-0">
                {/* Cell x: 10 */}
                <div className="p-3 sm:p-4 rounded-sm bg-surface border-2 border-correct shadow-md memory-cell-1 relative">
                  <span className="text-xs font-mono text-correct block font-semibold mb-1">[ x : 10 ]</span>
                  <span className="text-xs font-mono text-muted block">int x</span>
                  <span className="text-base sm:text-2xl font-black text-correct font-mono block mt-1">10</span>
                  <span className="absolute -top-2.5 -right-2 px-2 py-0.5 rounded-sm bg-background border border-correct text-xs text-correct font-mono font-bold shadow-sm">
                    TARGET
                  </span>
                </div>

                {/* Cell y: 20 */}
                <div className="p-3 sm:p-4 rounded-sm bg-surface border border-line shadow-sm memory-cell-2">
                  <span className="text-xs font-mono text-muted block font-semibold mb-1">[ y : 20 ]</span>
                  <span className="text-xs font-mono text-muted block">int y</span>
                  <span className="text-base sm:text-2xl font-black text-text font-mono block mt-1">20</span>
                </div>

                {/* Cell ptr: &x */}
                <div className="p-3 sm:p-4 rounded-sm bg-surface border-2 border-brand shadow-md memory-cell-3 relative">
                  <span className="text-xs font-mono text-brand block font-semibold mb-1">[ ptr : &x ]</span>
                  <span className="text-xs font-mono text-muted block">char *ptr</span>
                  <span className="text-xs sm:text-sm font-black text-brand font-mono block mt-1 truncate">
                    → &x
                  </span>
                  <span className="absolute -top-2.5 -right-2 px-2 py-0.5 rounded-sm bg-background border border-brand text-xs text-brand font-mono font-bold shadow-sm">
                    POINTS
                  </span>
                </div>
              </div>
            </div>

            <div className="text-xs font-mono text-muted max-w-md mx-auto">
              Simulated educational memory model — illustrative references, platform-dependent.
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCENE 03: LOGIC TAKES SHAPE (1.55s – 2.45s)                */}
        {/* ========================================================= */}
        {currentScene === 3 && (
          <div className="revplay-intro-scene revplay-intro-scene-3 revplay-intro-scene-active intro-scene-fade text-center space-y-4 max-w-2xl w-full px-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/30 text-xs font-mono text-brand shadow-sm">
              <GitBranch className="w-3.5 h-3.5 text-brand" />
              <span>Scene 03 • Logic Takes Shape</span>
            </div>

            <h2 className="text-xl sm:text-3xl font-black text-text font-display">
              Decision Branches, Loop Trails & Arrays
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-xl mx-auto pt-2">
              {/* 1. Decision Branch */}
              <div className="p-3.5 rounded-sm bg-surface border border-line text-center flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-muted block mb-1">Decision Branch</span>
                  <span className="text-xs font-mono text-primary font-bold block mb-1">if (x || ++y)</span>
                </div>

                <div className="w-full h-10 my-1 flex items-center justify-center">
                  <svg className="w-36 h-10 overflow-visible" viewBox="0 0 140 40">
                    <path d="M 10 20 L 40 20" stroke="#4C84FF" strokeWidth="2" />
                    <path d="M 40 20 Q 60 6, 125 6" fill="none" stroke="#5BE0A0" strokeWidth="2.5" className="branch-true-line" />
                    <path d="M 40 20 Q 60 34, 125 34" fill="none" stroke="#8F9DB4" strokeWidth="1.5" strokeDasharray="3 3" />
                  </svg>
                </div>

                <div className="space-y-1">
                  <div className="px-2 py-0.5 rounded-sm bg-correct/10 border border-correct/30 text-correct text-xs font-mono font-bold">
                    ✓ True evaluated
                  </div>
                  <div className="px-2 py-0.5 rounded-sm bg-background border border-line text-muted text-xs font-mono">
                    ✗ False skipped
                  </div>
                </div>
              </div>

              {/* 2. Loop Trail */}
              <div className="p-3.5 rounded-sm bg-surface border border-line text-center flex flex-col items-center justify-between">
                <span className="text-xs font-mono text-muted block mb-1">Loop Traversal</span>
                <div className="relative w-14 h-14 flex items-center justify-center my-1">
                  <svg className="w-14 h-14 -rotate-90 overflow-visible" viewBox="0 0 48 48">
                    <circle cx="24" cy="24" r="18" fill="none" stroke="rgba(39, 51, 75, 0.8)" strokeWidth="3.5" />
                    <circle
                      cx="24"
                      cy="24"
                      r="18"
                      fill="none"
                      stroke="#4C84FF"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      className="loop-svg-circle"
                    />
                  </svg>
                  <RotateCw className="w-4 h-4 text-primary absolute" />
                </div>
                <span className="text-xs font-mono text-primary font-semibold">1 single iteration</span>
              </div>

              {/* 3. Contiguous Array Assembly */}
              <div className="p-3.5 rounded-sm bg-surface border border-line text-center flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-muted block mb-1">Contiguous Array</span>
                  <span className="text-xs font-mono text-brand font-bold block mb-1.5">arr[4]</span>
                </div>
                <div className="flex items-center justify-center gap-1.5 font-mono text-xs my-1">
                  <span className="px-2.5 py-1 rounded-sm bg-brand/10 border border-brand/30 text-brand font-bold array-cell-0 shadow-sm">[0]</span>
                  <span className="px-2.5 py-1 rounded-sm bg-brand/10 border border-brand/30 text-brand font-bold array-cell-1 shadow-sm">[1]</span>
                  <span className="px-2.5 py-1 rounded-sm bg-brand/10 border border-brand/30 text-brand font-bold array-cell-2 shadow-sm">[2]</span>
                  <span className="px-2.5 py-1 rounded-sm bg-brand/10 border border-brand/30 text-brand font-bold array-cell-3 shadow-sm">[3]</span>
                </div>
                <span className="text-xs font-mono text-muted">Aligned Memory</span>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCENE 04: REVPLAY IDENTITY (2.45s – 3.25s)                 */}
        {/* ========================================================= */}
        {currentScene === 4 && (
          <div className="revplay-intro-scene revplay-intro-scene-4 revplay-intro-scene-active intro-scene-fade text-center space-y-5 max-w-xl w-full px-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-md bg-primary p-0.5 shadow-xl mx-auto flex items-center justify-center emblem-converge">
              <div className="w-full h-full bg-background rounded-sm flex items-center justify-center">
                <Gamepad2 className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/30 text-xs font-mono text-brand shadow-sm">
                <Layers className="w-3.5 h-3.5 text-brand" />
                <span>Scene 04 • Convergence</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black text-text font-display tracking-wider uppercase wordmark-wipe">
                REV<span className="text-primary">PLAY</span>
              </h1>

              <div className="text-xs sm:text-sm font-mono text-muted tracking-wide">
                Interactive C Revision & Gaming Platform
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCENE 05: FINAL REVEAL AND AUTOMATIC ENTRY (3.25s – 4.20s) */}
        {/* ========================================================= */}
        {currentScene === 5 && (
          <div className="revplay-intro-scene revplay-intro-scene-5 revplay-intro-scene-active intro-scene-fade text-center space-y-5 max-w-xl relative overflow-hidden w-full px-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-md bg-primary p-0.5 shadow-xl mx-auto flex items-center justify-center">
              <div className="w-full h-full bg-background rounded-sm flex items-center justify-center">
                <Gamepad2 className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-xs font-mono text-primary shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span>Scene 05 • Final Reveal</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black text-text font-display tracking-wider uppercase">
                REV<span className="text-primary">PLAY</span>
              </h1>

              <p className="text-base sm:text-lg text-primary font-extrabold uppercase tracking-wider font-display">
                THINK IN CODE. PLAY THE LOGIC.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-mono text-primary pt-3">
              <span>Entering the C Realm...</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        )}
      </main>

      {/* Bottom Progress Bar: Synchronized single pass from 0% to 100% */}
      <footer className="relative z-20 px-3 sm:px-8 py-3 sm:py-6">
        <div className="max-w-xl mx-auto space-y-2">
          {/* Progress Bar Track */}
          <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden border border-line">
            <div 
              className="h-full bg-progress rounded-full"
              style={{ 
                width: `${(progress * 100).toFixed(2)}%`,
                transition: 'none'
              }}
            />
          </div>

          {/* 5-Scene Stage Markers (Synchronized with master timeline) */}
          <div className="flex items-center justify-between text-xs font-mono text-muted">
            <span className={currentScene >= 1 ? 'text-primary font-bold' : ''}>1. Awakening</span>
            <span className={currentScene >= 2 ? 'text-correct font-bold' : ''}>2. Memory</span>
            <span className={currentScene >= 3 ? 'text-brand font-bold' : ''}>3. Logic</span>
            <span className={currentScene >= 4 ? 'text-brand font-bold' : ''}>4. Identity</span>
            <span className={currentScene >= 5 ? 'text-primary font-bold' : ''}>5. Entry ({progressPercent}%)</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
