import { Link } from 'react-router-dom';
import { MoveRight, ShieldCheck } from 'lucide-react';
import HeroSlider from '@/components/HeroSlider';
import { useLanguage } from '@/context/LanguageContext';
import { t, translations } from '@/i18n/translations';

export default function Home() {
  const { language, dir } = useLanguage();
  const tr = translations;

  return (
    <>
      <HeroSlider />

      {/* Standards trust bar */}
      <section className="border-b border-charcoal-100 bg-white">
        <div className="container-gtf py-10">
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-charcoal-400">
            {t(tr.hero.standardsTitle, language)}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:gap-x-14">
            {tr.standards.map((std) => (
              <span
                key={std}
                className="text-xl font-extrabold tracking-wide text-charcoal-300 transition-colors duration-300 hover:text-brand-500 sm:text-2xl"
              >
                {std}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About overview */}
      <section className="bg-surface">
        <div className="container-gtf grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-2xl shadow-charcoal-900/20">
              <img
                src="https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=1600&q=80"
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
                  <dd className="text-2xl font-extrabold text-charcoal-900 sm:text-3xl">
                    {stat.value}
                  </dd>
                  <dd className="mt-1 text-xs font-medium text-charcoal-500 sm:text-sm">
                    {t(stat.label, language)}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/about" className="btn-primary group">
                {t(tr.about.cta, language)}
                <MoveRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
              <Link to="/contact" className="btn-outline">
                {t(tr.nav.contact, language)}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
