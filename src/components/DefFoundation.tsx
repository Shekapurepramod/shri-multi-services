import { motion } from 'framer-motion';
import { BookOpen, Globe2, Handshake } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../config/siteConfig';
import defMilestoneImg from '../assets/gallery/shop-photo-img-20261216-wa0004.webp';

const highlightIcons = [BookOpen, Globe2, Handshake];

export function DefFoundation() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="foundation"
      className="section-padding relative overflow-hidden bg-navy-950 text-white"
    >
      {/* Subtle warm ambient accents */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-saffron-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-sevaGreen-500/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2.5 shadow-2xl">
              <img
                src={defMilestoneImg}
                alt="Celebrating 25 years of Digital Empowerment Foundation (defindia.org)"
                loading="lazy"
                className="h-auto w-full rounded-2xl object-cover"
              />
              <p className="mt-2.5 px-2 pb-1 text-center text-xs font-medium text-blue-200">
                {lang === 'kn'
                  ? 'ಡಿಜಿಟಲ್ ಎಂಪವರ್‌ಮೆಂಟ್ ಫೌಂಡೇಶನ್ (DEF) – defindia.org'
                  : 'Digital Empowerment Foundation (DEF) – defindia.org'}
              </p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <span className="inline-block rounded-full border border-saffron-300/40 bg-saffron-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-saffron-200">
              {t.foundation.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.foundation.title}
            </h2>
            <p className="mt-3 text-base font-medium text-saffron-200 sm:text-lg">
              {t.foundation.subtitle}
            </p>
            <p className="mt-5 text-base leading-relaxed text-blue-100">
              {t.foundation.body1}
            </p>
            <p className="mt-3.5 text-base leading-relaxed text-blue-100">
              {t.foundation.body2}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {t.foundation.highlights.map((item, idx) => {
                const Icon = highlightIcons[idx] ?? Handshake;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-sm"
                  >
                    <Icon className="h-6 w-6 text-saffron-300" />
                    <h3 className="mt-3 text-sm font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-blue-200">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {siteConfig.foundationRegNote && (
              <p className="mt-6 text-xs text-blue-300">
                <span className="font-semibold text-blue-100">
                  {t.foundation.regLabel}
                </span>{' '}
                {siteConfig.foundationRegNote}
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
