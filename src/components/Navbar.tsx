import { useEffect, useState } from 'react';
import { Globe, Menu, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../config/siteConfig';
import { ScrollProgressRail } from './motion/ArchiveMotion';

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#schemes', label: t.nav.schemes },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#foundation', label: t.nav.foundation },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? 'border-b border-archive-600/20 bg-white/95 shadow-sm backdrop-blur-md'
            : 'border-b border-white/10 bg-archive-950/65 backdrop-blur-md'
        }`}
      >
        <nav
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-[72px] lg:px-8"
          aria-label="Primary navigation"
        >
          {/* Brand */}
          <a
            href="#home"
            className="flex min-w-0 items-center gap-2.5 rounded-xl py-1"
            onClick={handleLinkClick}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-archive-950 text-lg font-extrabold text-cyber-400 shadow-sm ring-2 ring-cyber-500/70">
              S
            </span>
            <span className="min-w-0 leading-tight">
              <span
                className={`block truncate text-sm font-extrabold sm:text-base ${
                  scrolled || menuOpen ? 'text-archive-950' : 'text-white'
                }`}
              >
                {lang === 'kn' ? siteConfig.brandNameKn : siteConfig.brandName}
              </span>
              <span
                className={`block truncate text-[11px] font-medium ${
                  scrolled || menuOpen ? 'text-archive-500' : 'text-cyber-300'
                }`}
              >
                {lang === 'kn' ? siteConfig.operatorNameKn : siteConfig.operatorName}
              </span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  scrolled
                    ? 'text-archive-800 hover:bg-cyber-50 hover:text-cyber-700'
                    : 'text-archive-100 hover:bg-white/10 hover:text-cyber-300'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              id="lang-toggle-btn"
              onClick={toggleLang}
              aria-label={t.nav.langAria}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-bold transition ${
                scrolled || menuOpen
                  ? 'border-archive-600/25 bg-archive-50 text-archive-950 hover:border-cyber-500 hover:bg-cyber-50'
                  : 'border-cyber-500/40 bg-archive-850/80 text-white hover:border-cyber-400 hover:bg-archive-800'
              }`}
            >
              <Globe className="h-4 w-4 text-cyber-500" />
              <span>{t.nav.langSwitch}</span>
            </button>

            <a
              href="#inquiry"
              className="hidden min-h-[40px] items-center gap-1.5 rounded-xl bg-cyber-500 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-cyber-400 sm:inline-flex"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{t.nav.inquireBtn}</span>
            </a>

            <button
              type="button"
              id="mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition lg:hidden ${
                scrolled || menuOpen
                  ? 'text-archive-950 hover:bg-archive-50'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="flex min-h-[46px] items-center rounded-xl px-4 text-base font-semibold text-archive-900 hover:bg-cyber-50 hover:text-cyber-700"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#inquiry"
                  onClick={handleLinkClick}
                  className="mt-2 flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-cyber-500 px-4 text-base font-bold text-white shadow-sm"
                >
                  <Send className="h-4 w-4" />
                  <span>{t.nav.inquireBtn}</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Scroll-linked vivid emerald progress rail */}
      <ScrollProgressRail />
    </>
  );
}
