import { motion } from 'framer-motion';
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
    iconWrap: 'bg-navy-100 text-navy-800',
    pill: 'bg-navy-50 text-navy-800 border-navy-100',
    link: 'text-navy-700 hover:text-navy-900',
  },
  saffron: {
    iconWrap: 'bg-saffron-100 text-saffron-700',
    pill: 'bg-saffron-50 text-saffron-800 border-saffron-100',
    link: 'text-saffron-700 hover:text-saffron-900',
  },
  green: {
    iconWrap: 'bg-sevaGreen-100 text-sevaGreen-700',
    pill: 'bg-sevaGreen-50 text-sevaGreen-800 border-sevaGreen-100',
    link: 'text-sevaGreen-700 hover:text-sevaGreen-900',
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
    const el = document.getElementById('inquiry');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="services" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-saffron-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-saffron-800">
            {t.services.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            {t.services.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            {t.services.subtitle}
          </p>
        </div>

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
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
                whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
                style={{ transformPerspective: 900 }}
                className="card-surface group flex h-full flex-col rounded-2xl p-5 transition-shadow hover:shadow-lift"
              >
                <div
                  className={`flex h-13 w-13 h-12 w-12 items-center justify-center rounded-2xl transition-transform group-hover:scale-105 ${style.iconWrap}`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-navy-950">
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
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
