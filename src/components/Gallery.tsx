import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { galleryItems, type GalleryItem } from '../data/gallery';
import { ARCHIVE_EASE, ArchiveDrawerReveal } from './motion/ArchiveMotion';

type FilterKey = 'all' | GalleryItem['category'];

export function Gallery() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  const close = useCallback(() => setSelectedIndex(null), []);
  const prev = useCallback(() => {
    setSelectedIndex((i) =>
      i === null ? null : (i - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);
  const next = useCallback(() => {
    setSelectedIndex((i) =>
      i === null ? null : (i + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedIndex, close, prev, next]);

  const filterKeys: FilterKey[] = [
    'all',
    'inauguration',
    'education',
    'community',
    'service',
  ];

  const activeItem =
    selectedIndex !== null ? visibleItems[selectedIndex] : null;

  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ArchiveDrawerReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-archive-600/15 bg-archive-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-archive-900">
            <span className="h-1.5 w-1.5 rounded-full bg-cyber-500" />
            {t.gallery.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-archive-950 sm:text-4xl">
            {t.gallery.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            {t.gallery.subtitle}
          </p>
        </ArchiveDrawerReveal>

        {/* Animated Category Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {filterKeys.map((key) => {
            const count =
              key === 'all'
                ? galleryItems.length
                : galleryItems.filter((i) => i.category === key).length;
            if (key !== 'all' && count === 0) return null;
            const selected = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setFilter(key);
                  setSelectedIndex(null);
                }}
                className={`relative min-h-[42px] rounded-full px-4 py-1.5 text-sm font-bold transition ${
                  selected
                    ? 'text-white'
                    : 'border border-archive-600/20 bg-archive-50 text-archive-800 hover:border-cyber-500/40 hover:text-cyber-700'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="activeGalleryTab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-cyber-500 shadow-sm"
                  />
                )}
                <span className="relative z-10">
                  {t.gallery.categories[key]} ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Masonry Gallery with archival corner registration marks */}
        <div className="mt-9 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {visibleItems.map((item, idx) => {
            const caption = lang === 'kn' ? item.captionKn : item.captionEn;
            const alt = lang === 'kn' ? item.altKn : item.altEn;

            return (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 18, clipPath: 'inset(0% 0% 6% 0%)' }}
                whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.05, ease: ARCHIVE_EASE }}
                className="corner-marks group break-inside-avoid overflow-hidden rounded-2xl border border-archive-600/15 bg-white shadow-card transition-shadow hover:shadow-cyber"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`${t.gallery.openLightbox}: ${caption}`}
                  className="relative block w-full overflow-hidden bg-archive-100 text-left focus-visible:outline-offset-0"
                >
                  <img
                    src={item.src}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-archive-950/75 text-cyber-300 opacity-90 backdrop-blur-sm transition group-hover:bg-cyber-500 group-hover:text-white sm:opacity-0 sm:group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
                <figcaption className="flex items-center justify-between gap-2 px-4 py-3">
                  <p className="text-sm font-semibold leading-snug text-archive-950">
                    {caption}
                  </p>
                  <span className="shrink-0 font-mono text-[10px] font-bold text-archive-400">
                    [{String(idx + 1).padStart(2, '0')}]
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-archive-500">
          {t.gallery.photosNote}
        </p>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={close}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-archive-950/92 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'kn' ? activeItem.captionKn : activeItem.captionEn}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ duration: 0.24, ease: ARCHIVE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-archive-600 bg-archive-950 shadow-2xl"
            >
              <button
                type="button"
                onClick={close}
                aria-label={t.gallery.closeLightbox}
                className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-archive-950 shadow-md transition hover:bg-cyber-500 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label={t.gallery.prev}
                    className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-archive-950 shadow-md transition hover:bg-cyber-500 hover:text-white"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label={t.gallery.next}
                    className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-archive-950 shadow-md transition hover:bg-cyber-500 hover:text-white"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}

              <div className="flex max-h-[75vh] items-center justify-center bg-black/55 p-2 text-archive-100 sm:p-4">
                <img
                  src={activeItem.src}
                  alt={lang === 'kn' ? activeItem.altKn : activeItem.altEn}
                  className="max-h-[70vh] w-auto rounded-xl object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-archive-700 bg-archive-900 px-5 py-4 text-white">
                <p className="text-sm font-semibold sm:text-base">
                  {lang === 'kn' ? activeItem.captionKn : activeItem.captionEn}
                </p>
                <span className="rounded-full border border-cyber-500/40 bg-cyber-700/25 px-3 py-1 font-mono text-xs font-bold text-cyber-300">
                  {selectedIndex + 1} / {visibleItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
