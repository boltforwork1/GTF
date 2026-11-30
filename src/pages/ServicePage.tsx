import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, MoveRight, Phone } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import ServiceDetails from '@/components/ServiceDetails';
import { BlurReveal, Stagger, StaggerItem } from '@/components/Motion';
import { useLanguage } from '@/context/LanguageContext';
import { services, t, type Service } from '@/i18n/translations';
import { serviceContent } from '@/i18n/serviceContent';

const labels = {
  services: { en: 'All Services', ar: 'جميع الخدمات' },
  quoteTitle: { en: 'Need a Quote for this Service?', ar: 'هل تحتاج عرض سعر لهذه الخدمة؟' },
  quoteBody: { en: 'Tell us about your scope and our engineering team will help you plan the right next step.', ar: 'أخبرنا عن نطاق عملك وسيساعدك فريقنا الهندسي في تحديد الخطوة المناسبة.' },
  request: { en: 'Request a Quote', ar: 'اطلب عرض سعر' },
  whatsapp: { en: 'WhatsApp us', ar: 'تواصل عبر واتساب' },
  call: { en: 'Call us directly', ar: 'اتصل بنا مباشرة' },
  other: { en: 'Explore another service', ar: 'اكتشف خدمة أخرى' },
};

export default function ServicePage({ service }: { service: Service }) {
  const { language } = useLanguage();
  const content = serviceContent[service.id];

  return (
    <>
      <PageHeader
        title={service.title}
        eyebrow={{ en: 'Our Services', ar: 'خدماتنا' }}
        subtitle={service.short}
        section={{ en: 'Services', ar: 'الخدمات' }}
        image={content.heroImage}
      />

      <section className="engineering-grid bg-surface">
        <div className="container-gtf grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:items-start">
          <BlurReveal direction="right" className="min-w-0 lg:col-span-9 rounded-2xl border border-charcoal-100 bg-white p-6 shadow-sm sm:p-10">
            <ServiceDetails service={service} />
          </BlurReveal>

          <Stagger className="space-y-6 lg:col-span-3 lg:sticky lg:top-28">
            <StaggerItem className="rounded-2xl border border-charcoal-100 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-charcoal-500">{t(labels.services, language)}</h2>
              <nav className="mt-4 space-y-1" aria-label={t(labels.services, language)}>
                {services.map((item) => {
                  const active = item.id === service.id;
                  return (
                    <Link
                      key={item.id}
                      to={item.path}
                      className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition-colors ${active ? 'bg-brand-50 text-brand-700' : 'text-charcoal-600 hover:bg-charcoal-50 hover:text-brand-600'}`}
                    >
                      <item.icon className={`h-5 w-5 shrink-0 ${active ? 'text-brand-500' : 'text-charcoal-400'}`} />
                      <span>{t(item.title, language)}</span>
                    </Link>
                  );
                })}
              </nav>
            </StaggerItem>

            <StaggerItem className="relative overflow-hidden rounded-2xl bg-charcoal-900 p-6 text-white shadow-lg shadow-charcoal-900/15">
              <div className="pointer-events-none absolute inset-0 section-glow opacity-60" />
              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-500"><service.icon className="h-5 w-5" /></div>
                <h2 className="mt-5 text-xl font-bold">{t(labels.quoteTitle, language)}</h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-300">{t(labels.quoteBody, language)}</p>
                <Link to="/contact" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-600">
                  {t(labels.request, language)}
                  <MoveRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
                <div className="mt-5 space-y-3 border-t border-charcoal-700 pt-5 text-sm">
                  <a href="tel:+966530575880" className="flex items-center gap-3 text-charcoal-200 transition-colors hover:text-brand-300"><Phone className="h-4 w-4 text-brand-400" /><span dir="ltr">+966 53 057 5880</span></a>
                  <a href="https://wa.me/966530575880" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-charcoal-200 transition-colors hover:text-brand-300"><MessageCircle className="h-4 w-4 text-brand-400" />{t(labels.whatsapp, language)}</a>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem><p className="px-2 text-center text-xs font-semibold uppercase tracking-[0.16em] text-charcoal-400">{t(labels.other, language)}</p></StaggerItem>
          </Stagger>
        </div>
      </section>
    </>
  );
}
