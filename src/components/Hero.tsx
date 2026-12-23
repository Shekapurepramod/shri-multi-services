import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  CheckCircle2,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useDeviceCapability } from '../hooks/useDeviceCapability';
import { HeroFallback } from './HeroFallback';
import { ARCHIVE_EASE, KineticStatusTicker } from './motion/ArchiveMotion';

const LazyHero3DScene = lazy(() => import('./Hero3DScene'));

export function Hero() {
  const { lang, t } = useLanguage();
  const { useLiteMode, prefersReducedMotion } = useDeviceCapability();
  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [isInView, setIsInView] = useState(true);
  const [mounted3D, setMounted3D] = useState(false);

  // Subtle scroll-linked parallax depth on the hero 3D visual
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  useEffect(() => {
    if (useLiteMode) return;
    const id = window.setTimeout(() => setMounted3D(true), 220);
    return () => window.clearTimeout(id);
  }, [useLiteMode]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (useLiteMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  const whatsappMessage =
    lang === 'kn'
      ? 'ನಮಸ್ಕಾರ, ನನಗೆ ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್ (ಮಂದಕನಳ್ಳಿ) ಸೇವೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.'
      : 'Hi Shri Multi-Services, I would like information about your services in Mandaknalli.';

  return (
    <>
      <section
        id="home"
        ref={sectionRef}
        onPointerMove={handlePointerMove}
        className="bg-hero-mesh relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-24 text-archive-50 md:pb-20 md:pt-28"
      >
        {/* Subtle vertical emerald scanline sweep across dark archival hero */}
        <div
          aria-hidden="true"
          className="archive-scanline pointer-events-none absolute inset-0 opacity-60"
        />

        {/* Delicate archival corner registration brackets */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-6 top-24 hidden h-8 w-8 border-l-2 border-t-2 border-cyber-500/40 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-6 hidden h-8 w-8 border-b-2 border-r-2 border-cyber-500/40 lg:block"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
          {/* Left editorial copy column */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: copyY }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: ARCHIVE_EASE }}
            className="text-center lg:col-span-6 lg:text-left"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyber-500/45 bg-cyber-700/20 px-4 py-1.5 text-xs font-semibold text-cyber-200 backdrop-blur-sm sm:text-sm">
              <ShieldCheck className="h-4 w-4 text-cyber-400" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-cyber-300">
                [LIVE]
              </span>
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-[3.4rem]">
              {t.hero.headline}
            </h1>

            <p className="mt-2.5 font-mono text-xs font-semibold tracking-wider text-archive-300 sm:text-sm">
              {t.hero.subheadline}
            </p>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-archive-100/90 sm:text-lg lg:mx-0">
              {t.hero.tagline}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center lg:justify-start">
              <motion.a
                href="#inquiry"
                id="hero-cta-inquiry"
                whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.015 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-cyber-500 px-7 py-3.5 text-base font-bold text-white shadow-[0_12px_32px_-8px_rgba(17,164,20,0.65)] transition hover:bg-cyber-400"
              >
                <Send className="h-5 w-5" />
                <span>{t.hero.ctaInquiry}</span>
              </motion.a>
              <motion.a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-cta-whatsapp"
                whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.015 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl border border-archive-500/70 bg-archive-850/80 px-7 py-3.5 text-base font-bold text-white backdrop-blur-sm transition hover:border-saffron-400 hover:bg-archive-800"
              >
                <MessageCircle className="h-5 w-5 text-saffron-400" />
                <span>{t.hero.ctaWhatsapp}</span>
              </motion.a>
            </div>

            {/* Trust points */}
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-sm font-medium text-archive-300 lg:justify-start">
              {t.hero.trustItems.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-cyber-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right 3D archive vault column */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: visualY }}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: ARCHIVE_EASE }}
            className="relative flex min-h-[340px] items-center justify-center sm:min-h-[400px] lg:col-span-6 lg:min-h-[490px]"
          >
            {!useLiteMode && mounted3D ? (
              <div className="h-[360px] w-full sm:h-[420px] lg:h-[490px]">
                <Suspense fallback={<HeroFallback />}>
                  <LazyHero3DScene active={isInView} pointerRef={pointerRef} lang={lang} />
                </Suspense>
              </div>
            ) : (
              <HeroFallback />
            )}

            {useLiteMode && (
              <span className="sr-only">{t.hero.liteModeBadge}</span>
            )}
          </motion.div>
        </div>

        {/* Scroll hint */}
        <a
          href="#about"
          className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[11px] font-semibold tracking-wider text-archive-300 transition hover:text-cyber-300 md:flex"
        >
          <span>{t.hero.scrollHint}</span>
          <ArrowDown className="h-4 w-4 animate-bounce text-cyber-400" />
        </a>
      </section>

      {/* Precision dark archival ticker strip */}
      <KineticStatusTicker lang={lang} />
    </>
  );
}
