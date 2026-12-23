import { BookOpen, Globe2, Handshake } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../config/siteConfig';
import defMilestoneImg from '../assets/gallery/shop-photo-img-20261216-wa0004.webp';
import { ArchiveDrawerReveal, MagneticTiltCard } from './motion/ArchiveMotion';

const highlightIcons = [BookOpen, Globe2, Handshake];

export function DefFoundation() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="foundation"
      className="section-padding relative overflow-hidden bg-archive-50"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Visual */}
          <ArchiveDrawerReveal direction="left" className="lg:col-span-5">
            <div className="corner-marks overflow-hidden rounded-3xl border border-archive-600/20 bg-white p-2.5 shadow-soft">
              <img
                src={defMilestoneImg}
                alt="Celebrating 25 years of Digital Empowerment Foundation (defindia.org)"
                loading="lazy"
                className="h-auto w-full rounded-2xl object-cover"
              />
              <p className="mt-2.5 px-2 pb-1 text-center font-mono text-[11px] font-semibold text-archive-500">
                {lang === 'kn'
                  ? 'ಡಿಜಿಟಲ್ ಎಂಪವರ್‌ಮೆಂಟ್ ಫೌಂಡೇಶನ್ (DEF) – defindia.org'
                  : 'Digital Empowerment Foundation (DEF) – defindia.org'}
              </p>
            </div>
          </ArchiveDrawerReveal>

          {/* Content */}
          <ArchiveDrawerReveal direction="right" className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyber-500/30 bg-cyber-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyber-700">
              <span className="h-1.5 w-1.5 rounded-full bg-cyber-500" />
              {t.foundation.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-archive-950 sm:text-4xl">
              {t.foundation.title}
            </h2>
            <p className="mt-3 text-base font-semibold text-saffron-700 sm:text-lg">
              {t.foundation.subtitle}
            </p>
            <p className="mt-5 text-base leading-relaxed text-slate-700">
              {t.foundation.body1}
            </p>
            <p className="mt-3.5 text-base leading-relaxed text-slate-700">
              {t.foundation.body2}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {t.foundation.highlights.map((item, idx) => {
                const Icon = highlightIcons[idx] ?? Handshake;
                return (
                  <MagneticTiltCard
                    key={item.title}
                    maxTilt={3.5}
                    className="card-surface rounded-2xl p-4 transition-shadow hover:shadow-cyber"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-archive-950 text-cyber-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-archive-950">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </MagneticTiltCard>
                );
              })}
            </div>

            {siteConfig.foundationRegNote && (
              <p className="mt-6 font-mono text-xs text-archive-500">
                <span className="font-semibold text-archive-800">
                  {t.foundation.regLabel}
                </span>{' '}
                {siteConfig.foundationRegNote}
              </p>
            )}
          </ArchiveDrawerReveal>
        </div>
      </div>
    </section>
  );
}
