import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, MoveRight, Phone } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { BlurReveal, Stagger, StaggerItem } from '@/components/Motion';
import { useLanguage } from '@/context/LanguageContext';
import { services, t, translations } from '@/i18n/translations';

export default function Services() {
  const { language } = useLanguage();
  const tr = translations.servicesPage;
  const standards = translations.standards;

  return (
    <>
      <PageHeader
        title={tr.title}
        eyebrow={tr.eyebrow}
        subtitle={tr.subtitle}
        section={{ en: 'Services', ar: 'الخدمات' }}
        image="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2400&q=85"
      />

      {/* Division overview cards */}
      <section className="engineering-grid bg-surface py-20 sm:py-24">
        <div className="container-gtf">
          <BlurReveal>
            <p className="section-eyebrow">{t(tr.overviewEyebrow, language)}</p>
            <h2 className="section-title mt-3">{t(tr.overviewTitle, language)}</h2>
          </BlurReveal>
          <Stagger className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const content = tr.divisionContent.find((d) => d.id === service.id);
              return (
                <StaggerItem key={service.id}>
                  <motion.div whileHover={{ y: -6 }} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal-100 bg-white shadow-sm transition-shadow duration-300 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/10">
                    <Link to={service.path}>
                      <div className="relative h-44 overflow-hidden">
                        <img src={content?.image} alt={t(service.title, language)} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/75 to-transparent" />
                        <div className="absolute bottom-4 start-5 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500 text-white shadow-lg">
                          <service.icon className="h-5 w-5" />
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-lg font-bold text-charcoal-900 transition-colors group-hover:text-brand-600">{t(service.title, language)}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-charcoal-500">{t(service.short, language)}</p>
                        <div className="mt-5 flex items-center gap-2 text-sm font-bold text-brand-600">
                          {t(tr.explore, language)}
                          <MoveRight className="h-4 w-4 rtl:rotate-180" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Alternating image-text showcase blocks */}
      {services.map((service, index) => {
        const content = tr.divisionContent.find((d) => d.id === service.id);
        if (!content) return null;
        const reverse = index % 2 === 1;
        return (
          <section key={service.id} className={index % 2 === 0 ? 'engineering-grid bg-white py-20 sm:py-24' : 'bg-surface py-20 sm:py-24'}>
            <div className="container-gtf">
              <BlurReveal>
                <div className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${reverse ? 'lg:grid-flow-dense' : ''}`}>
                  <div className={reverse ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                        <service.icon className="h-6 w-6" />
                      </span>
                      <span className="text-4xl font-extrabold text-brand-200">0{index + 1}</span>
                    </div>
                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-charcoal-900 sm:text-4xl">{t(service.title, language)}</h2>
                    <p className="mt-4 text-base leading-[1.8] text-charcoal-600">{t(service.short, language)}</p>
                    <div className="mt-7">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal-400">{t(tr.capabilities, language)}</p>
                      <ul className="mt-4 space-y-3">
                        {content.capabilities.map((cap) => (
                          <li key={cap.en} className="flex items-start gap-3 text-sm font-medium text-charcoal-700">
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                            <span>{t(cap, language)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-7">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal-400">{t(tr.standards, language)}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {standards.map((std) => (
                          <span key={std} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">{std}</span>
                        ))}
                      </div>
                    </div>
                    <Link to={service.path} className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#5CA941] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#5CA941]/30 transition-all duration-300 hover:bg-[#4A8C33]">
                      {t(tr.explore, language)}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 rtl:rotate-[-90deg] rtl:group-hover:-translate-x-1" />
                    </Link>
                  </div>
                  <div className={`relative ${reverse ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    <div className="overflow-hidden rounded-2xl shadow-2xl shadow-charcoal-900/20">
                      <img src={content.image} alt={t(service.title, language)} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                    </div>
                    <div className="absolute -bottom-5 rounded-xl bg-charcoal-900 px-5 py-3 text-white shadow-lg ltr:-right-3 rtl:-left-3 sm:ltr:-right-5 sm:rtl:-left-5">
                      <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-400">
                        <service.icon className="h-4 w-4" />
                        GTF
                      </span>
                    </div>
                  </div>
                </div>
              </BlurReveal>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <BlurReveal>
        <section className="bg-brand-500 py-12 sm:py-16">
          <div className="container-gtf flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl text-white">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t(translations.home.ctaTitle, language)}</h2>
              <p className="mt-3 text-brand-100">{t(translations.home.ctaBody, language)}</p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-brand-700 transition-all duration-300 hover:bg-brand-50">
                {t(translations.home.requestQuote, language)}
                <MoveRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <a href={translations.contact.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-brand-600 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-brand-700">
                <Phone className="h-4 w-4" />
                <span dir="ltr">{translations.contact.phone}</span>
              </a>
            </div>
          </div>
        </section>
      </BlurReveal>
    </>
  );
}
