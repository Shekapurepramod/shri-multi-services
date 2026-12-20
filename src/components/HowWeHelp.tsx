import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ClipboardList,
  MessageSquareText,
  Store,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const stepIcons = [Store, MessageSquareText, ClipboardList, CheckCircle2];
const stepColors = [
  'bg-navy-900 text-white',
  'bg-saffron-500 text-white',
  'bg-navy-700 text-white',
  'bg-sevaGreen-600 text-white',
];

export function HowWeHelp() {
  const { t } = useLanguage();

  return (
    <section id="how-we-help" className="section-padding bg-[#f8faff]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-saffron-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-saffron-800">
            {t.steps.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            {t.steps.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            {t.steps.subtitle}
          </p>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Desktop connector line */}
          <div
            className="pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-0.5 bg-gradient-to-r from-navy-200 via-saffron-300 to-sevaGreen-300 lg:block"
            aria-hidden="true"
          />

          {t.steps.items.map((item, idx) => {
            const Icon = stepIcons[idx] ?? CheckCircle2;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative flex flex-col items-center rounded-2xl border border-navy-100 bg-white p-6 text-center shadow-card"
              >
                <div
                  className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl shadow-md ${stepColors[idx]}`}
                >
                  <Icon className="h-7 w-7" />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-extrabold text-navy-950 shadow ring-2 ring-navy-100">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-navy-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
