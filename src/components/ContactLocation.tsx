import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  UserCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  buildCallHref,
  buildWhatsAppUrl,
  siteConfig,
} from '../config/siteConfig';
import shopFrontImg from '../assets/gallery/shri-multi-services-shop-front.webp';

export function ContactLocation() {
  const { lang, t } = useLanguage();

  const waMessage =
    lang === 'kn'
      ? 'ನಮಸ್ಕಾರ, ನಾನು ಮಂದಕನಳ್ಳಿಯ ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್‌ಗೆ ಭೇಟಿ ನೀಡಲು ಬಯಸುತ್ತೇನೆ.'
      : 'Hi Shri Multi-Services, I would like to visit your center in Mandaknalli.';

  const details = [
    {
      icon: MapPin,
      label: t.contact.addressLabel,
      value: lang === 'kn' ? siteConfig.addressKn : siteConfig.addressFull,
      accent: 'bg-navy-100 text-navy-800',
    },
    {
      icon: Phone,
      label: t.contact.phoneLabel,
      value: siteConfig.phoneDisplay,
      accent: 'bg-saffron-100 text-saffron-700',
    },
    {
      icon: MessageCircle,
      label: t.contact.whatsappLabel,
      value: siteConfig.whatsappDisplay,
      accent: 'bg-sevaGreen-100 text-sevaGreen-700',
    },
    {
      icon: Clock,
      label: t.contact.hoursLabel,
      value:
        lang === 'kn'
          ? `${siteConfig.hoursKn} • ${siteConfig.sundayKn}`
          : `${siteConfig.hoursEn} • ${siteConfig.sundayEn}`,
      accent: 'bg-navy-100 text-navy-800',
    },
    {
      icon: UserCheck,
      label: t.contact.ownerLabel,
      value: siteConfig.ownerName,
      accent: 'bg-saffron-100 text-saffron-700',
    },
  ];

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-navy-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy-800">
            {t.contact.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact details */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {details.map((row) => {
              const Icon = row.icon;
              return (
                <div
                  key={row.label}
                  className="card-surface flex items-start gap-4 rounded-2xl p-4"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${row.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {row.label}
                    </p>
                    <p className="mt-0.5 break-words text-sm font-semibold leading-relaxed text-navy-950 sm:text-base">
                      {row.value}
                    </p>
                  </div>
                </div>
              );
            })}

            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={buildCallHref()}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-navy-900 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-navy-800"
              >
                <Phone className="h-4 w-4" />
                <span>{t.contact.callBtn}</span>
              </a>
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-sevaGreen-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-sevaGreen-700"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.contact.whatsappBtn}</span>
              </a>
            </div>
          </div>

          {/* Shop Front Photo + Google Map Embed */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-navy-100 bg-slate-100 shadow-card">
              <div className="relative">
                <img
                  src={shopFrontImg}
                  alt={
                    lang === 'kn'
                      ? 'ಮಂದಕನಳ್ಳಿಯಲ್ಲಿರುವ ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್ ಅಂಗಡಿ ಹೊರನೋಟ'
                      : 'Front entrance of Shri Multi-Services center in Mandaknalli'
                  }
                  loading="lazy"
                  className="h-44 w-full object-cover sm:h-52"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-navy-950/80 px-3.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
                  {lang === 'kn'
                    ? 'ನಮ್ಮ ಕೇಂದ್ರ – ಮಂದಕನಳ್ಳಿ'
                    : 'Our Shop Entrance – Mandaknalli'}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-navy-100 bg-slate-100 shadow-card">
              <iframe
                title={t.contact.mapTitle}
                src={siteConfig.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[280px] w-full flex-1 border-0 sm:min-h-[320px]"
                allowFullScreen
              />
              <div className="flex flex-wrap items-center justify-between gap-3 bg-navy-950 px-5 py-3.5 text-white">
                <span className="text-sm font-semibold">
                  Mandaknalli, Bidar Taluk, Karnataka – 585226
                </span>
                <a
                  href={siteConfig.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-saffron-500 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-saffron-400"
                >
                  <span>{t.contact.directionsBtn}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
