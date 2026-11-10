import React, { useState, useEffect, useRef } from 'react';
import { UserProgress } from '../../types/progress';
import { soundManager } from '../../utils/sound';
import { 
  Home,
  BookOpen, 
  FlaskConical, 
  FileText, 
  Trophy, 
  Volume2, 
  VolumeX, 
  Zap, 
  Menu, 
  X,
  Gamepad2
} from 'lucide-react';

export type NavViewMode = 'home' | 'theory' | 'laboratory' | 'notes' | 'progress';

// Backward compatibility alias for legacy view names if any
export type LegacyNavViewMode = 'home' | 'syllabus' | 'lab' | 'notes' | 'coverage';

interface NavbarProps {
  currentView: NavViewMode;
  onNavigate: (view: NavViewMode) => void;
  progress: UserProgress;
  onSoundToggle: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  progress,
  onSoundToggle
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      const scrollY = window.scrollY;
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalScroll > 0 ? Math.min(1, Math.max(0, scrollY / totalScroll)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
      rafId = null;
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  // Course codes live inside region/lab pages, not in main navigation
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'theory', label: 'Theory', icon: BookOpen },
    { id: 'laboratory', label: 'Laboratory', icon: FlaskConical },
    { id: 'notes', label: 'Revision Library', icon: FileText },
    { id: 'progress', label: 'Progress', icon: Trophy },
  ] as const;

  const handleNavClick = (view: NavViewMode) => {
    soundManager.playClick();
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-[10px] bg-surface/90 border-b border-line shadow-md shadow-black/30 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 sm:gap-2.5 text-left group transition-transform active:scale-98 shrink-0"
          title="Return to RevPlay Home"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-primary flex items-center justify-center text-background font-black shadow-md shrink-0">
            <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 text-background" />
          </div>
          <div>
            <div className="text-base sm:text-lg font-black tracking-wider text-text font-display uppercase group-hover:text-primary transition-colors leading-tight">
              REV<span className="text-primary">PLAY</span>
            </div>
            <div className="text-xs text-muted font-mono -mt-0.5 hidden sm:block">
              Interactive C Platform
            </div>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id as NavViewMode)}
                className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold btn-press ${
                  active
                    ? 'bg-primary/15 text-primary border border-primary/40 shadow-sm'
                    : 'text-muted hover:text-text hover:bg-surface/80 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 transition-transform duration-200 ${active ? 'text-primary scale-110' : 'text-muted'}`} />
                <span>{item.label}</span>
                {active && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-primary rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* User Stats & Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Level & XP Capsule */}
          <div className="flex items-center gap-1 sm:gap-2 bg-surface border border-line px-2 sm:px-3 py-1.5 rounded-xl font-mono text-xs shadow-inner">
            <div className="flex items-center gap-1 text-primary font-bold">
              <Trophy className="w-3.5 h-3.5 text-reward shrink-0" />
              <span>LVL {progress.level}</span>
            </div>
            <span className="text-line hidden sm:inline">|</span>
            <div className="hidden sm:flex items-center gap-1 text-brand font-semibold">
              <Zap className="w-3 h-3 text-brand" />
              <span>{progress.totalXp} XP</span>
            </div>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={onSoundToggle}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface border border-line hover:border-primary/50 text-muted hover:text-text btn-press shrink-0"
            title={progress.soundEnabled ? 'Mute SFX' : 'Enable SFX'}
            aria-label={progress.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          >
            {progress.soundEnabled ? <Volume2 className="w-4 h-4 text-primary" /> : <VolumeX className="w-4 h-4 text-muted" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-surface border border-line text-muted hover:text-text shrink-0 btn-press"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-primary" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Website-Wide 2px Scroll Progress Bar */}
      <div 
        className="absolute bottom-0 left-0 w-full h-[2px] bg-transparent pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div 
          ref={progressBarRef}
          data-testid="scroll-progress-indicator"
          className="w-full h-full bg-progress origin-left will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface/98 backdrop-blur-xl border-b border-line px-4 py-3 space-y-1 animate-in slide-in-from-top-2 duration-200">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id as NavViewMode)}
                className={`w-full min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold btn-press ${
                  active
                    ? 'bg-primary/15 text-primary border border-primary/40 shadow-sm'
                    : 'text-muted hover:bg-surface hover:text-text'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${active ? 'text-primary' : ''}`} />
                  <span>{item.label}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
