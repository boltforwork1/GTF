import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import type { Bilingual } from '@/i18n/translations';

interface PageHeaderProps {
  title: Bilingual;
  subtitle?: Bilingual;
  eyebrow?: Bilingual;
}

export default function PageHeader({ title, subtitle, eyebrow }: PageHeaderProps) {
  const { language } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-charcoal-900 pb-16 pt-36 sm:pb-20 sm:pt-44">
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #5CA941 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="container-gtf relative">
        {eyebrow && (
          <p className="section-eyebrow !text-brand-400">{eyebrow[language]}</p>
        )}
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          {title[language]}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal-300">
            {subtitle[language]}
          </p>
        )}
        <nav className="mt-6 flex items-center gap-1.5 text-sm text-charcoal-400">
          <Link to="/" className="transition-colors hover:text-brand-400">
            {language === 'ar' ? 'الرئيسية' : 'Home'}
          </Link>
          <ChevronRight className="h-4 w-4 rtl:rotate-180" />
          <span className="text-charcoal-200">{title[language]}</span>
        </nav>
      </div>
    </section>
  );
}
