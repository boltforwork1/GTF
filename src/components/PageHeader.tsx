import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { useLanguage } from '@/context/LanguageContext';
import type { Bilingual } from '@/i18n/translations';

interface PageHeaderProps {
  title: Bilingual;
  subtitle?: Bilingual;
  eyebrow?: Bilingual;
  section?: Bilingual;
  image?: string;
}

export default function PageHeader({ title, subtitle, eyebrow, section, image }: PageHeaderProps) {
  const { language } = useLanguage();
  const homeLabel = language === 'ar' ? 'الرئيسية' : 'Home';
  const servicesLabel = language === 'ar' ? 'الخدمات' : 'Services';

  return (
    <section className="relative overflow-hidden bg-charcoal-900 pb-16 pt-36 sm:pb-20 sm:pt-44">
      {image ? (
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : null}
      <div className="absolute inset-0 bg-charcoal-900/85" />
      {image ? <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/95 via-charcoal-900/85 to-charcoal-900/60" /> : null}
      {!image ? (
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #5CA941 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />
      ) : null}
      <div className="container-gtf relative">
        <Reveal>
          {eyebrow && <p className="section-eyebrow !text-brand-400">{eyebrow[language]}</p>}
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {title[language]}
          </h1>
          {subtitle && <p className="mt-4 max-w-3xl text-lg leading-relaxed text-charcoal-100">{subtitle[language]}</p>}
          <nav className="mt-6 flex flex-wrap items-center gap-1.5 text-sm text-charcoal-300" aria-label="Breadcrumb">
            <Link to="/" className="transition-colors hover:text-brand-400">{homeLabel}</Link>
            {section ? (
              <>
                <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                <span>{section[language] || servicesLabel}</span>
              </>
            ) : null}
            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
            <span className="text-white">{title[language]}</span>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
