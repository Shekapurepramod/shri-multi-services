import { FileCheck2, FolderOpen, KeyRound, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

/**
 * Lightweight CSS-animated archival cabinet fallback shown on low-end phones,
 * Save-Data/2G connections, prefers-reduced-motion, or while WebGL lazy-loads.
 */
export function HeroFallback() {
  const { lang } = useLanguage();

  const drawers = [
    { code: 'DIR-01', label: lang === 'kn' ? 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು' : 'GOVT SCHEMES', accent: 'bg-cyber-500' },
    { code: 'DIR-02', label: lang === 'kn' ? 'SSP & ಫಾರ್ಮ್' : 'SSP & FORMS', accent: 'bg-cyber-400' },
    { code: 'DIR-03', label: lang === 'kn' ? 'AePS & ದಾಖಲೆ' : 'AePS & DOCS', accent: 'bg-saffron-500' },
  ];

  return (
    <div
      className="relative mx-auto flex h-80 w-full max-w-md items-center justify-center sm:h-96"
      aria-hidden="true"
    >
      {/* Emerald radial aura */}
      <div className="animate-pulse-glow absolute h-56 w-56 rounded-full bg-cyber-500/25 blur-3xl" />

      {/* Precision circular orbital ring */}
      <div className="absolute h-72 w-72 rounded-full border border-cyber-500/25 sm:h-80 sm:w-80" />

      {/* Stylized CSS archive cabinet */}
      <div className="relative z-10 w-64 rounded-3xl border border-archive-600/80 bg-archive-900/95 p-4 shadow-2xl sm:w-72">
        <div className="mb-3 flex items-center justify-between border-b border-archive-700 pb-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-cyber-300">
            <span className="h-2 w-2 rounded-full bg-cyber-500 shadow-[0_0_8px_#11A414]" />
            ARCHIVE.ACTIVE
          </span>
          <span className="font-mono text-[10px] text-archive-300">585226</span>
        </div>

        <p className="text-center text-base font-extrabold tracking-tight text-white">
          {lang === 'kn' ? siteConfig.brandNameKn : siteConfig.brandName}
        </p>

        <div className="mt-3.5 space-y-2.5">
          {drawers.map((d, i) => (
            <div
              key={d.code}
              style={{ animationDelay: `${i * 0.9}s` }}
              className="animate-drawer-slide flex items-center justify-between rounded-xl border border-archive-600 bg-archive-850 px-3 py-2.5"
            >
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${d.accent}`} />
                <span className="font-mono text-[10px] text-archive-300">{d.code}</span>
              </div>
              <span className="text-xs font-bold text-archive-50">{d.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating corner icons */}
      <div className="animate-float-slow absolute left-2 top-8 flex h-11 w-11 items-center justify-center rounded-2xl border border-cyber-500/40 bg-archive-900 text-cyber-400 shadow-lg">
        <KeyRound className="h-5 w-5" />
      </div>
      <div className="animate-float-reverse absolute right-2 top-12 flex h-11 w-11 items-center justify-center rounded-2xl border border-saffron-400/40 bg-archive-900 text-saffron-400 shadow-lg">
        <FolderOpen className="h-5 w-5" />
      </div>
      <div className="animate-float-reverse absolute bottom-8 left-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-cyber-500/40 bg-archive-900 text-cyber-400 shadow-lg">
        <FileCheck2 className="h-5 w-5" />
      </div>
      <div className="animate-float-slow absolute bottom-6 right-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-cyber-400/50 bg-cyber-700 text-white shadow-lg">
        <ShieldCheck className="h-5 w-5" />
      </div>
    </div>
  );
}
