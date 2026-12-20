import { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  opacity: number;
  kind: 'petal' | 'spark';
  color: string;
}

interface Confetti {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  alpha: number;
  shape: 'rect' | 'circle' | 'heart';
}

interface AmbientCanvasProps {
  burstKey: number;
  sparkleCursor: boolean;
}

const PETAL_COLORS = ['#fda4af', '#fb7185', '#f9a8d4', '#fde68a', '#fecdd3'];
const CONFETTI_COLORS = ['#f43f7e', '#fb7185', '#fbbf24', '#fda4af', '#fff1f5', '#ec4899'];

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(x, y + topCurveHeight);
  ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
  ctx.bezierCurveTo(x - size / 2, y + (size + topCurveHeight) / 2, x, y + (size + topCurveHeight) / 1.4, x, y + size);
  ctx.bezierCurveTo(x, y + (size + topCurveHeight) / 1.4, x + size / 2, y + (size + topCurveHeight) / 2, x + size / 2, y + topCurveHeight);
  ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
  ctx.closePath();
  ctx.fill();
}

export function AmbientCanvas({ burstKey, sparkleCursor }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const confettiRef = useRef<Confetti[]>([]);
  const petalsRef = useRef<Petal[]>([]);
  const trailRef = useRef<Confetti[]>([]);
  const prevBurstRef = useRef(burstKey);

  useEffect(() => {
    if (burstKey === prevBurstRef.current) return;
    prevBurstRef.current = burstKey;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const origins = [
      { x: width * 0.25, y: height * 0.32 },
      { x: width * 0.5, y: height * 0.28 },
      { x: width * 0.75, y: height * 0.32 },
    ];
    for (const origin of origins) {
      for (let i = 0; i < 42; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 8.5;
        confettiRef.current.push({
          x: origin.x,
          y: origin.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 4.5,
          size: 6 + Math.random() * 8,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.22,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          alpha: 1,
          shape: i % 4 === 0 ? 'heart' : i % 3 === 0 ? 'circle' : 'rect',
        });
      }
    }
  }, [burstKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Seed ambient floating petals
    const count = prefersReduced ? 8 : 24;
    petalsRef.current = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: 0.28 + Math.random() * 0.55,
      size: i % 3 === 0 ? 3 + Math.random() * 2.5 : 5 + Math.random() * 6,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.025,
      opacity: 0.16 + Math.random() * 0.34,
      kind: i % 3 === 0 ? 'spark' : 'petal',
      color: PETAL_COLORS[i % PETAL_COLORS.length],
    }));

    let lastSpawn = 0;
    const handleMove = (e: MouseEvent) => {
      if (!sparkleCursor || prefersReduced) return;
      const now = performance.now();
      if (now - lastSpawn < 32) return;
      lastSpawn = now;
      trailRef.current.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -0.6 - Math.random() * 1.2,
        size: 5 + Math.random() * 5,
        rotation: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.12,
        color: CONFETTI_COLORS[Math.floor(Math.random() * 4)],
        alpha: 0.85,
        shape: Math.random() > 0.4 ? 'heart' : 'circle',
      });
      if (trailRef.current.length > 48) {
        trailRef.current.shift();
      }
    };
    window.addEventListener('mousemove', handleMove, { passive: true });

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Ambient petals & soft glowing sparks
      for (const p of petalsRef.current) {
        if (!prefersReduced) {
          p.x += p.vx + Math.sin(p.y * 0.012) * 0.28;
          p.y += p.vy;
          p.rotation += p.vRot;
          if (p.y > canvas.height + 20) {
            p.y = -20;
            p.x = Math.random() * canvas.width;
          }
          if (p.x > canvas.width + 20) p.x = -20;
          if (p.x < -20) p.x = canvas.width + 20;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        if (p.kind === 'spark') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.7, p.size * 0.4, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Cursor sparkle trail
      trailRef.current = trailRef.current.filter((t) => t.alpha > 0.03);
      for (const t of trailRef.current) {
        t.x += t.vx;
        t.y += t.vy;
        t.rotation += t.vRot;
        t.alpha *= 0.94;
        ctx.save();
        ctx.translate(t.x, t.y);
        ctx.rotate(t.rotation);
        ctx.globalAlpha = t.alpha;
        ctx.fillStyle = t.color;
        if (t.shape === 'heart') {
          drawHeart(ctx, 0, -t.size / 2, t.size);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, t.size * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Celebration confetti burst
      confettiRef.current = confettiRef.current.filter((c) => c.alpha > 0.02 && c.y < canvas.height + 60);
      for (const c of confettiRef.current) {
        c.vy += 0.16;
        c.vx *= 0.99;
        c.x += c.vx;
        c.y += c.vy;
        c.rotation += c.vRot;
        c.alpha *= 0.991;
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rotation);
        ctx.globalAlpha = c.alpha;
        ctx.fillStyle = c.color;
        if (c.shape === 'heart') {
          drawHeart(ctx, 0, -c.size / 2, c.size);
        } else if (c.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, c.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size * 0.55);
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
    };
  }, [sparkleCursor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
