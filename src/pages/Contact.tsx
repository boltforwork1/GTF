import { useState, type FormEvent } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { useLanguage } from '@/context/LanguageContext';
import { t, translations } from '@/i18n/translations';

export default function Contact() {
  const { language } = useLanguage();
  const tr = translations;
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  const labels = {
    name: { en: 'Full Name', ar: 'الاسم الكامل' },
    email: { en: 'Email Address', ar: 'البريد الإلكتروني' },
    phone: { en: 'Phone Number', ar: 'رقم الجوال' },
    message: { en: 'Your Message', ar: 'رسالتك' },
    send: { en: 'Send Message', ar: 'إرسال الرسالة' },
    sent: {
      en: 'Thank you. We will contact you shortly.',
      ar: 'شكراً لكم. سنتواصل معكم قريباً.',
    },
    namePh: { en: 'John Smith', ar: 'الاسم' },
    messagePh: { en: 'Tell us about your project...', ar: 'حدثنا عن مشروعك...' },
  };

  const label = (v: { en: string; ar: string }) => v[language];

  return (
    <>
      <PageHeader
        title={{ en: 'Contact Us', ar: 'اتصل بنا' }}
        eyebrow={{ en: 'Get in touch', ar: 'تواصل معنا' }}
        subtitle={{
          en: 'Request a quotation or speak with our engineering team about your project.',
          ar: 'اطلب عرض سعر أو تحدث مع فريقنا الهندسي بخصوص مشروعك.',
        }}
      />

      <section className="bg-surface">
        <div className="container-gtf grid gap-12 py-16 sm:py-20 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <a
              href={tr.contact.phoneHref}
              className="flex items-start gap-4 rounded-xl border border-charcoal-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <Phone className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-semibold text-charcoal-500">
                  {label({ en: 'Phone', ar: 'الهاتف' })}
                </p>
                <p dir="ltr" className="mt-1 text-lg font-bold text-charcoal-900">
                  {tr.contact.phone}
                </p>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-xl border border-charcoal-100 bg-white p-6 shadow-sm">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <Mail className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-semibold text-charcoal-500">
                  {label({ en: 'Email', ar: 'البريد الإلكتروني' })}
                </p>
                <p className="mt-1 text-lg font-bold text-charcoal-900">info@gtf.com.sa</p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-charcoal-100 bg-white p-6 shadow-sm">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <MapPin className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-semibold text-charcoal-500">
                  {label({ en: 'Head Office', ar: 'المقر الرئيسي' })}
                </p>
                <p className="mt-1 text-lg font-bold text-charcoal-900">
                  {t(tr.footer.location, language)}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-charcoal-100 bg-white p-8 shadow-sm lg:col-span-3">
            {sent ? (
              <div className="flex h-full min-h-64 flex-col items-center justify-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Send className="h-8 w-8" />
                </span>
                <p className="mt-6 text-xl font-bold text-charcoal-900">{label(labels.sent)}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-charcoal-700">
                      {label(labels.name)}
                    </label>
                    <input
                      id="name"
                      required
                      placeholder={label(labels.namePh)}
                      className="w-full rounded-lg border border-charcoal-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-charcoal-700">
                      {label(labels.phone)}
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      dir="ltr"
                      className="w-full rounded-lg border border-charcoal-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 rtl:text-right"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-charcoal-700">
                    {label(labels.email)}
                  </label>
                  <input
                    id="email"
                    type="email"
                    dir="ltr"
                    required
                    className="w-full rounded-lg border border-charcoal-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 rtl:text-right"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-charcoal-700">
                    {label(labels.message)}
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    placeholder={label(labels.messagePh)}
                    className="w-full resize-none rounded-lg border border-charcoal-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>
                <button type="submit" className="btn-primary group w-full sm:w-auto">
                  {label(labels.send)}
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
