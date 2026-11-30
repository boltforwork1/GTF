import { Link } from 'react-router-dom';
import { MoveRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { useLanguage } from '@/context/LanguageContext';
import { services, t, type Service } from '@/i18n/translations';

export default function ServicePage({ service }: { service: Service }) {
  const { language } = useLanguage();

  return (
    <>
      <PageHeader
        title={service.title}
        eyebrow={{ en: 'Our Services', ar: 'خدماتنا' }}
        subtitle={service.short}
      />
      <section className="bg-white">
        <div className="container-gtf py-20">
          <div className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border-2 border-dashed border-charcoal-200 bg-surface px-8 py-16 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <service.icon className="h-10 w-10" />
            </span>
            <h2 className="mt-6 text-2xl font-bold text-charcoal-900">
              {t(service.title, language)}
            </h2>
            <p className="mt-3 text-charcoal-500">
              {language === 'ar'
                ? 'سيتم إضافة المحتوى التفصيلي لهذه الخدمة قريباً.'
                : 'Detailed content for this service page is coming soon.'}
            </p>
            <Link to="/contact" className="btn-primary group mt-8">
              {language === 'ar' ? 'اطلب عرض سعر' : 'Request a Quotation'}
              <MoveRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>

          <div className="mt-16">
            <h3 className="text-center text-sm font-bold uppercase tracking-[0.25em] text-charcoal-400">
              {language === 'ar' ? 'خدماتنا الأخرى' : 'Our Other Services'}
            </h3>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services
                .filter((s) => s.id !== service.id)
                .map((s) => (
                  <Link
                    key={s.id}
                    to={s.path}
                    className="group rounded-xl border border-charcoal-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg"
                  >
                    <s.icon className="h-7 w-7 text-brand-500" />
                    <p className="mt-3 text-sm font-semibold text-charcoal-900 group-hover:text-brand-600">
                      {t(s.title, language)}
                    </p>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
