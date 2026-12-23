import {
  ArrowRight,
  FileText,
  GraduationCap,
  Landmark,
  Printer,
  ShieldCheck,
  Smartphone,
  Users,
  Wallet,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { services, type ServiceIconKey } from '../data/services';
import { ArchiveDrawerReveal, MagneticTiltCard } from './motion/ArchiveMotion';

const iconMap: Record<ServiceIconKey, typeof Landmark> = {
  Landmark,
  GraduationCap,
  Wallet,
  FileText,
  ShieldCheck,
  Smartphone,
  Printer,
  Users,
};

const accentStyles = {
  blue: {
    iconWrap: 'bg-archive-950 text-cyber-400',
    pill: 'bg-archive-50 text-archive-800 border-archive-600/15',
    link: 'text-archive-950 hover:text-cyber-700',
    glow: 'rgba(17, 164, 20, 0.12)',
  },
  saffron: {
    iconWrap: 'bg-saffron-100 text-saffron-700 ring-1 ring-saffron-300/60',
    pill: 'bg-saffron-50 text-saffron-800 border-saffron-200',
    link: 'text-saffron-700 hover:text-saffron-900',
    glow: 'rgba(249, 115, 22, 0.13)',
  },
  green: {
    iconWrap: 'bg-cyber-50 text-cyber-700 ring-1 ring-cyber-500/30',
    pill: 'bg-cyber-50 text-cyber-800 border-cyber-200',
    link: 'text-cyber-700 hover:text-cyber-800',
    glow: 'rgba(17, 164, 20, 0.16)',
  },
};

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const { lang, t } = useLanguage();

  const handleAsk = (titleEn: string, titleKn: string) => {
    const label = lang === 'kn' ? titleKn : titleEn;
    if (onSelectService) onSelectService(label);
    document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="services" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ArchiveDrawerReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-archive-600/15 bg-archive-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-archive-900">
            <span className="h-1.5 w-1.5 rounded-full bg-cyber-500" />
            {t.services.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-archive-950 sm:text-4xl">
            {t.services.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            {t.services.subtitle}
          </p>
        </ArchiveDrawerReveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon];
            const style = accentStyles[service.accent];
            const title = lang === 'kn' ? service.titleKn : service.titleEn;
            const description =
              lang === 'kn' ? service.descriptionKn : service.descriptionEn;
            const highlights =
              lang === 'kn' ? service.highlightsKn : service.highlightsEn;

            return (
              <ArchiveDrawerReveal
                key={service.id}
                delay={(idx % 4) * 0.06}
                className="h-full"
              >
                <MagneticTiltCard
                  glowColor={style.glow}
                  className="card-surface corner-marks h-full rounded-2xl p-5 transition-shadow hover:shadow-cyber"
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${style.iconWrap}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-[11px] font-bold text-archive-400">
                      [0{idx + 1}]
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-snug text-archive-950">
                    {title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {highlights.map((chip) => (
                      <li
                        key={chip}
                        className={`rounded-lg border px-2 py-0.5 text-xs font-semibold ${style.pill}`}
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => handleAsk(service.titleEn, service.titleKn)}
                    className={`mt-5 inline-flex min-h-[40px] items-center gap-1.5 self-start text-sm font-bold transition ${style.link}`}
                  >
                    <span>{t.services.askBtn}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                  </button>
                </MagneticTiltCard>
              </ArchiveDrawerReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
