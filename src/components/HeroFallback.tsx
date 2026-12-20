import {
  FileText,
  GraduationCap,
  IndianRupee,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

import { useLanguage } from '../context/LanguageContext';

/**
 * Lightweight CSS-animated emblem shown on low-end phones, Save-Data connections,
 * prefers-reduced-motion, or while the 3D scene chunk lazy-loads.
 */
export function HeroFallback() {
  const { lang } = useLanguage();
  return (
    <div
      className="relative mx-auto flex h-72 w-full max-w-md items-center justify-center sm:h-80 md:h-96"
      aria-hidden="true"
    >
      {/* Ambient glows */}
      <div className="animate-pulse-glow absolute h-52 w-52 rounded-full bg-saffron-500/25 blur-3xl" />
      <div className="animate-pulse-glow absolute -left-2 top-8 h-40 w-40 rounded-full bg-navy-400/30 blur-3xl" />

      {/* Dashed orbital rings */}
      <div className="absolute h-64 w-64 rounded-full border border-white/15 sm:h-72 sm:w-72" />
      <div className="absolute h-48 w-48 rounded-full border border-dashed border-saffron-300/35 sm:h-56 sm:w-56" />

      {/* Central emblem */}
      <div className="relative z-10 rounded-3xl border border-saffron-300/50 bg-navy-900/90 px-6 py-5 text-center shadow-2xl backdrop-blur-sm sm:px-8">
        <div className="mx-auto mb-2.5 h-1.5 w-16 rounded-full bg-saffron-400" />
        <p className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
          {lang === 'kn' ? siteConfig.brandNameKn : siteConfig.brandName}
        </p>
        <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-widest text-saffron-200">
          {lang === 'kn' ? 'ಡಿಜಿಟಲ್ ಸೇವಾ • ಮಂದಕನಳ್ಳಿ' : 'Digital Seva • Mandaknalli'}
        </p>
        <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-sevaGreen-400" />
      </div>

      {/* Orbiting CSS-animated icon badges */}
      <div className="animate-float-slow absolute left-4 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/95 text-navy-700 shadow-lg">
        <FileText className="h-6 w-6" />
      </div>
      <div className="animate-float-reverse absolute right-4 top-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-saffron-200 bg-saffron-400 text-navy-950 shadow-lg">
        <IndianRupee className="h-6 w-6" />
      </div>
      <div className="animate-float-reverse absolute bottom-8 left-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-navy-700 text-white shadow-lg">
        <GraduationCap className="h-6 w-6" />
      </div>
      <div className="animate-float-slow absolute bottom-6 right-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-sevaGreen-200 bg-sevaGreen-500 text-white shadow-lg">
        <ShieldCheck className="h-6 w-6" />
      </div>
      <div className="animate-float-slow absolute -top-1 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-xl border border-white/20 bg-sky-500 text-white shadow-md">
        <Smartphone className="h-5 w-5" />
      </div>
    </div>
  );
}
