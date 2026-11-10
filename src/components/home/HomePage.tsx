import React, { useState, useEffect } from 'react';
import { UserProgress } from '../../types/progress';
import { GameDefinition } from '../../types/games';
import { GAMES_REGISTRY } from '../../data/gamesRegistry';
import { soundManager } from '../../utils/sound';
import { NavViewMode } from '../layout/Navbar';
import { HeroBackground } from './HeroBackground';
import { HeroHeadline } from './HeroHeadline';
import { 
  Gamepad2, 
  ArrowRight, 
  Play, 
  RotateCcw, 
  Compass, 
  BookOpen, 
  FlaskConical, 
  ShieldCheck, 
  Trophy, 
  Zap, 
  Cpu, 
  Code2, 
  ChevronRight, 
  Terminal, 
  FileText,
  Clock,
  ChevronLeft
} from 'lucide-react';

interface HomePageProps {
  progress: UserProgress;
  onNavigate: (view: NavViewMode, subMode?: 'practice' | 'challenge') => void;
  onPlayGame: (gameId: string) => void;
  isIntroActive?: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  progress,
  onNavigate,
  onPlayGame,
  isIntroActive = false,
}) => {
  // Real-time pointer position ref for the hero anti-gravity canvas background
  const pointerPosRef = React.useRef({ x: 0, y: 0, active: false, moved: false });

  // Determine actual next or resume mission based on genuine progress
  const allGameIds = Object.keys(GAMES_REGISTRY);
  const completedCount = Object.keys(progress.completedGames).length;
  const totalStars = Object.values(progress.completedGames).reduce((acc, curr) => acc + curr.stars, 0);

  // Find next uncompleted mission in registry sequence, or resume last played
  let targetMission: GameDefinition = GAMES_REGISTRY['game-u1-predict'];
  let isResuming = false;

  if (progress.recentResults && progress.recentResults.length > 0) {
    const lastResult = progress.recentResults[0];
    const uncompleted = allGameIds.find(id => !progress.completedGames[id]);
    if (uncompleted && GAMES_REGISTRY[uncompleted]) {
      targetMission = GAMES_REGISTRY[uncompleted];
    } else if (GAMES_REGISTRY[lastResult.gameId]) {
      targetMission = GAMES_REGISTRY[lastResult.gameId];
      isResuming = true;
    }
  } else {
    targetMission = GAMES_REGISTRY['game-u1-predict'];
  }

  // Micro-Simulation preview state for Section 6 (Featured Experience)
  const [previewStep, setPreviewStep] = useState(0);
  const [previewIsPlaying, setPreviewIsPlaying] = useState(false);

  const previewSteps = [
    {
      line: 0,
      code: 'int a = 10;',
      desc: 'Variable `a` is allocated in illustrative RAM at simulated address 0x1000 with initial value 10.',
      memA: 10,
      memPtr: 'NULL',
      output: ''
    },
    {
      line: 1,
      code: 'int *ptr = &a;',
      desc: 'Pointer `ptr` is allocated at 0x1004. It stores the address of `a` (&a = 0x1000).',
      memA: 10,
      memPtr: '0x1000',
      output: ''
    },
    {
      line: 2,
      code: '*ptr += 15;',
      desc: 'Dereferencing `*ptr`: Accesses target address 0x1000 directly. `a` is updated from 10 to 25!',
      memA: 25,
      memPtr: '0x1000',
      output: ''
    },
    {
      line: 3,
      code: 'printf("a = %d", a);',
      desc: 'Standard output prints current value of `a`. stdout outputs "a = 25".',
      memA: 25,
      memPtr: '0x1000',
      output: 'a = 25'
    }
  ];

  // Auto-step preview if playing
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (previewIsPlaying) {
      timer = setTimeout(() => {
        if (previewStep < previewSteps.length - 1) {
          setPreviewStep(prev => prev + 1);
        } else {
          setPreviewIsPlaying(false);
        }
      }, 1500);
    }
    return () => clearTimeout(timer);
  }, [previewIsPlaying, previewStep, previewSteps.length]);

  return (
    <div className="space-y-16 pb-16">
      {/* ================================================================= */}
      {/* SECTION 1: HERO SECTION WITH BORDERLESS SEAMLESS ANIMATED FIELD  */}
      {/* ================================================================= */}
      <section 
        className="relative text-center -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 space-y-8 animate-in fade-in duration-500 py-10 sm:py-16 lg:py-20 min-h-[580px] sm:min-h-[640px] lg:min-h-[720px] flex flex-col justify-center items-center"
        style={{ touchAction: 'pan-y' }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerPosRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
            moved: true
          };
        }}
        onPointerLeave={() => {
          pointerPosRef.current.active = false;
        }}
        onPointerDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerPosRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
            moved: true
          };
        }}
      >
        {/* Full-bleed continuous animated anti-gravity particle canvas background */}
        <HeroBackground pointerPosRef={pointerPosRef} />

        {/* Foreground Content */}
        <div className="relative z-10 space-y-8">
          {/* Course Badge (single JNTUH R25 label on page) */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface/90 border border-line text-xs font-mono text-primary shadow-sm backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span>JNTUH R25 C Syllabus Gaming Platform</span>
            </div>
          </div>

          {/* Animated Typing Headline */}
          <HeroHeadline isIntroActive={isIntroActive} />

          {/* Narrative Subtitle */}
          <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto font-sans leading-relaxed px-2">
            Explore C programming through interactive challenges, animated execution, hands-on experiments and meaningful revision.
          </p>

          {/* Primary and Secondary CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            {/* Primary CTA: Only glowing element on the screen */}
            <button
              onClick={() => {
                soundManager.playClick();
                onPlayGame(targetMission.id);
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-md bg-primary hover:bg-primary/90 text-background font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-xl active:scale-95 glow-primary flex items-center justify-center gap-3 group"
            >
              <Play className="w-4 h-4 fill-background text-background" />
              <span>{isResuming ? 'Continue Your Journey' : completedCount === 0 ? 'Start Your Journey' : 'Continue Your Journey'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Secondary CTA */}
            <button
              onClick={() => {
                soundManager.playClick();
                onNavigate('theory', 'practice');
              }}
              className="w-full sm:w-auto px-7 py-4 rounded-md bg-surface/90 hover:bg-surface border border-line hover:border-primary/40 text-text font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md active:scale-95 backdrop-blur-sm flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4 text-primary" />
              <span>Explore Theory Platform</span>
            </button>
          </div>

          {/* Honest Progress Subtitle */}
          <div className="text-xs font-mono text-muted flex items-center justify-center gap-2 flex-wrap">
            <span>Next mission:</span>
            <span className="font-bold text-progress underline underline-offset-4 decoration-progress/50">
              {targetMission.title} ({targetMission.badge})
            </span>
            <span className="text-line">•</span>
            <span className="text-reward font-semibold">+{targetMission.xpReward} XP</span>
          </div>

          {/* Hero Visual Banner: Code-to-Logic Assembly preview */}
          <div className="relative pt-6 max-w-2xl mx-auto">
            <div className="p-4 sm:p-5 rounded-md bg-surface/95 border border-line text-left shadow-xl relative overflow-hidden backdrop-blur-sm">
              <div className="flex items-center justify-between pb-3 border-b border-line text-xs font-mono text-muted">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-wrong" />
                  <div className="w-2.5 h-2.5 rounded-full bg-reward" />
                  <div className="w-2.5 h-2.5 rounded-full bg-correct" />
                  <span className="ml-2 font-bold text-text">revplay_core.c</span>
                </div>
                <span className="text-progress font-semibold hidden sm:inline">Active Execution Pipeline</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 font-mono text-xs">
                {/* Code snippet side */}
                <div className="space-y-1 text-text bg-background p-3 rounded-sm border border-line leading-relaxed">
                  <div className="text-muted">// 1. Algorithmic Source</div>
                  <div><span className="text-brand">int</span> x = <span className="text-reward">1</span>, y = <span className="text-reward">0</span>;</div>
                  <div className="bg-primary/10 text-primary px-1.5 py-0.5 rounded-sm border border-primary/30">
                    <span className="text-brand">if</span> (x || ++y) &#123;
                  </div>
                  <div className="pl-4 text-correct">printf("Branch 1: y=%d", y);</div>
                  <div>&#125;</div>
                </div>

                {/* Execution transformation side */}
                <div className="space-y-2 bg-background p-3 rounded-sm border border-line flex flex-col justify-between">
                  <div>
                    <div className="text-muted text-xs mb-1.5">// 2. Dynamic Memory & Logic</div>
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs">
                      <span className="px-1.5 sm:px-2 py-0.5 rounded-sm bg-surface text-text">x = 1 (TRUE)</span>
                      <span className="text-primary font-bold">→</span>
                      <span className="px-1.5 sm:px-2 py-0.5 rounded-sm bg-correct/10 border border-correct/30 text-correct">
                        Short-circuit: ++y skipped
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-line flex items-center justify-between text-xs">
                    <span className="text-muted">Output:</span>
                    <span className="font-bold text-text bg-surface px-2 py-0.5 rounded-sm border border-line">
                      Branch 1: y=0
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 2: HOW REVPLAY WORKS (5-Step Pedagogical Loop) */}
      {/* ================================================================= */}
      <section className="space-y-8 max-w-6xl mx-auto">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary block">
            Pedagogical Architecture
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-text font-display">
            How RevPlay Works
          </h2>
          <p className="text-xs sm:text-sm text-muted max-w-xl mx-auto">
            A cohesive 5-stage learning loop designed to transform abstract C syntax into crystal-clear conceptual mastery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {/* Step 1: Explore */}
          <div className="p-5 rounded-md bg-surface border border-line hover:border-primary/40 transition-all card-lift flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-sm border border-primary/30">
                  01
                </span>
                <Compass className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-base font-bold text-text">Explore</h3>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                Tour 5 theory regions and practical lab tasks mapped directly to the syllabus.
              </p>
            </div>
            <div className="text-xs font-mono text-primary pt-2 border-t border-line">
              5 Units + Lab
            </div>
          </div>

          {/* Step 2: Play */}
          <div className="p-5 rounded-md bg-surface border border-line hover:border-brand/40 transition-all card-lift flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-brand bg-brand/10 px-2 py-0.5 rounded-sm border border-brand/30">
                  02
                </span>
                <Gamepad2 className="w-5 h-5 text-brand" />
              </div>
              <h3 className="text-base font-bold text-text">Play</h3>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                Tackle 16 challenge missions: branch routing, loop stepping, pointer indirection, and sorting races.
              </p>
            </div>
            <div className="text-xs font-mono text-brand pt-2 border-t border-line">
              Active Challenges
            </div>
          </div>

          {/* Step 3: Understand */}
          <div className="p-5 rounded-md bg-surface border border-line hover:border-correct/40 transition-all card-lift flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-correct bg-correct/10 px-2 py-0.5 rounded-sm border border-correct/30">
                  03
                </span>
                <Cpu className="w-5 h-5 text-correct" />
              </div>
              <h3 className="text-base font-bold text-text">Understand</h3>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                Step through synchronized line-by-line execution traces with dynamic variable inspection.
              </p>
            </div>
            <div className="text-xs font-mono text-correct pt-2 border-t border-line">
              Visual State Traces
            </div>
          </div>

          {/* Step 4: Revise */}
          <div className="p-5 rounded-md bg-surface border border-line hover:border-brand/40 transition-all card-lift flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-brand bg-brand/10 px-2 py-0.5 rounded-sm border border-brand/30">
                  04
                </span>
                <BookOpen className="w-5 h-5 text-brand" />
              </div>
              <h3 className="text-base font-bold text-text">Revise</h3>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                Read authoritative topic notes with syntax rules, complete code examples, and standard viva Q&A.
              </p>
            </div>
            <div className="text-xs font-mono text-brand pt-2 border-t border-line">
              Curated Notes Library
            </div>
          </div>

          {/* Step 5: Master */}
          <div className="p-5 rounded-md bg-surface border border-line hover:border-reward/40 transition-all card-lift flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-reward bg-reward/10 px-2 py-0.5 rounded-sm border border-reward/30">
                  05
                </span>
                <Trophy className="w-5 h-5 text-reward" />
              </div>
              <h3 className="text-base font-bold text-text">Master</h3>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                Export genuine Word (.docx) documents, review diagnostic mistakes, and earn 3-star ratings.
              </p>
            </div>
            <div className="text-xs font-mono text-reward pt-2 border-t border-line">
              Word (.docx) Export
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 2B: THE FOUR ACADEMIC EXPERIENCES */}
      {/* ================================================================= */}
      <section className="space-y-8 max-w-6xl mx-auto">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary block">
            Two Academic Sections • Four Distinct Experiences
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-text font-display">
            The Four RevPlay Experiences
          </h2>
          <p className="text-xs sm:text-sm text-muted max-w-xl mx-auto">
            RevPlay delivers specialized Practice and Challenge environments for both the Theory and Laboratory curricula.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Card 1: Theory Practice */}
          <div className="p-6 rounded-md bg-surface border border-line hover:border-primary/40 transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-sm text-xs font-mono font-bold bg-primary/10 text-primary border border-primary/30">
                  THEORY
                </span>
                <span className="text-xs font-mono text-primary font-bold">PRACTICE MODE</span>
              </div>
              <h3 className="text-lg font-bold text-text font-display">
                Theory Practice & Exploration
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                Navigate 5 units of theoretical foundations with guided concept breakdowns, animated visual memory stepping, and interactive logic challenges.
              </p>
            </div>
            <button
              onClick={() => {
                soundManager.playClick();
                onNavigate('theory', 'practice');
              }}
              className="w-full py-3 rounded-md bg-primary hover:bg-primary/90 text-background font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4 text-background" />
              <span>Enter Theory Practice</span>
            </button>
          </div>

          {/* Card 2: Theory Challenge */}
          <div className="p-6 rounded-md bg-surface border border-line hover:border-brand/40 transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-sm text-xs font-mono font-bold bg-brand/10 text-brand border border-brand/30">
                  THEORY
                </span>
                <span className="text-xs font-mono text-brand font-bold">CHALLENGE MODE</span>
              </div>
              <h3 className="text-lg font-bold text-text font-display">
                Theory Conceptual Assessments
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                Independent diagnostic testing suite featuring output prediction, code tracing, find-the-error, fill-in-step, and ISO C reasoning questions.
              </p>
            </div>
            <button
              onClick={() => {
                soundManager.playClick();
                onNavigate('theory', 'challenge');
              }}
              className="w-full py-3 rounded-md bg-brand hover:bg-brand/90 text-background font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 text-background" />
              <span>Enter Theory Challenge</span>
            </button>
          </div>

          {/* Card 3: Laboratory Practice */}
          <div className="p-6 rounded-md bg-surface border border-line hover:border-correct/40 transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-sm text-xs font-mono font-bold bg-correct/10 text-correct border border-correct/30">
                  LABORATORY
                </span>
                <span className="text-xs font-mono text-correct font-bold">PRACTICE MODE</span>
              </div>
              <h3 className="text-lg font-bold text-text font-display">
                Laboratory Workbench & Simulations
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                Prescribed laboratory groups with interactive simulator workbenches, line-level debug challenges, practice programmes, and DOCX lab notes export.
              </p>
            </div>
            <button
              onClick={() => {
                soundManager.playClick();
                onNavigate('laboratory', 'practice');
              }}
              className="w-full py-3 rounded-md bg-correct hover:bg-correct/90 text-background font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
            >
              <FlaskConical className="w-4 h-4 text-background" />
              <span>Enter Lab Practice</span>
            </button>
          </div>

          {/* Card 4: Laboratory Challenge */}
          <div className="p-6 rounded-md bg-surface border border-line hover:border-reward/40 transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-sm text-xs font-mono font-bold bg-reward/10 text-reward border border-reward/30">
                  LABORATORY
                </span>
                <span className="text-xs font-mono text-reward font-bold">CHALLENGE MODE</span>
              </div>
              <h3 className="text-lg font-bold text-text font-display">
                Laboratory Programming Arena
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                Online programming arena: browse algorithmic challenges, write C99 code, execute with custom stdin, and submit for stored evaluation.
              </p>
            </div>
            <button
              onClick={() => {
                soundManager.playClick();
                onNavigate('laboratory', 'challenge');
              }}
              className="w-full py-3 rounded-md bg-reward hover:bg-reward/90 text-background font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
            >
              <Code2 className="w-4 h-4 text-background" />
              <span>Enter Lab Challenge</span>
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 3: WHAT MAKES IT DIFFERENT */}
      {/* ================================================================= */}
      <section className="space-y-8 max-w-6xl mx-auto">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand block">
            Why RevPlay Beats Passive Revision
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-text font-display">
            What Makes RevPlay Different
          </h2>
          <p className="text-xs sm:text-sm text-muted max-w-xl mx-auto">
            Traditional textbooks describe how code works. RevPlay lets you manipulate, visualize, and test it in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {/* Feature 1: Real-Time Execution Visualization */}
          <div className="p-6 rounded-md bg-surface border border-line hover:border-line card-lift space-y-3">
            <div className="w-10 h-10 rounded-sm bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-text font-display">Real-Time Execution Tracing</h3>
            <p className="text-xs text-muted leading-relaxed">
              Step through actual C programs line-by-line. Variables update with genuine state transitions, condition branches illuminate, and short-circuit operations are clearly labeled.
            </p>
          </div>

          {/* Feature 2: Accurate C Specification Rules */}
          <div className="p-6 rounded-md bg-surface border border-line hover:border-line card-lift space-y-3">
            <div className="w-10 h-10 rounded-sm bg-correct/10 border border-correct/30 flex items-center justify-center text-correct">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-text font-display">Accurate Language Mechanics</h3>
            <p className="text-xs text-muted leading-relaxed">
              Strict compliance with standard C: logical short-circuiting in <code className="text-progress">if (x || ++y)</code>, pointer byte-scaling by <code className="text-progress">sizeof(T)</code>, and stack frame lifecycle semantics.
            </p>
          </div>

          {/* Feature 3: Genuine Word (.docx) Export */}
          <div className="p-6 rounded-md bg-surface border border-line hover:border-line card-lift space-y-3">
            <div className="w-10 h-10 rounded-sm bg-brand/10 border border-brand/30 flex items-center justify-center text-brand">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-text font-display">Official .docx Word Notes</h3>
            <p className="text-xs text-muted leading-relaxed">
              Generate genuine Microsoft Word (.docx) files with verified headings, tables, formatted code blocks, and syllabus alignments for offline study.
            </p>
          </div>

          {/* Feature 4: Practical Laboratory Arena */}
          <div className="p-6 rounded-md bg-surface border border-line hover:border-line card-lift space-y-3">
            <div className="w-10 h-10 rounded-sm bg-reward/10 border border-reward/30 flex items-center justify-center text-reward">
              <FlaskConical className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-text font-display">Practical Lab Arena</h3>
            <p className="text-xs text-muted leading-relaxed">
              Full coverage of laboratory programming tasks: quadratic roots, Armstrong numbers, matrix multiplication, string manipulations, and file copy utilities.
            </p>
          </div>

          {/* Feature 5: Diagnostic Remedial Mistakes Review */}
          <div className="p-6 rounded-md bg-surface border border-line hover:border-line card-lift space-y-3">
            <div className="w-10 h-10 rounded-sm bg-wrong/10 border border-wrong/30 flex items-center justify-center text-wrong">
              <RotateCcw className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-text font-display">Diagnostic Mistake Review</h3>
            <p className="text-xs text-muted leading-relaxed">
              Every incorrect decision is automatically logged to your review queue with clear explanations, syllabus references, and instant one-click replay options.
            </p>
          </div>

          {/* Feature 6: Local-First & Zero Friction */}
          <div className="p-6 rounded-md bg-surface border border-line hover:border-line card-lift space-y-3">
            <div className="w-10 h-10 rounded-sm bg-progress/10 border border-progress/30 flex items-center justify-center text-progress">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-text font-display">Saved On This Device</h3>
            <p className="text-xs text-muted leading-relaxed">
              All progress, stars, and notes are persisted client-side in localStorage. Saved on this device, no mandatory account creation, zero tracking, instant load times.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 4: PROGRESS SNAPSHOT (Real User Data) */}
      {/* ================================================================= */}
      <section className="max-w-6xl mx-auto">
        <div className="p-4 sm:p-8 rounded-md bg-surface border border-line shadow-xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 border-b border-line">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary block mb-1">
                Your Learning Record
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-text font-display">
                Real-Time Progress Snapshot
              </h2>
              <p className="text-xs text-muted mt-0.5">
                {completedCount === 0 
                  ? 'Your learning record is fresh! Complete your first challenge to earn XP and stars.'
                  : `You have completed ${completedCount} of 16 syllabus missions with ${totalStars} stars earned.`
                }
              </p>
            </div>

            <button
              onClick={() => {
                soundManager.playClick();
                onNavigate('progress');
              }}
              className="w-full sm:w-auto px-4 py-2.5 rounded-sm bg-background hover:bg-surface text-xs font-mono text-primary font-semibold border border-line transition-colors flex items-center justify-center gap-1.5"
            >
              <span>View Full Progress & Coverage</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3 pt-5 sm:pt-6">
            <div className="p-3 sm:p-4 rounded-sm bg-background border border-line text-center">
              <span className="text-xs font-mono text-muted uppercase block mb-1">Level</span>
              <span className="text-xl sm:text-2xl font-black text-text font-mono">{progress.level}</span>
              <span className="text-xs font-mono text-primary block mt-0.5">Master</span>
            </div>

            <div className="p-3 sm:p-4 rounded-sm bg-background border border-line text-center">
              <span className="text-xs font-mono text-muted uppercase block mb-1">Total XP</span>
              <span className="text-xl sm:text-2xl font-black text-brand font-mono">{progress.totalXp}</span>
              <span className="text-xs font-mono text-muted block mt-0.5">Experience</span>
            </div>

            <div className="p-3 sm:p-4 rounded-sm bg-background border border-line text-center">
              <span className="text-xs font-mono text-muted uppercase block mb-1">Missions</span>
              <span className="text-xl sm:text-2xl font-black text-primary font-mono">{completedCount} / 16</span>
              <span className="text-xs font-mono text-muted block mt-0.5">Completed</span>
            </div>

            <div className="p-3 sm:p-4 rounded-sm bg-background border border-line text-center">
              <span className="text-xs font-mono text-muted uppercase block mb-1">Stars</span>
              <span className="text-xl sm:text-2xl font-black text-reward font-mono">{totalStars} / 48</span>
              <span className="text-xs font-mono text-muted block mt-0.5">Acquired</span>
            </div>

            <div className="p-3 sm:p-4 rounded-sm bg-background border border-line text-center">
              <span className="text-xs font-mono text-muted uppercase block mb-1">Daily Streak</span>
              <span className="text-xl sm:text-2xl font-black text-correct font-mono">{progress.streakDays}d</span>
              <span className="text-xs font-mono text-muted block mt-0.5">Active</span>
            </div>

            <div className="p-3 sm:p-4 rounded-sm bg-background border border-line text-center">
              <span className="text-xs font-mono text-muted uppercase block mb-1">Review Queue</span>
              <span className="text-xl sm:text-2xl font-black text-wrong font-mono">{progress.mistakeReviewQueue.length}</span>
              <span className="text-xs font-mono text-muted block mt-0.5">Mistakes Logged</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 5: CONTINUE PLAYING (Recommended Mission) */}
      {/* ================================================================= */}
      <section className="max-w-6xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary block">
              Direct Action
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-text font-display">
              {isResuming ? 'Continue Where You Left Off' : 'Recommended Next Mission'}
            </h2>
          </div>
          <span className="text-xs font-mono text-muted hidden sm:inline">
            Curated sequence aligned to syllabus
          </span>
        </div>

        {/* Featured Mission Card */}
        <div className="p-6 sm:p-7 rounded-md bg-surface border border-line transition-all shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-sm text-xs font-mono font-bold bg-primary/10 text-primary border border-primary/30">
                {targetMission.unitId.toUpperCase()}
              </span>
              <span className="text-xs font-mono text-muted">
                {targetMission.badge}
              </span>
              <span className="px-2 py-0.5 rounded-sm text-xs font-mono bg-background text-reward border border-line">
                Difficulty: {targetMission.difficulty}
              </span>
              <span className="text-xs font-mono text-muted flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                ~{targetMission.estimatedMinutes} mins
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-text font-display">
              {targetMission.title}
            </h3>

            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              {targetMission.description}
            </p>

            <div className="text-xs font-mono text-muted pt-1">
              Ref: {targetMission.officialTopicRef}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col items-center gap-3 w-full md:w-auto shrink-0">
            <button
              onClick={() => {
                soundManager.playClick();
                onPlayGame(targetMission.id);
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-md bg-primary hover:bg-primary/90 text-background font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-background text-background" />
              <span>Launch Mission</span>
            </button>

            <button
              onClick={() => {
                soundManager.playClick();
                onNavigate('theory', 'practice');
              }}
              className="w-full sm:w-auto px-4 py-2.5 rounded-sm bg-background hover:bg-surface border border-line text-xs font-mono text-muted hover:text-text transition-colors text-center"
            >
              Browse All Theory Modules
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 6: FEATURED EXPERIENCE (Interactive Mini-Simulation Preview) */}
      {/* ================================================================= */}
      <section className="max-w-6xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-correct block">
            Featured Experience
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-text font-display">
            Interactive C Execution in Action
          </h2>
          <p className="text-xs sm:text-sm text-muted max-w-xl mx-auto">
            Test RevPlay's interactive stepping engine right here. Step through pointers and memory indirection before launching a full mission.
          </p>
        </div>

        {/* Micro-Simulator Component */}
        <div className="p-4 sm:p-6 rounded-md bg-surface border border-line shadow-xl space-y-5">
          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-line text-xs font-mono">
            <div className="flex items-center gap-2 text-muted">
              <span className="text-primary font-bold">Pointer Indirection & Modification</span>
              <span className="text-line">•</span>
              <span>Step {previewStep + 1} of {previewSteps.length}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={previewStep === 0}
                onClick={() => {
                  soundManager.playClick();
                  setPreviewIsPlaying(false);
                  setPreviewStep(prev => Math.max(0, prev - 1));
                }}
                className="p-1.5 rounded-sm bg-background border border-line disabled:opacity-30 text-muted hover:text-text"
                title="Step backward"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  soundManager.playClick();
                  setPreviewIsPlaying(!previewIsPlaying);
                }}
                className="px-3 py-1.5 rounded-sm bg-background border border-line text-primary hover:text-text flex items-center gap-1 font-bold"
              >
                <Play className={`w-3.5 h-3.5 ${previewIsPlaying ? 'fill-primary' : ''}`} />
                <span>{previewIsPlaying ? 'Pause' : 'Auto Play'}</span>
              </button>

              <button
                disabled={previewStep === previewSteps.length - 1}
                onClick={() => {
                  soundManager.playClick();
                  setPreviewIsPlaying(false);
                  setPreviewStep(prev => Math.min(previewSteps.length - 1, prev + 1));
                }}
                className="p-1.5 rounded-sm bg-background border border-line disabled:opacity-30 text-muted hover:text-text"
                title="Step forward"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  soundManager.playClick();
                  setPreviewIsPlaying(false);
                  setPreviewStep(0);
                }}
                className="p-1.5 rounded-sm bg-background border border-line text-muted hover:text-text"
                title="Reset simulation"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Stepping Stage: Code + RAM Inspector */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Source Code with Synchronized Active Line */}
            <div className="md:col-span-6 bg-background rounded-sm border border-line p-4 font-mono text-xs space-y-1.5">
              <div className="text-xs text-muted uppercase tracking-wider pb-2 border-b border-line mb-2">
                Active Source Code (C99)
              </div>
              {previewSteps.map((s, idx) => {
                const isActive = idx === previewStep;
                return (
                  <div 
                    key={idx}
                    className={`px-3 py-1.5 rounded-sm transition-all flex items-center gap-3 ${
                      isActive 
                        ? 'bg-primary/15 border border-primary/50 text-text font-bold shadow-sm' 
                        : 'text-muted hover:text-text'
                    }`}
                  >
                    <span className="text-xs text-muted select-none w-4 text-right">{idx + 1}</span>
                    <span className="whitespace-pre">{s.code}</span>
                    {isActive && <span className="ml-auto text-xs text-primary font-semibold">◀ active</span>}
                  </div>
                );
              })}
            </div>

            {/* Illustrative Simulated Memory & stdout */}
            <div className="md:col-span-6 space-y-3">
              {/* Annotation Description */}
              <div className="p-3.5 rounded-sm bg-background border border-line space-y-1">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary block">
                  Action at Step {previewStep + 1}
                </span>
                <p className="text-xs text-text leading-relaxed font-sans">
                  {previewSteps[previewStep].desc}
                </p>
              </div>

              {/* Memory Grid */}
              <div className="p-3.5 rounded-sm bg-background border border-line space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-muted">
                  <span className="uppercase font-bold text-correct flex items-center gap-1">
                    <Cpu className="w-3.5 h-3.5" />
                    Illustrative RAM Model
                  </span>
                  <span>Platform-dependent</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  {/* Cell a */}
                  <div className={`p-2.5 rounded-sm border text-center font-mono transition-all ${
                    previewStep === 0 || previewStep === 2
                      ? 'bg-correct/10 border-correct/50 shadow-sm'
                      : 'bg-surface border-line'
                  }`}>
                    <div className="text-xs text-muted">0x1000 • int a</div>
                    <div className="text-lg font-black text-text mt-1">
                      {previewSteps[previewStep].memA}
                    </div>
                  </div>

                  {/* Cell ptr */}
                  <div className={`p-2.5 rounded-sm border text-center font-mono transition-all ${
                    previewStep >= 1
                      ? 'bg-brand/10 border-brand/50 shadow-sm'
                      : 'bg-surface border-line opacity-50'
                  }`}>
                    <div className="text-xs text-muted">0x1004 • int* ptr</div>
                    <div className="text-sm font-bold text-progress mt-2 truncate">
                      {previewSteps[previewStep].memPtr}
                    </div>
                  </div>
                </div>
              </div>

              {/* stdout Console */}
              <div className="p-3 rounded-sm bg-background border border-line font-mono text-xs">
                <div className="flex items-center gap-1.5 text-xs text-muted mb-1">
                  <Terminal className="w-3 h-3 text-primary" />
                  <span>stdout console:</span>
                </div>
                <div className="min-h-[18px] text-correct font-bold">
                  {previewSteps[previewStep].output ? (
                    <span>{previewSteps[previewStep].output}</span>
                  ) : (
                    <span className="text-muted font-normal italic">(Waiting for printf...)</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 7: FINAL CTA (Enter Syllabus World) */}
      {/* ================================================================= */}
      <section className="max-w-5xl mx-auto">
        <div className="p-6 sm:p-10 rounded-md bg-surface border border-line shadow-xl text-center space-y-6 relative overflow-hidden">
          <div className="w-14 h-14 rounded-sm bg-primary/10 border border-primary/30 flex items-center justify-center text-primary mx-auto">
            <Compass className="w-7 h-7" />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-black text-text font-display">
              Ready to Master the Entire Syllabus?
            </h2>
            <p className="text-xs sm:text-sm text-muted leading-relaxed font-sans">
              Enter the full syllabus world to navigate all five theory units, practical laboratory experiments, downloadable revision notes, and exam coverage matrices.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => {
                soundManager.playClick();
                onNavigate('theory', 'practice');
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-md bg-primary hover:bg-primary/90 text-background font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4 text-background" />
              <span>THEORY PLATFORM</span>
              <ArrowRight className="w-4 h-4 text-background" />
            </button>

            <button
              onClick={() => {
                soundManager.playClick();
                onNavigate('laboratory', 'practice');
              }}
              className="w-full sm:w-auto px-6 py-4 rounded-md bg-surface hover:bg-surface/80 border border-line text-text font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <FlaskConical className="w-4 h-4 text-correct" />
              <span>LABORATORY ARENA</span>
            </button>

            <button
              onClick={() => {
                soundManager.playClick();
                onNavigate('notes');
              }}
              className="w-full sm:w-auto px-6 py-4 rounded-md bg-surface hover:bg-surface/80 border border-line text-text font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-brand" />
              <span>REVISION LIBRARY</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
