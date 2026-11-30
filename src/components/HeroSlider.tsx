import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MoveRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { t, translations, type Bilingual } from '@/i18n/translations';

interface Slide {
  path: string;
  title: Bilingual;
  subtitle: Bilingual;
  image: string;
}

const AUTOPLAY_MS = 6000;

const slides: Slide[] = [
  {
    path: '/services/geotechnical-investigation',
    title: { en: 'Geotechnical Investigation', ar: 'الاستكشافات الجيوتقنية' },
    subtitle: {
      en: 'Surface & subsurface explorations, borehole drilling, and foundation design reports across KSA.',
      ar: 'استكشافات سطحية وباطنية، وحفر الآبار، وتقارير تصميم الأساسات في جميع أنحاء المملكة العربية السعودية.',
    },
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2400&q=85',
  },
  {
    path: '/services/material-testing',
    title: { en: 'Construction Material Testing', ar: 'اختبارات مواد البناء' },
    subtitle: {
      en: 'Certified laboratory & on-site testing for Concrete, Soil, Asphalt, Steel, Aggregates, and Water.',
      ar: 'اختبارات معتمدة في المعمل وفي الموقع للخرسانة والتربة والإسفلت والحديد والركام والمياه.',
    },
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2400&q=85',
  },
  {
    path: '/services/topographical-survey',
    title: {
      en: 'Topographical & Bathymetric Survey',
      ar: 'المسح الطبوغرافي والبحري',
    },
    subtitle: {
      en: 'Precision land surveying, 3D laser scanning, and multi-beam seabed mapping.',
      ar: 'رف مساحي دقيق، ومسح بالليزر ثلاثي الأبعاد، ورسم خرائط قاع البحر بحزمة متعددة الأشعة.',
    },
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2400&q=85',
  },
  {
    path: '/services/geological-studies',
    title: { en: 'Geological Studies', ar: 'الدراسات الجيولوجية' },
    subtitle: {
      en: 'Seismicity, fault investigations, rock rippability, and mineral resource exploration.',
      ar: 'النشاط الزلزالي، ودراسات الصدوع، وقابلية تقطيع الصخور، واستكشاف الثروات المعدنية.',
    },
    image:
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=2400&q=85',
  },
  {
    path: '/services/building-inspection',
    title: { en: 'Building Inspection Testing', ar: 'فحص واختبار المباني' },
    subtitle: {
      en: 'Structural core testing, rebar locating, and concrete crack monitoring.',
      ar: 'اختبار نوات الخرسانة، وتحديد مواقع حديد التسليح، ومراقبة التشققات الخرسانية.',
    },
    image:
      'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=2400&q=85',
  },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.35, ease: easeOut } },
};

export default function HeroSlider() {
  const { language, dir } = useLanguage();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    setActive((index + slides.length) % slides.length);
  }, []);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    timerRef.current = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [paused, active]);

  const PrevIcon = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const NextIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const activeSlide = slides[active];

  return (
    <section
      className="relative h-[88vh] min-h-[600px] w-full overflow-hidden bg-charcoal-900"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {slides.map((slide, i) => (
        <div
          key={slide.path}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === active ? 'z-10 opacity-100' : 'z-0 opacity-0'}`}
          aria-hidden={i !== active}
        >
          <img
            src={slide.image}
            alt={t(slide.title, language)}
            className={`h-full w-full object-cover ${i === active && !paused ? 'hero-ken-burns' : ''} ${i === active && paused ? 'hero-ken-burns hero-ken-burns-paused' : ''}`}
            loading={i === 0 ? 'eager' : 'lazy'}
          />
          <div className="absolute inset-0 bg-hero-gradient" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-charcoal-900/70 to-transparent" />
        </div>
      ))}

      <div className="container-gtf relative z-20 flex h-full items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="max-w-2xl pt-16"
          >
            <motion.p
              variants={itemVariants}
              className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm"
            >
              {t(translations.hero.badge, language)}
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              {t(activeSlide.title, language)}
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-xl text-base leading-relaxed text-charcoal-100 sm:text-lg"
            >
              {t(activeSlide.subtitle, language)}
            </motion.p>
            <motion.div variants={itemVariants} className="mt-8">
              <Link
                to={activeSlide.path}
                className="btn-primary group !px-7 !py-3.5 text-base"
              >
                {t(translations.hero.cta, language)}
                <MoveRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/20 bg-white/10 p-3 text-white backdrop-blur-md transition-all duration-300 hover:bg-brand-500 hover:border-brand-500 ltr:left-4 rtl:right-4 sm:ltr:left-8 sm:rtl:right-8"
      >
        <PrevIcon className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/20 bg-white/10 p-3 text-white backdrop-blur-md transition-all duration-300 hover:bg-brand-500 hover:border-brand-500 ltr:right-4 rtl:left-4 sm:ltr:right-8 sm:rtl:left-8"
      >
        <NextIcon className="h-6 w-6" />
      </button>

      <div className="absolute bottom-8 z-30 flex w-full items-center justify-center gap-3">
        {slides.map((slide, i) => (
          <button
            key={slide.path}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="group relative h-1.5 w-10 overflow-hidden rounded-full bg-white/30 transition-colors hover:bg-white/50"
          >
            <span
              key={`${i}-${active}-${paused}`}
              className={`absolute inset-y-0 bg-brand-400 ${i === active ? 'animate-progress-fill' : 'w-0'}`}
              style={
                i === active
                  ? { animationDuration: `${AUTOPLAY_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }
                  : undefined
              }
            />
          </button>
        ))}
      </div>
    </section>
  );
}
