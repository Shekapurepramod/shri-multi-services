import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ClipboardList,
  MessageSquareText,
  Store,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ARCHIVE_EASE, ArchiveDrawerReveal } from './motion/ArchiveMotion';

const stepIcons = [Store, MessageSquareText, ClipboardList, CheckCircle2];
const stepColors = [
  'bg-archive-850 text-cyber-400 ring-1 ring-cyber-500/40',
  'bg-saffron-500 text-white',
  'bg-archive-800 text-white ring-1 ring-archive-500/50',
  'bg-cyber-500 text-white',
];

export function HowWeHelp() {
  const { t } = useLanguage();

  return (
    <section
      id="how-we-help"
      className="section-padding bg-archive-dark relative overflow-hidden text-white"
    >
      {/* Subtle scanline sweep */}
      <div
        aria-hidden="true"
        className="archive-scanline pointer-events-none absolute inset-0 opacity-35"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ArchiveDrawerReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyber-500/40 bg-cyber-700/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyber-500" />
            {t.steps.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t.steps.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-archive-300 sm:text-lg">
            {t.steps.subtitle}
          </p>
        </ArchiveDrawerReveal>

        <div className="relative mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Animated horizontal signal line across desktop steps */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: ARCHIVE_EASE }}
            style={{ transformOrigin: '0% 50%' }}
            className="pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-0.5 bg-gradient-to-r from-cyber-700 via-cyber-500 to-saffron-400 lg:block"
            aria-hidden="true"
          />

          {t.steps.items.map((item, idx) => {
            const Icon = stepIcons[idx] ?? CheckCircle2;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: ARCHIVE_EASE }}
                whileHover={{ y: -6 }}
                className="archive-card-dark corner-marks relative flex flex-col items-center rounded-2xl p-6 text-center"
              >
                <div
                  className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg ${stepColors[idx]}`}
                >
                  <Icon className="h-7 w-7" />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border border-cyber-500/40 bg-archive-950 font-mono text-xs font-extrabold text-cyber-300 shadow">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-archive-300">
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
