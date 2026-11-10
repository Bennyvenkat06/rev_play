import React, { useRef, useEffect } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  alpha: number;
  phase: number;
  phaseSpeed: number;
  tier: 1 | 2 | 3; // 1 = background dust, 2 = midground constellation, 3 = foreground focal spark
  colorBase: string;
}

interface SparkleTrail {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface HeroBackgroundProps {
  pointerPosRef: React.MutableRefObject<{
    x: number;
    y: number;
    active: boolean;
    moved: boolean;
  }>;
}

export const HeroBackground: React.FC<HeroBackgroundProps> = ({ pointerPosRef }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    let particleCount = 180;
    let connectionDistance = 105;
    let cursorInfluenceRadius = 220;
    let maxSparkles = 28;

    const particles: Particle[] = [];
    const sparkles: SparkleTrail[] = [];

    // Smooth cursor interpolation state with velocity
    const cursor = {
      currentX: -2000,
      currentY: -2000,
      targetX: -2000,
      targetY: -2000,
      active: false
    };

    // Brand color palette mapped from tokens
    const colorPalette = {
      primary: '76, 132, 255',    // Action Cyan / Blue (#4C84FF)
      progress: '84, 224, 226',   // High-energy Cyan (#54E0E2)
      brand: '155, 109, 255',     // Brand / XP Violet (#9B6DFF)
      starlight: '244, 246, 252'  // Soft White (#F4F6FC)
    };

    const colorKeys = [colorPalette.primary, colorPalette.progress, colorPalette.brand, colorPalette.starlight];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      // Device-specific density and scale optimization
      if (width < 640) {
        // Mobile (360px - 640px): optimized vertical spread, lightweight
        particleCount = 75;
        connectionDistance = 68;
        cursorInfluenceRadius = 140;
        maxSparkles = 14;
      } else if (width < 1024) {
        // Tablet / Small Laptop: balanced distribution
        particleCount = 120;
        connectionDistance = 88;
        cursorInfluenceRadius = 180;
        maxSparkles = 20;
      } else if (width < 1440) {
        // Desktop / Laptop: expansive coverage
        particleCount = 175;
        connectionDistance = 105;
        cursorInfluenceRadius = 220;
        maxSparkles = 28;
      } else {
        // Large Ultra-wide Displays: maximum immersion across edges
        particleCount = 220;
        connectionDistance = 120;
        cursorInfluenceRadius = 250;
        maxSparkles = 36;
      }

      // Populate multi-tier spatial particle field across complete width & height
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        // Distribute 40% Tier 1 (deep background), 45% Tier 2 (midground constellation), 15% Tier 3 (foreground sparks)
        const randTier = Math.random();
        const tier: 1 | 2 | 3 = randTier < 0.40 ? 1 : randTier < 0.85 ? 2 : 3;

        let radius: number;
        let baseAlpha: number;
        let speed: number;

        if (tier === 1) {
          radius = 0.8 + Math.random() * 0.8;
          baseAlpha = 0.15 + Math.random() * 0.25;
          speed = 0.15 + Math.random() * 0.20;
        } else if (tier === 2) {
          radius = 1.8 + Math.random() * 1.4;
          baseAlpha = 0.35 + Math.random() * 0.35;
          speed = 0.25 + Math.random() * 0.35;
        } else {
          radius = 3.2 + Math.random() * 2.0;
          baseAlpha = 0.60 + Math.random() * 0.35;
          speed = 0.35 + Math.random() * 0.40;
        }

        const angle = Math.random() * Math.PI * 2;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius,
          baseAlpha,
          alpha: baseAlpha,
          phase: Math.random() * Math.PI * 2,
          phaseSpeed: 0.02 + Math.random() * 0.035,
          tier,
          colorBase: colorKeys[Math.floor(Math.random() * colorKeys.length)]
        });
      }
    };

    // Reduced motion fallback: single calm static rendering with zero animation frame loops
    const drawStaticField = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.colorBase}, 0.45)`;
        ctx.fill();
      });
      ctx.restore();
    };

    resize();
    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) {
        drawStaticField();
      }
    });
    resizeObserver.observe(canvas);

    if (prefersReducedMotion) {
      drawStaticField();
      return () => resizeObserver.disconnect();
    }

    let rafId: number;
    let lastSpawnTime = 0;

    const render = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.scale(dpr, dpr);

      const pPos = pointerPosRef.current;
      cursor.active = pPos.active;

      if (cursor.active) {
        cursor.targetX = pPos.x;
        cursor.targetY = pPos.y;

        if (cursor.currentX < -1000) {
          cursor.currentX = cursor.targetX;
          cursor.currentY = cursor.targetY;
        } else {
          // Fluid trailing spring interpolation
          cursor.currentX += (cursor.targetX - cursor.currentX) * 0.14;
          cursor.currentY += (cursor.targetY - cursor.currentY) * 0.14;
        }

        // Luminous pointer gravitational presence aura
        const glowRadius = cursorInfluenceRadius * 0.95;
        const auraGradient = ctx.createRadialGradient(
          cursor.currentX, cursor.currentY, 0,
          cursor.currentX, cursor.currentY, glowRadius
        );
        auraGradient.addColorStop(0, 'rgba(76, 132, 255, 0.18)');
        auraGradient.addColorStop(0.35, 'rgba(155, 109, 255, 0.08)');
        auraGradient.addColorStop(0.75, 'rgba(84, 224, 226, 0.03)');
        auraGradient.addColorStop(1, 'rgba(7, 10, 18, 0)');

        ctx.fillStyle = auraGradient;
        ctx.beginPath();
        ctx.arc(cursor.currentX, cursor.currentY, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Spawn dynamic particle trail while moving
        if (pPos.moved && time - lastSpawnTime > 35 && sparkles.length < maxSparkles) {
          lastSpawnTime = time;
          pPos.moved = false;
          sparkles.push({
            x: cursor.currentX + (Math.random() - 0.5) * 24,
            y: cursor.currentY + (Math.random() - 0.5) * 24,
            vx: (Math.random() - 0.5) * 1.2,
            vy: (Math.random() - 0.5) * 1.2,
            life: 1.0,
            maxLife: 26 + Math.random() * 18,
            size: 1.6 + Math.random() * 2.2,
            color: colorKeys[Math.floor(Math.random() * colorKeys.length)]
          });
        }
      } else {
        // Smoothly glide cursor coordinates offscreen
        cursor.currentX += (-2000 - cursor.currentX) * 0.08;
        cursor.currentY += (-2000 - cursor.currentY) * 0.08;
      }

      // 1. UPDATE ALL PARTICLES WITH PARALLAX & GRAVITY DEFLECTION
      const infRadiusSq = cursorInfluenceRadius * cursorInfluenceRadius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Ambient floating drift
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.phaseSpeed;

        // Wrap boundaries seamlessly with buffer
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        // Cursor anti-gravity physics (deflects with inertia)
        if (cursor.active) {
          const dx = p.x - cursor.currentX;
          const dy = p.y - cursor.currentY;
          const distSq = dx * dx + dy * dy;

          if (distSq < infRadiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / cursorInfluenceRadius);
            // Tier 3 repels strongest, Tier 1 is subtle background
            const pushFactor = p.tier === 3 ? 5.2 : p.tier === 2 ? 3.6 : 1.4;
            p.x += (dx / dist) * force * pushFactor;
            p.y += (dy / dist) * force * pushFactor;
          }
        }

        // Sinusoidal twinkling
        const twinkle = Math.sin(p.phase) * (p.tier === 3 ? 0.32 : 0.20);
        p.alpha = Math.max(0.08, Math.min(0.95, p.baseAlpha + twinkle));
      }

      // 2. DRAW CONSTELLATION WEB LINKS (Connecting Tier 2 & Tier 3 Midground Nodes)
      const connDistSq = connectionDistance * connectionDistance;
      ctx.lineWidth = 0.85;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        if (p1.tier === 1) continue; // Skip deep background dust from web lines for clarity

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          if (p2.tier === 1) continue;

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < connDistSq) {
            const dist = Math.sqrt(distSq);
            const lineAlpha = (1 - dist / connectionDistance) * 0.22 * Math.min(p1.alpha, p2.alpha);
            if (lineAlpha > 0.01) {
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(${colorPalette.primary}, ${lineAlpha.toFixed(3)})`;
              ctx.stroke();
            }
          }
        }
      }

      // 3. DRAW PARTICLES (By depth tier for clean layering)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        if (p.tier === 3) {
          // Foreground glowing nodes have soft micro-halo
          const glowGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.5);
          glowGrad.addColorStop(0, `rgba(${p.colorBase}, ${p.alpha.toFixed(2)})`);
          glowGrad.addColorStop(1, `rgba(${p.colorBase}, 0)`);
          ctx.fillStyle = glowGrad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.colorBase}, ${p.alpha.toFixed(2)})`;
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${p.colorBase}, ${p.alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      // 4. DRAW POINTER SPARKLE TRAILS (4-point diamond sparkles)
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= 1 / sp.maxLife;

        if (sp.life <= 0) {
          sparkles.splice(i, 1);
          continue;
        }

        const spAlpha = Math.max(0, sp.life);
        ctx.save();
        ctx.translate(sp.x, sp.y);

        // 4-point micro diamond sparkle
        ctx.beginPath();
        const s = sp.size * (0.6 + sp.life * 0.5);
        ctx.moveTo(0, -s * 2.4);
        ctx.lineTo(s * 0.65, 0);
        ctx.lineTo(0, s * 2.4);
        ctx.lineTo(-s * 0.65, 0);
        ctx.closePath();
        ctx.fillStyle = `rgba(${sp.color}, ${spAlpha.toFixed(2)})`;
        ctx.fill();

        ctx.restore();
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [pointerPosRef]);

  return (
    <div 
      className="absolute inset-0 pointer-events-none overflow-hidden z-0" 
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        data-testid="hero-particle-canvas"
        className="w-full h-full block"
      />
    </div>
  );
};
