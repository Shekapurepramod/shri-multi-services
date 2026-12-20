import { motion } from 'framer-motion';
import { Building2, HeartHandshake, MapPin, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../config/siteConfig';

const pillarIcons = [HeartHandshake, MapPin, Building2];

export function About() {
  const { lang, t } = useLanguage();

  return (
    <section id="about" className="section-padding relative bg-[#f8faff]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Story column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <span className="inline-block rounded-full bg-navy-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy-800">
              {t.about.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
              {t.about.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              {t.about.story1}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              {t.about.story2}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-2xl bg-navy-900 px-4 py-2.5 text-sm font-bold text-white shadow-sm">
                <Building2 className="h-4 w-4 text-saffron-300" />
                <span>{t.about.operatedBadge}</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-2xl border border-saffron-200 bg-saffron-50 px-4 py-2.5 text-sm font-semibold text-saffron-900">
                <MapPin className="h-4 w-4 text-saffron-600" />
                <span>
                  {lang === 'kn' ? 'ಮಂದಕನಳ್ಳಿ, ಬೀದರ್ – 585226' : 'Mandaknalli, Bidar – 585226'}
                </span>
              </span>
            </div>

            <p className="mt-5 flex items-center gap-2 text-xs font-medium text-slate-500">
              <ShieldAlert className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{t.about.note}</span>
            </p>
          </motion.div>

          {/* Pillars column */}
          <div className="grid grid-cols-1 gap-4 lg:col-span-5">
            {t.about.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] ?? HeartHandshake;
              const badgeClass =
                idx === 0
                  ? 'bg-navy-100 text-navy-800'
                  : idx === 1
                    ? 'bg-saffron-100 text-saffron-700'
                    : 'bg-sevaGreen-100 text-sevaGreen-700';

              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="card-surface flex items-start gap-4 rounded-2xl p-5"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${badgeClass}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-navy-950">{pillar.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
            <p className="px-1 text-xs text-slate-500">
              {siteConfig.brandName} ({siteConfig.alternateName}) •{' '}
              {lang === 'kn' ? siteConfig.operatorNameKn : siteConfig.operatorName}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
