import { useEffect, useState } from 'react';
import { Globe, Menu, Send, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../config/siteConfig';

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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-navy-900/10 bg-white/95 shadow-sm backdrop-blur-md'
          : 'bg-navy-950/35 backdrop-blur-sm'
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
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-800 text-lg font-extrabold text-white shadow-sm ring-2 ring-saffron-400/70">
            S
          </span>
          <span className="min-w-0 leading-tight">
            <span
              className={`block truncate text-sm font-extrabold sm:text-base ${
                scrolled || menuOpen ? 'text-navy-900' : 'text-white'
              }`}
            >
              {lang === 'kn' ? siteConfig.brandNameKn : siteConfig.brandName}
            </span>
            <span
              className={`block truncate text-[11px] font-medium ${
                scrolled || menuOpen ? 'text-slate-600' : 'text-saffron-200'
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
                  ? 'text-slate-700 hover:bg-navy-50 hover:text-navy-800'
                  : 'text-blue-50 hover:bg-white/10 hover:text-white'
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
                ? 'border-navy-200 bg-navy-50 text-navy-900 hover:bg-navy-100'
                : 'border-white/30 bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <Globe className="h-4 w-4 text-saffron-500" />
            <span>{t.nav.langSwitch}</span>
          </button>

          <a
            href="#inquiry"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-xl bg-saffron-500 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-saffron-600 sm:inline-flex"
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
                ? 'text-navy-900 hover:bg-navy-50'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[46px] items-center rounded-xl px-4 text-base font-semibold text-slate-800 hover:bg-navy-50 hover:text-navy-900"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#inquiry"
              onClick={handleLinkClick}
              className="mt-2 flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-saffron-500 px-4 text-base font-bold text-white shadow-sm"
            >
              <Send className="h-4 w-4" />
              <span>{t.nav.inquireBtn}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
