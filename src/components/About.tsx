import { Building2, HeartHandshake, MapPin, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../config/siteConfig';
import { services } from '../data/services';
import { schemes } from '../data/schemes';
import { galleryItems } from '../data/gallery';
import {
  AnimatedMetric,
  ArchiveDrawerReveal,
  MagneticTiltCard,
} from './motion/ArchiveMotion';

const pillarIcons = [HeartHandshake, MapPin, Building2];

export function About() {
  const { lang, t } = useLanguage();

  const metrics = [
    { value: services.length, label: lang === 'kn' ? 'ಪ್ರಮುಖ ಸೇವೆಗಳು' : 'Core Services', code: 'M-01' },
    { value: schemes.length, label: lang === 'kn' ? 'ಸಕ್ರಿಯ ಯೋಜನೆಗಳು' : 'Verified Schemes', code: 'M-02' },
    { value: galleryItems.length, label: lang === 'kn' ? 'ಸಮುದಾಯ ಚಿತ್ರಗಳು' : 'Activity Photos', code: 'M-03' },
    { value: 2, label: lang === 'kn' ? 'ಭಾಷೆಗಳು (EN/KN)' : 'Languages', code: 'M-04' },
  ];

  return (
    <section id="about" className="section-padding relative bg-archive-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Story column */}
          <ArchiveDrawerReveal direction="left" className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyber-500/30 bg-cyber-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyber-700">
              <span className="h-1.5 w-1.5 rounded-full bg-cyber-500" />
              {t.about.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-archive-950 sm:text-4xl">
              {t.about.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              {t.about.story1}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              {t.about.story2}
            </p>

            {/* Count-up archival telemetry strip */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {metrics.map((m) => (
                <div
                  key={m.code}
                  className="corner-marks rounded-2xl border border-archive-600/15 bg-white p-3.5 shadow-card"
                >
                  <p className="font-mono text-[10px] font-bold text-cyber-700">
                    [{m.code}]
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-archive-950">
                    <AnimatedMetric value={m.value} />
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-archive-500">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-2xl bg-archive-950 px-4 py-2.5 text-sm font-bold text-white shadow-sm">
                <Building2 className="h-4 w-4 text-cyber-400" />
                <span>{t.about.operatedBadge}</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-2xl border border-saffron-200 bg-saffron-50 px-4 py-2.5 text-sm font-semibold text-saffron-900">
                <MapPin className="h-4 w-4 text-saffron-600" />
                <span>
                  {lang === 'kn' ? 'ಮಂದಕನಳ್ಳಿ, ಬೀದರ್ – 585226' : 'Mandaknalli, Bidar – 585226'}
                </span>
              </span>
            </div>

            <p className="mt-5 flex items-center gap-2 text-xs font-medium text-archive-500">
              <ShieldAlert className="h-4 w-4 shrink-0 text-archive-400" />
              <span>{t.about.note}</span>
            </p>
          </ArchiveDrawerReveal>

          {/* Pillars column */}
          <div className="grid grid-cols-1 gap-4 lg:col-span-5">
            {t.about.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] ?? HeartHandshake;
              const badgeClass =
                idx === 0
                  ? 'bg-cyber-50 text-cyber-700 ring-1 ring-cyber-500/25'
                  : idx === 1
                    ? 'bg-saffron-100 text-saffron-700 ring-1 ring-saffron-300/60'
                    : 'bg-archive-950 text-cyber-400';

              return (
                <ArchiveDrawerReveal key={pillar.title} direction="right" delay={idx * 0.08}>
                  <MagneticTiltCard className="card-surface rounded-2xl p-5 transition-shadow hover:shadow-lift">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${badgeClass}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] font-bold text-cyber-700">
                          [0{idx + 1}]
                        </span>
                        <h3 className="text-lg font-bold text-archive-950">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  </MagneticTiltCard>
                </ArchiveDrawerReveal>
              );
            })}
            <p className="px-1 font-mono text-[11px] text-archive-500">
              {siteConfig.brandName} ({siteConfig.alternateName}) •{' '}
              {lang === 'kn' ? siteConfig.operatorNameKn : siteConfig.operatorName}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
