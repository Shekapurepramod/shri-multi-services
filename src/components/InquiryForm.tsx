import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  RefreshCw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { services } from '../data/services';
import {
  buildGmailComposeUrl,
  buildMailtoUrl,
  buildWhatsAppUrl,
  siteConfig,
} from '../config/siteConfig';
import {
  validateInquiry,
  type ValidationFieldErrors,
} from '../lib/validation';

interface InquiryFormProps {
  preselectedService?: string;
}

interface SubmittedData {
  fullName: string;
  phone: string;
  email: string;
  village: string;
  service: string;
  message: string;
  autoReplySent: boolean;
}

export function InquiryForm({ preselectedService }: InquiryFormProps) {
  const { lang, t } = useLanguage();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [village, setVillage] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // Honeypot

  const [errors, setErrors] = useState<ValidationFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null);

  useEffect(() => {
    if (!preselectedService) return;
    // Match against services list or place in message if coming from Schemes
    const matched = services.find(
      (s) => s.titleEn === preselectedService || s.titleKn === preselectedService
    );
    if (matched) {
      setService(lang === 'kn' ? matched.titleKn : matched.titleEn);
    } else {
      setService(lang === 'kn' ? services[0].titleKn : services[0].titleEn);
      setMessage((prev) =>
        prev.trim()
          ? prev
          : lang === 'kn'
            ? `${preselectedService} ಯೋಜನೆಗೆ ಅರ್ಹತೆ ಮತ್ತು ಅಗತ್ಯ ದಾಖಲೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.`
            : `I would like to know eligibility and required documents for: ${preselectedService}.`
      );
    }
  }, [preselectedService, lang]);

  const serviceOptions = services.map((s) => ({
    value: lang === 'kn' ? s.titleKn : s.titleEn,
    label: lang === 'kn' ? s.titleKn : s.titleEn,
  }));

  const composeSubject = `New Inquiry – ${service || 'General'} – ${
    fullName || 'Visitor'
  }`;
  const composeBody = [
    `Name: ${fullName || '-'}`,
    `Phone: ${phone || '-'}`,
    `Email: ${email || '-'}`,
    `Village/Town: ${village || '-'}`,
    `Service Needed: ${service || '-'}`,
    '',
    `Message:`,
    message || '-',
    '',
    `Sent from Shri Multi-Services website (Mandaknalli, Bidar)`,
  ].join('\n');

  const clearFieldError = (field: keyof ValidationFieldErrors) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const check = validateInquiry({
      fullName,
      phone,
      email,
      village,
      service,
      message,
      consent,
      website,
    });

    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(check.sanitized),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data?.ok) {
        if (data?.errors && typeof data.errors === 'object') {
          setErrors(data.errors as ValidationFieldErrors);
        }
        setServerError(
          data?.message || t.inquiry.errorFallback
        );
        setSubmitting(false);
        return;
      }

      setSubmitted({
        fullName: check.sanitized.fullName,
        phone: check.sanitized.phone,
        email: check.sanitized.email || '',
        village: check.sanitized.village,
        service: check.sanitized.service,
        message: check.sanitized.message,
        autoReplySent: Boolean(data.autoReplySent),
      });

      // Reset inputs after success
      setFullName('');
      setPhone('');
      setEmail('');
      setVillage('');
      setService('');
      setMessage('');
      setConsent(false);
      setWebsite('');
    } catch {
      setServerError(t.inquiry.errorFallback);
    } finally {
      setSubmitting(false);
    }
  };

  const renderFieldError = (field: keyof ValidationFieldErrors) => {
    if (!errors[field]) return null;
    const key = field;
    return (
      <p
        role="alert"
        className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600"
      >
        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
        <span>{t.inquiry.validationErrors[key]}</span>
      </p>
    );
  };

  const inputBase =
    'mt-1.5 block w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 transition focus:border-cyber-500 focus:outline-none focus:ring-2 focus:ring-cyber-200';

  return (
    <section id="inquiry" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyber-500/30 bg-cyber-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyber-700">
            <span className="h-1.5 w-1.5 rounded-full bg-cyber-500" />
            {t.inquiry.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-archive-950 sm:text-4xl">
            {t.inquiry.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg">
            {t.inquiry.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left obsidian archival guidance sidebar */}
          <aside className="corner-marks flex flex-col justify-between rounded-3xl border border-archive-700 bg-archive-950 p-6 text-white shadow-soft sm:p-8 lg:col-span-4">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-cyber-400">
                [ PROTOCOL // INQUIRY ]
              </span>
              <h3 className="mt-2 text-xl font-extrabold text-white">
                {t.inquiry.asideTitle}
              </h3>
              <ol className="mt-6 space-y-5">
                {t.inquiry.asideSteps.map((stepText, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyber-500 font-mono text-sm font-extrabold text-white">
                      0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-archive-300">
                      {stepText}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-8 rounded-2xl border border-cyber-500/30 bg-cyber-700/15 p-4">
                <p className="flex items-start gap-2.5 text-xs leading-relaxed text-cyber-100">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-cyber-400" />
                  <span>{t.inquiry.privacyNote}</span>
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-archive-700 pt-5 text-sm text-archive-300">
              <p className="font-bold text-white">{siteConfig.brandName}</p>
              <p className="mt-1 text-xs leading-relaxed">
                {lang === 'kn' ? siteConfig.addressKn : siteConfig.addressFull}
              </p>
              <p className="mt-2 font-mono text-xs font-semibold text-cyber-300">
                {t.contact.phoneLabel}: {siteConfig.phoneDisplay}
              </p>
            </div>
          </aside>

          {/* Main form card */}
          <div className="rounded-3xl border border-archive-600/15 bg-archive-50/70 p-6 shadow-card sm:p-8 lg:col-span-8">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-4 text-center sm:py-8"
                id="inquiry-success-card"
                role="status"
                aria-live="polite"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sevaGreen-100 text-sevaGreen-600">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <span className="mt-4 inline-block rounded-full bg-sevaGreen-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sevaGreen-800">
                  {t.inquiry.successBadge}
                </span>
                <h3 className="mx-auto mt-3 max-w-xl text-2xl font-extrabold leading-snug text-navy-950">
                  {t.inquiry.successTemplate.replace('{name}', submitted.fullName)}
                </h3>

                <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-600">
                  {submitted.email && submitted.autoReplySent
                    ? t.inquiry.successAutoReplyNote.replace('{email}', submitted.email)
                    : t.inquiry.successNoEmailNote}
                </p>

                <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppUrl(
                      lang === 'kn'
                        ? `ನಮಸ್ಕಾರ ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್, ನಾನು ${submitted.fullName} (${submitted.village}). ನನಗೆ "${submitted.service}" ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.`
                        : `Hi Shri Multi-Services, I am ${submitted.fullName} from ${submitted.village}. I just submitted an inquiry about "${submitted.service}".`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="success-whatsapp-btn"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-sevaGreen-600 px-6 py-3 text-base font-bold text-white shadow-sm transition hover:bg-sevaGreen-700"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>{t.inquiry.whatsappCta}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl border border-navy-200 bg-navy-50 px-6 py-3 text-base font-bold text-navy-900 transition hover:bg-navy-100"
                  >
                    <RefreshCw className="h-4 w-4" />
                    <span>{t.inquiry.sendAnotherBtn}</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Hidden honeypot field to block spam bots */}
                <div
                  className="pointer-events-none fixed -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                  aria-hidden="true"
                >
                  <label htmlFor="inquiry-website">Website (leave blank)</label>
                  <input
                    id="inquiry-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                {serverError && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-900"
                  >
                    <p className="flex items-center gap-2 font-bold">
                      <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                      <span>{t.inquiry.errorTitle}</span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-red-800">
                      {serverError}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={buildGmailComposeUrl(composeSubject, composeBody)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-navy-800"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{t.inquiry.gmailFallbackBtn}</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          `Hi Shri Multi-Services, I am ${fullName || 'a visitor'} (${village || 'Mandaknalli'}). Service: ${service || 'General'}. Phone: ${phone || '-'}. Message: ${message || '-'}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-sevaGreen-600 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-sevaGreen-700"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{t.inquiry.whatsappCta}</span>
                      </a>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-sm font-bold text-navy-950"
                    >
                      {t.inquiry.nameLabel}{' '}
                      <span className="text-red-600">{t.inquiry.requiredMark}</span>
                    </label>
                    <input
                      id="inquiry-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        clearFieldError('name');
                      }}
                      placeholder={t.inquiry.namePlaceholder}
                      className={inputBase}
                    />
                    {renderFieldError('name')}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-sm font-bold text-navy-950"
                    >
                      {t.inquiry.phoneLabel}{' '}
                      <span className="text-red-600">{t.inquiry.requiredMark}</span>
                    </label>
                    <input
                      id="inquiry-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        clearFieldError('phone');
                      }}
                      placeholder={t.inquiry.phonePlaceholder}
                      className={inputBase}
                    />
                    {renderFieldError('phone')}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Email (optional) */}
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-sm font-bold text-navy-950"
                    >
                      {t.inquiry.emailLabel}
                    </label>
                    <input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError('email');
                      }}
                      placeholder={t.inquiry.emailPlaceholder}
                      className={inputBase}
                    />
                    {renderFieldError('email')}
                  </div>

                  {/* Village / Town */}
                  <div>
                    <label
                      htmlFor="inquiry-village"
                      className="block text-sm font-bold text-navy-950"
                    >
                      {t.inquiry.villageLabel}{' '}
                      <span className="text-red-600">{t.inquiry.requiredMark}</span>
                    </label>
                    <input
                      id="inquiry-village"
                      name="village"
                      type="text"
                      required
                      value={village}
                      onChange={(e) => {
                        setVillage(e.target.value);
                        clearFieldError('village');
                      }}
                      placeholder={t.inquiry.villagePlaceholder}
                      className={inputBase}
                    />
                    {renderFieldError('village')}
                  </div>
                </div>

                {/* Service Needed */}
                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="block text-sm font-bold text-navy-950"
                  >
                    {t.inquiry.serviceLabel}{' '}
                    <span className="text-red-600">{t.inquiry.requiredMark}</span>
                  </label>
                  <select
                    id="inquiry-service"
                    name="service"
                    required
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      clearFieldError('service');
                    }}
                    className={inputBase}
                  >
                    <option value="">{t.inquiry.servicePlaceholder}</option>
                    {serviceOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                    <option value={t.inquiry.serviceOther}>
                      {t.inquiry.serviceOther}
                    </option>
                  </select>
                  {renderFieldError('service')}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-sm font-bold text-navy-950"
                  >
                    {t.inquiry.messageLabel}{' '}
                    <span className="text-red-600">{t.inquiry.requiredMark}</span>
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      clearFieldError('message');
                    }}
                    placeholder={t.inquiry.messagePlaceholder}
                    className={`${inputBase} min-h-[116px] resize-y`}
                  />
                  {renderFieldError('message')}
                </div>

                {/* Consent checkbox */}
                <div>
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-slate-50 p-3.5">
                    <input
                      id="inquiry-consent"
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        clearFieldError('consent');
                      }}
                      className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-navy-800 focus:ring-saffron-500"
                    />
                    <span className="text-sm font-medium leading-snug text-slate-800">
                      {t.inquiry.consentLabel}
                    </span>
                  </label>
                  {renderFieldError('consent')}
                </div>

                {/* Submit + Gmail fallback row */}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    id="inquiry-submit-btn"
                    disabled={submitting}
                    className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2.5 rounded-2xl bg-saffron-500 px-6 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-saffron-600 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>{t.inquiry.submittingBtn}</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        <span>{t.inquiry.submitBtn}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={buildGmailComposeUrl(composeSubject, composeBody)}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="inquiry-gmail-fallback"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-navy-200 bg-white px-5 py-3 text-sm font-bold text-navy-900 transition hover:bg-navy-50"
                  >
                    <Mail className="h-4 w-4 text-saffron-600" />
                    <span>{t.inquiry.gmailFallbackBtn}</span>
                  </a>
                </div>

                <p className="text-center text-xs text-slate-500 sm:text-left">
                  {t.inquiry.gmailFallbackHint}{' '}
                  <a
                    href={buildMailtoUrl(composeSubject, composeBody)}
                    className="font-semibold text-navy-700 underline underline-offset-2 hover:text-navy-950"
                  >
                    {t.inquiry.mailtoFallbackBtn}
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
