import { Building2, Clock, Globe2, Lightbulb, Microscope, ShieldCheck, Target, Users, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';
import PageHeader from '@/components/PageHeader';
import { BlurReveal, Reveal, Stagger, StaggerItem } from '@/components/Motion';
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
  valuesEyebrow: { en: 'Vision, Mission & Core Values', ar: 'الرؤية والرسالة والقيم الجوهرية' },
  valuesTitle: { en: 'What drives every decision we make', ar: 'ما يحرك كل قرار نتخذه' },
  valuesBody: { en: 'Our principles are not abstractions — they shape how we plan, execute, and deliver on every project.', ar: 'مبادئنا ليست تجريدات — بل تشكل كيف نخطط وننفذ ونسلم في كل مشروع.' },
  vision: { en: "To be the most trusted geotechnical and material testing partner for Saudi Arabia's mega-infrastructure and Vision 2030 developments.", ar: "أن نكون الشريك الأكثر ثقة في الاستكشافات الجيوتقنية واختبارات المواد لمشاريع البنية التحتية الكبرى وتطورات رؤية 2030 في المملكة." },
  mission: { en: 'To deliver timely, safe, and cost-effective engineering data that empowers confident design and construction decisions.', ar: 'تقديم بيانات هندسية سريعة وآمنة وفعالة من حيث التكلفة تمكن من قرارات تصميم وتنفيذ واثقة.' },
  values: [
    { title: { en: 'Technical Integrity', ar: 'النزاهة الفنية' }, body: { en: 'Clear methods, controlled processes, and dependable records that stand up to the highest scrutiny.', ar: 'أساليب واضحة وعمليات مضبوطة وسجلات موثوقة تصمد أمام أعلى مستويات التدقيق.' }, icon: ShieldCheck },
    { title: { en: 'Safety First — Zero-Incident Culture', ar: 'السلامة أولاً — ثقافة خالية من الحوادث' }, body: { en: 'Every field and lab operation follows strict HSE protocols with daily risk assessments and continuous training.', ar: 'تتبع كل عمليات الموقع والمعمل بروتوكولات صارمة للسلامة مع تقييمات مخاطر يومية وتدريب مستمر.' }, icon: Target },
    { title: { en: 'Timely & Cost-Effective Delivery', ar: 'تسليم سريع وفعال' }, body: { en: 'Safe, accurate engineering data delivered on schedule so decisions never wait on testing.', ar: 'بيانات هندسية آمنة ودقيقة تُسلّم في موعدها حتى لا تتأخر القرارات بسبب الاختبارات.' }, icon: Clock },
    { title: { en: 'Continuous Method Development', ar: 'تطوير مستمر للمنهجيات' }, body: { en: 'We constantly evaluate and develop new testing methods to keep pace with industry advancements.', ar: 'نقوم باستمرار بتقييم وتطوير طرق اختبار جديدة لمواكبة تطورات الصناعة.' }, icon: Lightbulb },
  ],
  capabilitiesEyebrow: { en: 'Laboratory & Field Capabilities', ar: 'قدرات المعمل والميدان' },
  capabilitiesTitle: { en: 'Accredited facilities, drilling fleet & experienced teams', ar: 'مرافق معتمدة وأسطول حفر وفرق ذات خبرة' },
  capabilitiesBody: {
    en: 'Our technical infrastructure spans accredited testing laboratories, a versatile drilling fleet, advanced surveying instruments, and a multidisciplinary team of geotechnical engineers, geologists, and inspectors.',
    ar: 'تمتد بنيتنا التقنية عبر معامل اختبار معتمدة وأسطول حفر متعدد وأجهزة مسح متقدمة وفريق متعدد التخصصات من مهندسي الجيوتقني والجيولوجيين والمفتشين.',
  },
  capabilities: [
    { title: { en: 'Accredited Testing Laboratories', ar: 'معامل اختبار معتمدة' }, body: { en: 'Fully equipped labs for soil, concrete, asphalt, steel, aggregates, water, and cement testing to international standards.', ar: 'معامل مجهزة بالكامل لاختبار التربة والخرسانة والإسفلت والحديد والركام والمياه والأسمنت وفقاً للمعايير العالمية.' }, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85' },
    { title: { en: 'Drilling Fleet & Field Equipment', ar: 'أسطول الحفر والمعدات الميدانية' }, body: { en: 'Rotary and core drilling rigs, SPT/CPT equipment, and mobile testing units ready for rapid site mobilization.', ar: 'حفر الدوران والنواة ومعدات SPT/CPT ووحدات اختبار متنقلة جاهزة للتعبئة السريعة للموقع.' }, image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1200&q=85' },
    { title: { en: 'Expert Engineering Team', ar: 'فريق هندسي خبير' }, body: { en: 'Geotechnical engineers, geologists, surveyors, and certified inspectors with decades of combined KSA project experience.', ar: 'مهندسو جيوتقني وجيولوجيون ومساحون ومفتشون معتمدون بعقود من الخبرة المشتركة في مشاريع المملكة.' }, image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=85' },
    { title: { en: 'Advanced Surveying Technology', ar: 'تقنية مسح متقدمة' }, body: { en: 'Total stations, 3D laser scanners, GPS/GNSS receivers, and multi-beam sonar for precise spatial data capture.', ar: 'محطات كاملة وماسحات ليزر ثلاثية الأبعاد ومستقبلات GPS/GNSS وسونار متعدد الأشعة لالتقاط بيانات مكانية دقيقة.' }, image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85' },
  ],
  qaEyebrow: { en: 'Quality Assurance & Standards', ar: 'ضمان الجودة والمعايير' },
  qaTitle: { en: 'A quality system built for trust', ar: 'نظام جودة مبني على الثقة' },
  qaBody: { en: 'Every test, every report, and every field operation is governed by documented quality procedures and regular equipment calibration to internationally recognized standards.', ar: 'كل اختبار وكل تقرير وكل عملية ميدانية تحكمها إجراءات جودة موثقة ومعايرة منتظمة للمعدات وفقاً لمعايير عالمية معترف بها.' },
  qaPoints: [
    { title: { en: 'Calibrated Equipment', ar: 'معدات معايرة' }, body: { en: 'All instruments are regularly calibrated to national and international reference standards for accurate, traceable results.', ar: 'تتم معايرة جميع الأجهزة بانتظام وفقاً لمعايير المرجعية الوطنية والدولية لنتائج دقيقة وقابلة للتتبع.' } },
    { title: { en: 'Documented Procedures', ar: 'إجراءات موثقة' }, body: { en: 'Every test method follows written, controlled procedures with full traceability from sample to report.', ar: 'تتبع كل طريقة اختبار إجراءات مكتوبة ومضبوطة مع قابلية تتبع كاملة من العينة إلى التقرير.' } },
    { title: { en: 'Accurate Reporting', ar: 'تقارير دقيقة' }, body: { en: 'Reports are reviewed and validated by senior engineers before issuance, ensuring defensibility and clarity.', ar: 'تُراجع التقارير وتُتحقق من قبل مهندسين كبار قبل الإصدار، مما يضمن موثوقيتها ووضوحها.' } },
    { title: { en: 'Continuous Improvement', ar: 'تحسين مستمر' }, body: { en: 'We evaluate and develop new methods to keep pace with evolving standards and client expectations.', ar: 'نقوم بتقييم وتطوير طرق جديدة لمواكبة المعايير المتطورة وتوقعات العملاء.' } },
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

      {/* Company story & KSA footprint */}
      <section className="engineering-grid bg-white">
        <div className="container-gtf grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <BlurReveal direction="left">
            <p className="section-eyebrow">{t(aboutPage.profileEyebrow, language)}</p>
            <h2 className="section-title mt-3">{t(aboutPage.profileTitle, language)}</h2>
            <p className="mt-5 text-base leading-[1.9] text-charcoal-600 sm:text-lg">{t(aboutPage.profileBody, language)}</p>
            <div className="mt-6 rounded-xl border-s-4 border-brand-500 bg-brand-50/50 p-5">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-600">{language === 'ar' ? 'الرؤية' : 'Vision'}</p>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-700">{t(aboutPage.vision, language)}</p>
            </div>
            <div className="mt-4 rounded-xl border-s-4 border-brand-500 bg-brand-50/50 p-5">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-600">{language === 'ar' ? 'الرسالة' : 'Mission'}</p>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-700">{t(aboutPage.mission, language)}</p>
            </div>
          </BlurReveal>

          <BlurReveal direction="right" className="relative">
            <div className="overflow-hidden rounded-2xl shadow-2xl shadow-charcoal-900/15">
              <motion.img
                src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1600&q=85"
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
          </BlurReveal>
        </div>
      </section>

      {/* Coverage */}
      <section className="engineering-grid bg-surface">
        <div className="container-gtf grid gap-10 py-20 lg:grid-cols-2 lg:items-center">
          <BlurReveal direction="left" className="overflow-hidden rounded-2xl shadow-xl">
            <motion.img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=85"
              alt="Saudi construction project"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
          </BlurReveal>
          <BlurReveal direction="right">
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
          </BlurReveal>
        </div>
      </section>

      {/* Vision, Mission & Core Values cards */}
      <section className="bg-charcoal-900 py-20 text-white section-glow sm:py-24">
        <div className="container-gtf">
          <BlurReveal>
            <p className="section-eyebrow !text-brand-400">{t(aboutPage.valuesEyebrow, language)}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t(aboutPage.valuesTitle, language)}</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-300">{t(aboutPage.valuesBody, language)}</p>
          </BlurReveal>
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPage.values.map((value) => (
              <StaggerItem key={value.title.en} className="h-full">
                <motion.div whileHover={{ y: -6 }} className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-brand-400/40 hover:bg-white/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500 text-white shadow-lg shadow-brand-500/20">
                    <value.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">{t(value.title, language)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-300">{t(value.body, language)}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Laboratory & Field Capabilities Showcase */}
      <section className="engineering-grid bg-white py-20 sm:py-24">
        <div className="container-gtf">
          <BlurReveal>
            <p className="section-eyebrow">{t(aboutPage.capabilitiesEyebrow, language)}</p>
            <h2 className="section-title mt-3">{t(aboutPage.capabilitiesTitle, language)}</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-600">{t(aboutPage.capabilitiesBody, language)}</p>
          </BlurReveal>
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {aboutPage.capabilities.map((cap) => (
              <StaggerItem key={cap.title.en} className="h-full">
                <motion.div whileHover={{ y: -6 }} className="group h-full overflow-hidden rounded-2xl border border-charcoal-100 bg-white shadow-sm transition-shadow duration-300 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/10">
                  <div className="relative h-40 overflow-hidden">
                    <img src={cap.image} alt={t(cap.title, language)} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 to-transparent" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-charcoal-900">{t(cap.title, language)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-500">{t(cap.body, language)}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Quality Assurance & Standards Compliance */}
      <section className="engineering-grid bg-surface py-20 sm:py-24">
        <div className="container-gtf">
          <BlurReveal>
            <p className="section-eyebrow">{t(aboutPage.qaEyebrow, language)}</p>
            <h2 className="section-title mt-3">{t(aboutPage.qaTitle, language)}</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-600">{t(aboutPage.qaBody, language)}</p>
          </BlurReveal>

          <BlurReveal delay={0.1} className="mt-10">
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-7">
              {tr.standards.map((standard) => (
                <div key={standard} className="flex items-center justify-center rounded-xl border border-charcoal-200 bg-white py-6 text-center text-lg font-extrabold tracking-wider text-charcoal-700 shadow-sm transition-colors hover:border-brand-400 hover:text-brand-600">
                  {standard}
                </div>
              ))}
            </div>
          </BlurReveal>

          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPage.qaPoints.map((point) => (
              <StaggerItem key={point.title.en} className="h-full">
                <motion.div whileHover={{ y: -4 }} className="h-full rounded-2xl border border-charcoal-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Microscope className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-charcoal-900">{t(point.title, language)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-500">{t(point.body, language)}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
