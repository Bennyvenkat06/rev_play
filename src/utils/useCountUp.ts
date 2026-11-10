import { useState, useEffect } from 'react';

/**
 * Reusable numeric count-up hook with 60 FPS requestAnimationFrame animation.
 * Respects prefers-reduced-motion by rendering the target number instantaneously.
 * 
 * @param target The target number to count up to
 * @param duration Duration in milliseconds (default 380ms, well within 150-350ms rule)
 */
export function useCountUp(target: number, duration: number = 380): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = typeof window !== 'undefined' && 
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || duration <= 0 || target === 0) {
      setValue(target);
      return;
    }

    let startTime: number | null = null;
    let rafId: number;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Decelerating cubic easing curve for natural game counter deceleration
      const ease = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * ease));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return value;
}

