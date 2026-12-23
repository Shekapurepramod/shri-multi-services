import { MessageCircle, Phone, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildCallHref, buildWhatsAppUrl } from '../config/siteConfig';

/**
 * Sticky thumb-friendly quick action bar for mobile users.
 */
export function FloatingActions() {
  const { lang, t } = useLanguage();

  const waMessage =
    lang === 'kn'
      ? 'ನಮಸ್ಕಾರ ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್, ನನಗೆ ಮಾಹಿತಿ ಬೇಕು.'
      : 'Hi Shri Multi-Services, I need help with a service.';

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-archive-700 bg-archive-950/95 px-3 py-2 shadow-[0_-6px_24px_-8px_rgba(0,0,0,0.4)] backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={buildCallHref()}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-archive-600 bg-archive-850 px-3 text-xs font-bold text-white"
        >
          <Phone className="h-4 w-4 text-cyber-400" />
          <span>{t.floating.call}</span>
        </a>
        <a
          href={buildWhatsAppUrl(waMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-cyber-500 px-3 text-xs font-bold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{t.floating.whatsapp}</span>
        </a>
        <a
          href="#inquiry"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-saffron-500 px-3 text-xs font-bold text-white"
        >
          <Send className="h-4 w-4" />
          <span>{t.floating.inquire}</span>
        </a>
      </div>
    </div>
  );
}
