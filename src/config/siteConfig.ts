/**
 * Single editable configuration file for Shri Multi-Services.
 * Replace every value wrapped in [BRACKETS] with your real details before publishing.
 * See the README.md "Placeholder Checklist" for the complete list.
 */
export const siteConfig = {
  brandName: 'Shri Multi-Services',
  alternateName: 'Shree Multi-Services',
  brandNameKn: 'ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್', // PROOFREAD: Verify preferred Kannada spelling of the shop name
  operatorName: 'DEF Foundation',
  operatorNameKn: 'DEF ಫೌಂಡೇಶನ್', // PROOFREAD: Verify official Kannada name of DEF Foundation

  // Public contact details
  ownerName: 'Pooja Sherikar',
  phoneDisplay: '+91 80889 40788',
  phoneHref: '+918088940788',
  whatsappDisplay: '+91 80889 40788',
  whatsappNumber: '918088940788',
  contactEmail: 'shekapure1223@gmail.com',

  // Location (verified public location details)
  addressLine1: '[SHOP / LANDMARK ADDRESS], Mandaknalli',
  addressLine2: 'Bidar Taluk, Bidar District, Karnataka – 585226',
  addressFull:
    '[SHOP / LANDMARK ADDRESS], Mandaknalli, Bidar Taluk, Bidar District, Karnataka – 585226',
  addressKn:
    '[ಅಂಗಡಿ / ಗುರುತು ವಿಳಾಸ], ಮಂದಕನಳ್ಳಿ, ಬೀದರ್ ತಾಲ್ಲೂಕು, ಬೀದರ್ ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕ – 585226', // PROOFREAD: Verify village spelling ಮಂದಕನಳ್ಳಿ
  pincode: '585226',

  // Working Hours Placeholder
  hoursEn: 'Mon – Sat: 9:30 AM – 7:00 PM [CONFIRM HOURS]',
  hoursKn: 'ಸೋಮ – ಶನಿ: ಬೆಳಿಗ್ಗೆ 9:30 – ಸಂಜೆ 7:00 [ಸಮಯ ಖಚಿತಪಡಿಸಿ]',
  sundayEn: 'Sunday: Closed / By Appointment [CONFIRM]',
  sundayKn: 'ಭಾನುವಾರ: ರಜೆ / ಮುಂಚಿತ ಮಾಹಿತಿ ಮೂಲಕ [ಖಚಿತಪಡಿಸಿ]',

  // Google Maps embed & directions links for Mandaknalli, Bidar, Karnataka 585226
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Mandaknalli,+Bidar,+Karnataka+585226&t=&z=13&ie=UTF8&iwloc=&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Mandaknalli,+Bidar,+Karnataka+585226',

  // Placeholder registration / foundation info (leave blank or replace when ready)
  foundationRegNote: '[DEF FOUNDATION REGISTRATION DETAILS – OPTIONAL]',

  // Year & site URL
  establishedYear: '[YEAR]',
  siteUrl: import.meta.env.VITE_PUBLIC_SITE_URL || 'https://shrimultiservices.vercel.app',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (siteConfig.whatsappNumber && /^\d{10,15}$/.test(siteConfig.whatsappNumber)) {
    return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
  }
  // Safe fallback while [WHATSAPP] placeholder is still unset
  return `https://wa.me/?text=${encoded}`;
}

export function buildCallHref(): string {
  const href: string = siteConfig.phoneHref;
  if (href.trim().length > 0) {
    return `tel:${href.trim()}`;
  }
  return '#contact';
}

export function buildGmailComposeUrl(subject: string, body: string): string {
  const to =
    siteConfig.contactEmail && !siteConfig.contactEmail.includes('[')
      ? siteConfig.contactEmail
      : '';
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  const to =
    siteConfig.contactEmail && !siteConfig.contactEmail.includes('[')
      ? siteConfig.contactEmail
      : '';
  const params = new URLSearchParams({ subject, body });
  return `mailto:${to}?${params.toString()}`;
}
