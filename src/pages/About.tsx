import { Building2, Globe2, Lightbulb, ShieldCheck, Target, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import PageHeader from '@/components/PageHeader';
import { Reveal, Stagger, StaggerItem } from '@/components/Motion';
import { useLanguage } from '@/context/LanguageContext';
import { t, translations } from '@/i18n/translations';

const aboutPage = {
  profileEyebrow: { en: 'Company profile', ar: 'نبذة عن الشركة' },
  profileTitle: { en: 'Engineering confidence from the ground up', ar: 'ثقة هندسية تبدأ من الأرض' },
  profileBody: {
    en: 'GTF (Geotechnical Testing and Foundation) is a professional quality geotechnical and foundation engineering firm aiming to be among the leading geotechnical investigation and construction material testing organizations in the Kingdom of Saudi Arabia. We combine technical discipline, practical field experience, and a clear understanding of project priorities to deliver information that stands up to scrutiny.',
    ar: 'GTF (الاستكشافات الجيوتقنية والأساسات) هي شركة هندسية متخصصة في الجودة في مجال هندسة الجيوتقني والأساسات، وتهدف إلى أن تكون من بين المؤسسات الرائدة في الاستكشافات الجيوتقنية واختبارات مواد البناء في المملكة العربية السعودية. نجمع بين الانضباط الفني والخبرة العملية في الميدان والفهم الواضح لأولويات المشاريع لتقديم معلومات موثوقة.',
  },
  coverageEyebrow: { en: 'Coverage & sectors', ar: 'التغطية والقطاعات' },
  coverageTitle: { en: 'Local reach. Kingdom-wide capability.', ar: 'انتشار محلي. قدرة على مستوى المملكة.' },
  coverageBody: {
    en: 'With offices and testing facilities in the Eastern Province, GTF provides full coverage across Saudi Arabia. We support government departments and private sector clients on small and large-scale projects, adapting our field teams, laboratories, and reporting to the needs of each assignment.',
    ar: 'من خلال مكاتب ومرافق اختبار في المنطقة الشرقية، توفر GTF تغطية كاملة في جميع أنحاء المملكة العربية السعودية. ندعم الجهات الحكومية وعملاء القطاع الخاص في المشاريع الصغيرة والكبيرة، ونكيف فرقنا الميدانية ومعاملنا وتقاريرنا وفقاً لاحتياجات كل مهمة.',
  },
  missionEyebrow: { en: 'Mission & continuous innovation', ar: 'رسالتنا والابتكار المستمر' },
  missionTitle: { en: 'Responsive by design, rigorous by nature', ar: 'استجابة مدروسة وانضباط راسخ' },
  missionBody: {
    en: 'Our mission is to deliver timely response, safe execution, and cost-effective engineering solutions. We constantly evaluate and develop new testing methods to keep pace with industry advancements, while protecting the consistency and traceability our clients expect from every result.',
    ar: 'تتمثل رسالتنا في تقديم استجابة سريعة وتنفيذ آمن وحلول هندسية فعالة من حيث التكلفة. نقوم باستمرار بتقييم وتطوير طرق اختبار جديدة لمواكبة تطورات الصناعة، مع الحفاظ على الاتساق وقابلية التتبع التي يتوقعها عملاؤنا من كل نتيجة.',
  },
  standardsEyebrow: { en: 'Standards we work to', ar: 'المعايير التي نعمل وفقها' },
  standardsTitle: { en: 'A quality system built for trust', ar: 'نظام جودة مبني على الثقة' },
  standardsBody: { en: 'Our work is aligned with recognized international standards and customer-specific procedures.', ar: 'تتوافق أعمالنا مع المعايير العالمية المعترف بها وإجراءات العملاء الخاصة.' },
  values: [
    { title: { en: 'Technical quality', ar: 'الجودة الفنية' }, body: { en: 'Clear methods, controlled processes, and dependable records.', ar: 'أساليب واضحة وعمليات مضبوطة وسجلات موثوقة.' }, icon: ShieldCheck },
    { title: { en: 'Client partnership', ar: 'شراكة العميل' }, body: { en: 'Practical communication from first brief to final report.', ar: 'تواصل عملي من أول موجز حتى التقرير النهائي.' }, icon: Users },
    { title: { en: 'Responsible delivery', ar: 'تنفيذ مسؤول' }, body: { en: 'Safe, timely decisions that respect project realities.', ar: 'قرارات آمنة وفي موعدها تراعي واقع المشروع.' }, icon: Target },
  ],
};

export default function About() {
  const { language } = useLanguage();
  const tr = translations;

  return (
    <>
      <PageHeader
        title={{ en: 'About Us', ar: 'من نحن' }}
        eyebrow={{ en: 'Geotechnical Testing and Foundation', ar: 'الاستكشافات الجيوتقنية والأساسات' }}
        subtitle={{ en: 'A professional engineering partner for the ground beneath every ambitious project.', ar: 'شريك هندسي متخصص للأرض التي تقوم عليها كل المشاريع الطموحة.' }}
        image="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2400&q=85"
      />

      <section className="engineering-grid bg-white">
        <div className="container-gtf grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal direction="left">
            <p className="section-eyebrow">{t(aboutPage.profileEyebrow, language)}</p>
            <h2 className="section-title mt-3">{t(aboutPage.profileTitle, language)}</h2>
            <p className="mt-5 text-base leading-[1.9] text-charcoal-600 sm:text-lg">{t(aboutPage.profileBody, language)}</p>
            <Stagger className="mt-8 grid gap-4 sm:grid-cols-3">
              {aboutPage.values.map((value) => (
                <StaggerItem key={value.title.en}>
                  <motion.div whileHover={{ y: -4 }} className="rounded-xl border border-charcoal-100 bg-surface p-4 transition-shadow duration-300 hover:shadow-lg hover:shadow-brand-900/5">
                    <value.icon className="h-6 w-6 text-brand-500" />
                    <h3 className="mt-3 text-sm font-bold text-charcoal-900">{t(value.title, language)}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal-500">{t(value.body, language)}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>

          <Reveal direction="right" className="relative">
            <div className="overflow-hidden rounded-2xl shadow-2xl shadow-charcoal-900/15">
              <motion.img
                src="https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=1600&q=85"
                alt="GTF engineering team at work"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal-900/80 to-transparent p-6 pt-20 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">GTF</p>
              <p className="mt-1 text-lg font-bold">{language === 'ar' ? 'خبرة تبدأ من الأساس' : 'Expertise from the foundation up'}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="engineering-grid bg-surface">
        <div className="container-gtf grid gap-10 py-20 lg:grid-cols-2 lg:items-center">
          <Reveal direction="left" className="overflow-hidden rounded-2xl shadow-xl">
            <motion.img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=85"
              alt="Saudi construction project"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
          </Reveal>
          <Reveal direction="right">
            <p className="section-eyebrow">{t(aboutPage.coverageEyebrow, language)}</p>
            <h2 className="section-title mt-3">{t(aboutPage.coverageTitle, language)}</h2>
            <p className="mt-5 text-base leading-[1.9] text-charcoal-600">{t(aboutPage.coverageBody, language)}</p>
            <Stagger className="mt-8 grid gap-4 sm:grid-cols-2">
              <StaggerItem>
                <motion.div whileHover={{ y: -4 }} className="flex items-start gap-3 rounded-xl bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg"><Globe2 className="mt-0.5 h-6 w-6 shrink-0 text-brand-500" /><div><h3 className="font-bold text-charcoal-900">{language === 'ar' ? 'تغطية المملكة' : 'KSA coverage'}</h3><p className="mt-1 text-sm text-charcoal-500">{language === 'ar' ? 'من المنطقة الشرقية إلى جميع المناطق.' : 'From the Eastern Province to every region.'}</p></div></motion.div>
              </StaggerItem>
              <StaggerItem>
                <motion.div whileHover={{ y: -4 }} className="flex items-start gap-3 rounded-xl bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg"><Building2 className="mt-0.5 h-6 w-6 shrink-0 text-brand-500" /><div><h3 className="font-bold text-charcoal-900">{language === 'ar' ? 'كل القطاعات' : 'Every sector'}</h3><p className="mt-1 text-sm text-charcoal-500">{language === 'ar' ? 'جهات حكومية ومشاريع خاصة.' : 'Government and private projects.'}</p></div></motion.div>
              </StaggerItem>
            </Stagger>
          </Reveal>
        </div>
      </section>

      <section className="bg-charcoal-900 py-20 text-white section-glow sm:py-24">
        <div className="container-gtf grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal direction="left">
            <p className="section-eyebrow !text-brand-400">{t(aboutPage.missionEyebrow, language)}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t(aboutPage.missionTitle, language)}</h2>
            <p className="mt-5 max-w-xl text-base leading-[1.9] text-charcoal-300">{t(aboutPage.missionBody, language)}</p>
            <div className="mt-8 flex items-center gap-3 text-brand-300"><Lightbulb className="h-5 w-5" /><span className="text-sm font-semibold">{language === 'ar' ? 'نطور طرقنا باستمرار' : 'Always improving our methods'}</span></div>
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {tr.standards.map((standard) => (
              <StaggerItem key={standard}>
                <motion.div whileHover={{ y: -4, borderColor: '#5CA941' }} className="flex min-h-28 items-center justify-center rounded-xl border border-charcoal-700 bg-charcoal-800 px-3 text-center text-xl font-extrabold text-brand-300 transition-colors">{standard}</motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="engineering-grid bg-white py-16">
        <div className="container-gtf text-center">
          <Reveal>
            <p className="section-eyebrow justify-center">{t(aboutPage.standardsEyebrow, language)}</p>
            <h2 className="section-title mt-3">{t(aboutPage.standardsTitle, language)}</h2>
            <p className="mx-auto mt-3 max-w-2xl text-charcoal-500">{t(aboutPage.standardsBody, language)}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
