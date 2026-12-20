import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  ExternalLink,
  FileCheck2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  schemeCategories,
  schemes,
  type SchemeCategory,
} from '../data/schemes';

interface SchemesProps {
  onAskScheme?: (schemeName: string) => void;
}

export function Schemes({ onAskScheme }: SchemesProps) {
  const { lang, t } = useLanguage();
  const [activeCat, setActiveCat] = useState<SchemeCategory>('all');

  const filtered =
    activeCat === 'all'
      ? schemes
      : schemes.filter((s) => s.category === activeCat);

  const handleAsk = (titleEn: string, titleKn: string) => {
    const label = lang === 'kn' ? titleKn : titleEn;
    if (onAskScheme) onAskScheme(label);
    document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="schemes" className="section-padding bg-[#f1f6ff]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-sevaGreen-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sevaGreen-800">
            {t.schemes.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            {t.schemes.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg">
            {t.schemes.subtitle}
          </p>
        </div>

        {/* Shop confirmation notice */}
        <div
          role="note"
          className="mx-auto mt-7 flex max-w-3xl items-start gap-3 rounded-2xl border border-saffron-200 bg-saffron-50 px-5 py-4 text-sm text-saffron-950"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-saffron-600" />
          <p className="leading-relaxed">
            <strong className="font-bold">{t.schemes.visitNoteTitle}</strong>{' '}
            {t.schemes.visitNote}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter schemes by category"
        >
          {schemeCategories.map((cat) => {
            const selected = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCat(cat.id)}
                className={`min-h-[44px] rounded-full px-5 py-2 text-sm font-bold transition ${
                  selected
                    ? 'bg-navy-900 text-white shadow-md'
                    : 'border border-navy-200/70 bg-white text-navy-900 hover:bg-navy-50'
                }`}
              >
                {lang === 'kn' ? cat.labelKn : cat.labelEn}
              </button>
            );
          })}
        </div>

        {/* Scheme Cards */}
        {filtered.length === 0 ? (
          <p className="mt-10 text-center text-slate-600">{t.schemes.empty}</p>
        ) : (
          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => {
              const title = lang === 'kn' ? item.titleKn : item.titleEn;
              const summary = lang === 'kn' ? item.summaryKn : item.summaryEn;
              const benefit = lang === 'kn' ? item.benefitKn : item.benefitEn;
              const docs = lang === 'kn' ? item.docsKn : item.docsEn;

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                  className="flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-5 shadow-card"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                        item.level === 'Karnataka'
                          ? 'bg-navy-100 text-navy-800'
                          : 'bg-sevaGreen-100 text-sevaGreen-800'
                      }`}
                    >
                      {item.level}
                    </span>
                    {item.isExample ? (
                      <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                        {t.schemes.exampleBadge}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-sevaGreen-50 px-2.5 py-1 text-[11px] font-bold text-sevaGreen-800 ring-1 ring-sevaGreen-200">
                        <BadgeCheck className="h-3.5 w-3.5" />
                        <span>
                          {lang === 'kn' ? 'ಸಕ್ರಿಯ ಯೋಜನೆ' : 'Active Scheme'}
                        </span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3.5 text-lg font-bold text-navy-950">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {summary}
                  </p>

                  <div className="mt-3.5 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-navy-900">
                    {benefit}
                  </div>

                  <div className="mt-4 flex-1">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      <FileCheck2 className="h-3.5 w-3.5 text-sevaGreen-600" />
                      <span>{t.schemes.docsLabel}</span>
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {docs.map((doc) => (
                        <li
                          key={doc}
                          className="rounded-md bg-navy-50 px-2 py-0.5 text-xs font-medium text-navy-800"
                        >
                          {doc}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <a
                      href={item.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-w-0 items-center gap-1 text-xs font-semibold text-navy-700 underline underline-offset-2 hover:text-saffron-700"
                    >
                      <span className="truncate">{item.officialPortalLabel}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleAsk(item.titleEn, item.titleKn)}
                      className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-saffron-500"
                    >
                      <span>{t.schemes.askBtn}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
