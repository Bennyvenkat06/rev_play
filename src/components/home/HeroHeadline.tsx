import React, { useState, useEffect, useRef } from 'react';

interface HeroHeadlineProps {
  isIntroActive?: boolean;
}

const LINE_1 = 'Think in Code.';
const LINE_2 = 'Play the Logic.';

// Module-level persistent flag across tab navigation / unmounts
// Once the headline has initiated or typed on initial entry, subsequent visits to Home
// display the completed headline immediately without delay or blank state.
let hasTypedHeadlineOnce = false;

export const HeroHeadline: React.FC<HeroHeadlineProps> = ({ isIntroActive = false }) => {
  // Check user preference for reduced motion
  const prefersReducedMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // If reduced motion is requested OR if headline was already typed previously, show complete headline immediately
  const shouldShowInstant = prefersReducedMotion || hasTypedHeadlineOnce;

  const [displayedLine1, setDisplayedLine1] = useState<string>(shouldShowInstant ? LINE_1 : '');
  const [displayedLine2, setDisplayedLine2] = useState<string>(shouldShowInstant ? LINE_2 : '');
  const [activeLine, setActiveLine] = useState<1 | 2 | 'done'>(shouldShowInstant ? 'done' : 1);
  const [showCaret, setShowCaret] = useState<boolean>(!shouldShowInstant);

  const hasStartedRef = useRef<boolean>(shouldShowInstant);

  useEffect(() => {
    if (prefersReducedMotion || hasTypedHeadlineOnce) {
      setDisplayedLine1(LINE_1);
      setDisplayedLine2(LINE_2);
      setActiveLine('done');
      setShowCaret(false);
      return;
    }

    // Wait until intro is dismissed/skipped
    if (isIntroActive) {
      return;
    }

    // Prevent restarting typing animation repeatedly during a single uninterrupted mount
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;

    let timeoutId: NodeJS.Timeout;

    // Small initial breath before typing begins
    timeoutId = setTimeout(() => {
      let idx1 = 0;
      setActiveLine(1);

      const typeLine1 = () => {
        if (idx1 < LINE_1.length) {
          idx1++;
          setDisplayedLine1(LINE_1.slice(0, idx1));
          timeoutId = setTimeout(typeLine1, 45 + Math.random() * 25);
        } else {
          // Pause between Line 1 and Line 2
          timeoutId = setTimeout(() => {
            let idx2 = 0;
            setActiveLine(2);

            const typeLine2 = () => {
              if (idx2 < LINE_2.length) {
                idx2++;
                setDisplayedLine2(LINE_2.slice(0, idx2));
                timeoutId = setTimeout(typeLine2, 50 + Math.random() * 30);
              } else {
                // Completed: Blink caret a few times then settle
                timeoutId = setTimeout(() => {
                  setActiveLine('done');
                  setShowCaret(false);
                  hasTypedHeadlineOnce = true;
                }, 1200);
              }
            };

            typeLine2();
          }, 320);
        }
      };

      typeLine1();
    }, 200);

    return () => {
      clearTimeout(timeoutId);
      // Mark as typed once unmounted so returning to Home is always instantaneous and visible
      hasTypedHeadlineOnce = true;
    };
  }, [isIntroActive, prefersReducedMotion]);

  return (
    <div 
      className="space-y-4 min-h-[5.5rem] sm:min-h-[7.5rem] lg:min-h-[9.5rem]"
      data-testid="hero-headline-container"
    >
      <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black font-display tracking-tight leading-[1.08]">
        {/* Line 1: Think in Code. */}
        <span className="text-text block">
          {displayedLine1}
          {activeLine === 1 && showCaret && (
            <span 
              className="inline-block w-[3px] sm:w-[4px] h-[0.82em] bg-primary align-middle ml-1 rounded-sm animate-pulse"
              data-testid="typing-caret-line1"
              aria-hidden="true"
            />
          )}
        </span>

        {/* Line 2: Play the Logic. with cyan/brand gradient styling */}
        <span className="block mt-1">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-brand">
            {displayedLine2}
          </span>
          {activeLine === 2 && showCaret && (
            <span 
              className="inline-block w-[3px] sm:w-[4px] h-[0.82em] bg-brand align-middle ml-1 rounded-sm animate-pulse"
              data-testid="typing-caret-line2"
              aria-hidden="true"
            />
          )}
        </span>
      </h1>
    </div>
  );
};

