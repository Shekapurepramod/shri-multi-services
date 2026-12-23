import { Heart, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../config/siteConfig';
import { services } from '../data/services';

export function Footer() {
  const { lang, t } = useLanguage();
  const year = new Date().getFullYear();

  const quickLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#schemes', label: t.nav.schemes },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#foundation', label: t.nav.foundation },
    { href: '#inquiry', label: t.nav.inquireBtn },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-cyber-500/25 bg-archive-950 pb-24 pt-14 text-archive-300 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-archive-900 text-lg font-extrabold text-cyber-400 ring-2 ring-cyber-500/70">
                S
              </span>
              <div>
                <p className="text-base font-extrabold text-white">
                  {lang === 'kn' ? siteConfig.brandNameKn : siteConfig.brandName}
                </p>
                <p className="text-xs font-medium text-cyber-300">
                  {lang === 'kn' ? siteConfig.operatorNameKn : siteConfig.operatorName}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-archive-300">
              {t.footer.aboutText}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cyber-300">
              [ {t.footer.quickLinksTitle} ]
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-archive-300 transition hover:text-cyber-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular services */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cyber-300">
              [ {t.footer.servicesTitle} ]
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-archive-300">
              {services.slice(0, 5).map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#services"
                    className="transition hover:text-cyber-300"
                  >
                    {lang === 'kn' ? srv.titleKn : srv.titleEn}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact summary */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cyber-300">
              [ {t.footer.contactTitle} ]
            </h3>
            <address className="mt-4 space-y-2 text-sm not-italic text-archive-300">
              <p>{lang === 'kn' ? siteConfig.addressKn : siteConfig.addressFull}</p>
              <p>
                {t.contact.phoneLabel}:{' '}
                <span className="font-semibold text-white">
                  {siteConfig.phoneDisplay}
                </span>
              </p>
              <p>
                {t.contact.whatsappLabel}:{' '}
                <span className="font-semibold text-white">
                  {siteConfig.whatsappDisplay}
                </span>
              </p>
              <p className="text-xs text-saffron-300">
                {lang === 'kn' ? siteConfig.hoursKn : siteConfig.hoursEn}
              </p>
            </address>
          </div>
        </div>

        {/* Non-government disclaimer */}
        <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-archive-700 bg-archive-900/90 px-4 py-3 text-xs text-archive-100">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" />
          <p>{t.footer.disclaimer}</p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-archive-800 pt-6 text-center text-xs text-archive-300 sm:flex-row sm:text-left">
          <p>
            © {year} {siteConfig.brandName} ({siteConfig.operatorName}).{' '}
            {t.footer.copyright}
          </p>
          <p className="inline-flex items-center gap-1.5 font-medium text-cyber-300">
            <Heart className="h-3.5 w-3.5 fill-saffron-400 text-saffron-400" />
            <span>{t.footer.madeWith}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
