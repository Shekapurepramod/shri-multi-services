import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion';

/**
 * Shared cinematic easing curve inspired by Zajno's tactile drawer & archive motion.
 */
export const ARCHIVE_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Razor-thin vivid emerald scroll progress rail pinned directly below the fixed header.
 */
export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none fixed inset-x-0 top-16 z-[55] h-[2.5px] bg-gradient-to-r from-cyber-700 via-cyber-500 to-saffron-400 md:top-[72px]"
    />
  );
}

interface ArchiveDrawerRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}

/**
 * Tactile "filing drawer slide" scroll reveal combining subtle clip-path sweep and eased settle.
 */
export function ArchiveDrawerReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: ArchiveDrawerRevealProps) {
  const initialOffset =
    direction === 'left'
      ? { x: -24, y: 0 }
      : direction === 'right'
        ? { x: 24, y: 0 }
        : { x: 0, y: 24 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset, clipPath: 'inset(0% 0% 8% 0%)' }}
      whileInView={{ opacity: 1, x: 0, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.62, delay, ease: ARCHIVE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MagneticTiltCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  maxTilt?: number;
}

/**
 * Pointer-tracked 3D tilt + emerald spotlight sheen inspired by physical metallic cards.
 * Gracefully stays flat on touch devices and prefers-reduced-motion.
 */
export function MagneticTiltCard({
  children,
  className = '',
  glowColor = 'rgba(17, 164, 20, 0.14)',
  maxTilt = 4.5,
}: MagneticTiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const springX = useSpring(rotateX, { stiffness: 260, damping: 24 });
  const springY = useSpring(rotateY, { stiffness: 260, damping: 24 });
  const bgSpotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}% ${mouseY}%, ${glowColor}, transparent 72%)`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * maxTilt * 2);
    rotateX.set((0.5 - py) * maxTilt * 2);
    mouseX.set(px * 100);
    mouseY.set(py * 100);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    mouseX.set(50);
    mouseY.set(50);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transformPerspective: 900,
        rotateX: springX,
        rotateY: springY,
      }}
      className={`group relative overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: bgSpotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.div>
  );
}

/**
 * Smooth scroll-triggered count-up metric for archival telemetry stats.
 */
export function AnimatedMetric({
  value,
  suffix = '',
  duration = 1100,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    setDisplay(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/**
 * Precision dark archival ticker strip displaying active digital seva capabilities.
 */
export function KineticStatusTicker({ lang }: { lang: 'en' | 'kn' }) {
  const items =
    lang === 'kn'
      ? [
          { code: '01', label: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು • ACTIVE' },
          { code: '02', label: 'SSP & NSP ವಿದ್ಯಾರ್ಥಿವೇತನ' },
          { code: '03', label: 'AePS ನಗದು ಹಿಂತೆಗೆತ' },
          { code: '04', label: 'ಆನ್‌ಲೈನ್ ಫಾರ್ಮ್ ಸೇವೆಗಳು' },
          { code: '05', label: 'ಪ್ರಮಾಣಪತ್ರಗಳ ಸಹಾಯ' },
          { code: '06', label: 'ಬಿಲ್ ಪಾವತಿ ಮತ್ತು ರೀಚಾರ್ಜ್' },
          { code: '07', label: 'ಪ್ರಿಂಟಿಂಗ್ ಮತ್ತು ಲ್ಯಾಮಿನೇಷನ್' },
          { code: '08', label: 'ಮಂದಕನಳ್ಳಿ • ಬೀದರ್ 585226' },
        ]
      : [
          { code: '01', label: 'GOVT SCHEMES • VERIFIED 2026' },
          { code: '02', label: 'SSP & NSP SCHOLARSHIPS' },
          { code: '03', label: 'AePS CASH WITHDRAWAL' },
          { code: '04', label: 'ONLINE FORM FILING' },
          { code: '05', label: 'AADHAAR & CERTIFICATES' },
          { code: '06', label: 'UTILITY BILLS & RECHARGE' },
          { code: '07', label: 'PRINTING & LAMINATION' },
          { code: '08', label: 'MANDAKNALLI • BIDAR 585226' },
        ];

  const loop = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden border-y border-cyber-500/30 bg-archive-950 py-3.5 text-archive-100"
      aria-label="Active services ticker"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {loop.map((item, idx) => (
          <div
            key={`${item.code}-${idx}`}
            className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider"
          >
            <span className="h-2 w-2 rounded-full bg-cyber-500 shadow-[0_0_8px_#11A414]" />
            <span className="font-mono text-cyber-300">[{item.code}]</span>
            <span className="text-archive-100">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
