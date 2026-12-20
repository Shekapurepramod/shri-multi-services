import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  CheckCircle2,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useDeviceCapability } from '../hooks/useDeviceCapability';
import { HeroFallback } from './HeroFallback';

const LazyHero3DScene = lazy(() => import('./Hero3DScene'));

export function Hero() {
  const { lang, t } = useLanguage();
  const { useLiteMode, prefersReducedMotion } = useDeviceCapability();
  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [isInView, setIsInView] = useState(true);
  const [mounted3D, setMounted3D] = useState(false);

  // Defer WebGL mount until after initial paint so LCP/mobile score stays high
  useEffect(() => {
    if (useLiteMode) return;
    const id = window.setTimeout(() => setMounted3D(true), 250);
    return () => window.clearTimeout(id);
  }, [useLiteMode]);

  // Pause Three.js rendering when Hero scrolls off-screen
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
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current.x = nx;
    pointerRef.current.y = ny;
  };

  const whatsappMessage =
    lang === 'kn'
      ? 'ನಮಸ್ಕಾರ, ನನಗೆ ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್ (ಮಂದಕನಳ್ಳಿ) ಸೇವೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.'
      : 'Hi Shri Multi-Services, I would like information about your services in Mandaknalli.';

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="bg-hero-mesh relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-24 text-white md:pb-20 md:pt-28"
    >
      {/* Subtle bottom curved divider */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f8faff] via-[#f8faff]/20 to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left copy column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="text-center lg:col-span-6 lg:text-left"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-saffron-300/40 bg-white/10 px-4 py-1.5 text-xs font-semibold text-saffron-100 backdrop-blur-sm sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-saffron-300" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-[3.35rem]">
            {t.hero.headline}
          </h1>

          <p className="mt-2.5 text-sm font-medium text-saffron-200 sm:text-base">
            {t.hero.subheadline}
          </p>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-blue-100 sm:text-lg lg:mx-0">
            {t.hero.tagline}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center lg:justify-start">
            <a
              href="#inquiry"
              id="hero-cta-inquiry"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-saffron-500 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-saffron-900/30 transition hover:-translate-y-0.5 hover:bg-saffron-400 active:translate-y-0"
            >
              <Send className="h-5 w-5" />
              <span>{t.hero.ctaInquiry}</span>
            </a>
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-cta-whatsapp"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl border border-sevaGreen-300/60 bg-sevaGreen-600/95 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-navy-950/30 transition hover:-translate-y-0.5 hover:bg-sevaGreen-500 active:translate-y-0"
            >
              <MessageCircle className="h-5 w-5" />
              <span>{t.hero.ctaWhatsapp}</span>
            </a>
          </div>

          {/* Trust points */}
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-sm font-medium text-blue-100 lg:justify-start">
            {t.hero.trustItems.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sevaGreen-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right 3D visual column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: 'easeOut' }}
          className="relative flex min-h-[300px] items-center justify-center sm:min-h-[360px] lg:col-span-6 lg:min-h-[460px]"
        >
          {!useLiteMode && mounted3D ? (
            <div className="h-[320px] w-full sm:h-[380px] lg:h-[460px]">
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

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-blue-200 transition hover:text-white md:flex"
      >
        <span>{t.hero.scrollHint}</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
