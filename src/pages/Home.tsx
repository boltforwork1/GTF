import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, MoveRight, Phone, ShieldCheck } from 'lucide-react';
import HeroSlider from '@/components/HeroSlider';
import { useLanguage } from '@/context/LanguageContext';
import { services, t, translations } from '@/i18n/translations';

export default function Home() {
  const { language } = useLanguage();
  const tr = translations;

  return (
    <>
      <HeroSlider />

      <section className="border-b border-charcoal-100 bg-white">
        <div className="container-gtf py-10">
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-charcoal-400">
            {t(tr.hero.standardsTitle, language)}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:gap-x-14">
            {tr.standards.map((standard) => (
              <span
                key={standard}
                className="text-xl font-extrabold tracking-wide text-charcoal-300 transition-colors duration-300 hover:text-brand-500 sm:text-2xl"
              >
                {standard}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="container-gtf grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-2xl shadow-charcoal-900/20">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80"
                alt={t(tr.about.title, language)}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 rounded-xl bg-brand-500 px-6 py-4 text-white shadow-lg shadow-brand-500/30 ltr:-right-4 rtl:-left-4 sm:ltr:-right-6 sm:rtl:-left-6">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-8 w-8" />
                <div>
                  <p className="text-2xl font-extrabold leading-none">15+</p>
                  <p className="mt-1 text-xs font-medium text-brand-100">
                    {language === 'ar' ? 'سنة من الخبرة' : 'Years of Experience'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="section-eyebrow">{t(tr.about.eyebrow, language)}</p>
            <h2 className="section-title mt-3">{t(tr.about.title, language)}</h2>
            <p className="mt-5 text-base leading-[1.8] text-charcoal-600 sm:text-lg">
              {t(tr.about.body, language)}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {tr.about.stats.map((stat) => (
                <div key={stat.value} className="border-s-2 border-brand-500 ps-4">
                  <dt className="sr-only">{t(stat.label, language)}</dt>
                  <dd className="text-2xl font-extrabold text-charcoal-900 sm:text-3xl">{stat.value}</dd>
                  <dd className="mt-1 text-xs font-medium text-charcoal-500 sm:text-sm">{t(stat.label, language)}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/about" className="btn-primary group">
                {t(tr.about.cta, language)}
                <MoveRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
              <Link to="/contact" className="btn-outline">{t(tr.nav.contact, language)}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-gtf">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="section-eyebrow">{t(tr.home.servicesEyebrow, language)}</p>
              <h2 className="section-title mt-3">{t(tr.home.servicesTitle, language)}</h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-charcoal-500 lg:text-end rtl:lg:text-start">
              {t(tr.home.servicesBody, language)}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {tr.home.serviceCards.map((card) => {
              const service = services.find((item) => item.id === card.id);
              if (!service) return null;
              return (
                <Link
                  key={card.id}
                  to={service.path}
                  className="group overflow-hidden rounded-2xl border border-charcoal-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/10"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={card.image}
                      alt={t(service.title, language)}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 to-transparent" />
                    <div className="absolute bottom-4 start-5 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500 text-white shadow-lg">
                      <service.icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="absolute end-5 top-5 h-5 w-5 text-white opacity-70 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-brand-300 rtl:rotate-[-90deg]" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-charcoal-900 transition-colors group-hover:text-brand-600">
                      {t(service.title, language)}
                    </h3>
                    <p className="mt-3 min-h-[3rem] text-sm leading-relaxed text-charcoal-500">
                      {t(card.summary, language)}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {card.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center gap-2 text-sm font-bold text-brand-600">
                      {t(tr.home.viewDetails, language)}
                      <MoveRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-charcoal-900 py-20 text-white sm:py-24">
        <div className="container-gtf grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="section-eyebrow !text-brand-400">{t(tr.home.advantagesEyebrow, language)}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t(tr.home.advantagesTitle, language)}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal-300">
              {t(tr.home.advantagesBody, language)}
            </p>
            <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-brand-300">
              <span className="h-px w-10 bg-brand-500" />
              ASTM · BS · AASHTO · ISO
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {tr.home.advantages.map((advantage) => (
              <div key={advantage.title.en} className="border-t border-charcoal-700 pt-5">
                <CheckCircle2 className="h-6 w-6 text-brand-400" />
                <h3 className="mt-4 text-lg font-bold text-white">{t(advantage.title, language)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-300">{t(advantage.body, language)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-500 py-12 sm:py-16">
        <div className="container-gtf flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl text-white">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t(tr.home.ctaTitle, language)}</h2>
            <p className="mt-3 text-brand-100">{t(tr.home.ctaBody, language)}</p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-brand-700 shadow-sm transition-all duration-300 hover:bg-brand-50 hover:shadow-lg">
              {t(tr.home.requestQuote, language)}
              <MoveRight className="h-5 w-5 rtl:rotate-180" />
            </Link>
            <a href={tr.contact.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-brand-600 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-brand-700">
              <Phone className="h-4 w-4" />
              <span dir="ltr">{t(tr.home.call, language)}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
