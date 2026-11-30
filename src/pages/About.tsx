import PageHeader from '@/components/PageHeader';
import { useLanguage } from '@/context/LanguageContext';
import { t, translations } from '@/i18n/translations';

export default function About() {
  const { language } = useLanguage();
  const tr = translations;

  return (
    <>
      <PageHeader
        title={{ en: 'About Us', ar: 'من نحن' }}
        eyebrow={{
          en: 'Geotechnical Testing and Foundation',
          ar: 'الاستكشافات الجيوتقنية والأساسات',
        }}
        subtitle={{
          en: 'A leading geotechnical and foundation engineering firm based in the Eastern Province, serving government and private sectors across Saudi Arabia.',
          ar: 'شركة رائدة في هندسة الجيوتقني والأساسات، يقع مقرها في المنطقة الشرقية، وتخدم القطاعين الحكومي والخاص في جميع أنحاء المملكة العربية السعودية.',
        }}
      />

      <section className="bg-white">
        <div className="container-gtf grid items-center gap-12 py-20 lg:grid-cols-2">
          <div>
            <p className="section-eyebrow">{t(tr.about.eyebrow, language)}</p>
            <h2 className="section-title mt-3">{t(tr.about.title, language)}</h2>
            <p className="mt-5 text-base leading-[1.8] text-charcoal-600 sm:text-lg">
              {t(tr.about.body, language)}
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80"
              alt="GTF engineers"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
