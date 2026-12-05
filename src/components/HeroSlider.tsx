import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MoveRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { t, translations, type Bilingual } from '@/i18n/translations';

const FALLBACK_IMAGE =
  'https://images.pexels.com/photos/7910062/pexels-photo-7910062.jpeg?auto=compress&cs=tinysrgb&w=2400';

interface Slide {
  path: string;
  eyebrow: Bilingual;
  title: Bilingual;
  subtitle: Bilingual;
  image: string;
}

const AUTOPLAY_MS = 6000;

const slides: Slide[] = [
  {
    path: '/services/geotechnical-investigation',
    eyebrow: { en: 'Geotechnical Excellence', ar: 'التميز الجيوتقني' },
    title: { en: 'Geotechnical Investigation', ar: 'الاستكشافات الجيوتقنية' },
    subtitle: {
      en: 'Surface & subsurface explorations, borehole drilling, and foundation design reports across KSA.',
      ar: 'استكشافات سطحية وباطنية، وحفر الآبار، وتقارير تصميم الأساسات في جميع أنحاء المملكة العربية السعودية.',
    },
    image:
      'https://images.pexels.com/photos/7910062/pexels-photo-7910062.jpeg?auto=compress&cs=tinysrgb&w=2400',
  },
  {
    path: '/services/material-testing',
    eyebrow: { en: 'Certified Laboratory', ar: 'معمل معتمد' },
    title: { en: 'Construction Material Testing', ar: 'اختبارات مواد البناء' },
    subtitle: {
      en: 'Certified laboratory & on-site testing for Concrete, Soil, Asphalt, Steel, Aggregates, and Water.',
      ar: 'اختبارات معتمدة في المعمل وفي الموقع للخرسانة والتربة والإسفلت والحديد والركام والمياه.',
    },
    image:
      'https://images.pexels.com/photos/14637831/pexels-photo-14637831.jpeg?auto=compress&cs=tinysrgb&w=2400',
  },
  {
    path: '/services/topographical-survey',
    eyebrow: { en: 'Precision Surveying', ar: 'مسح دقيق' },
    title: {
      en: 'Topographical & Bathymetric Survey',
      ar: 'المسح الطبوغرافي والبحري',
    },
    subtitle: {
      en: 'Precision land surveying, 3D laser scanning, and multi-beam seabed mapping.',
      ar: 'رف مساحي دقيق، ومسح بالليزر ثلاثي الأبعاد، ورسم خرائط قاع البحر بحزمة متعددة الأشعة.',
    },
    image:
      'https://images.pexels.com/photos/5802822/pexels-photo-5802822.jpeg?auto=compress&cs=tinysrgb&w=2400',
  },
  {
    path: '/services/geological-studies',
    eyebrow: { en: 'Geological Risk Assessment', ar: 'تقييم المخاطر الجيولوجية' },
    title: { en: 'Geological Studies', ar: 'الدراسات الجيولوجية' },
    subtitle: {
      en: 'Seismicity, fault investigations, rock rippability, and mineral resource exploration.',
      ar: 'النشاط الزلزالي، ودراسات الصدوع، وقابلية تقطيع الصخور، واستكشاف الثروات المعدنية.',
    },
    image:
      'https://images.pexels.com/photos/29972124/pexels-photo-29972124/free-photo-of-stunning-aerial-view-of-the-grand-canyon.jpeg?auto=compress&cs=tinysrgb&w=2400',
  },
  {
    path: '/services/building-inspection',
    eyebrow: { en: 'Structural Integrity', ar: 'السلامة الإنشائية' },
    title: { en: 'Building Inspection Testing', ar: 'فحص واختبار المباني' },
    subtitle: {
      en: 'Structural core testing, rebar locating, and concrete crack monitoring.',
      ar: 'اختبار نوات الخرسانة، وتحديد مواقع حديد التسليح، ومراقبة التشققات الخرسانية.',
    },
    image:
      'https://images.pexels.com/photos/2093640/pexels-photo-2093640.jpeg?auto=compress&cs=tinysrgb&w=2400',
  },
  {
    path: '/services/drilling-services',
    eyebrow: { en: 'MINING & GEOLOGICAL EXPLORATION', ar: 'التعدين والاستكشاف الجيولوجي' },
    title: { en: 'Drilling Services', ar: 'خدمات الحفر' },
    subtitle: {
      en: "Hydraulic, Diamond, Reverse Circulation, and Geotechnical drilling solutions for Saudi Arabia's growing mining sector.",
      ar: 'حلول الحفر الهيدروليكي والماسي والدوران العكسي والجيوتقني لقطاع التعدين في المملكة العربية السعودية.',
    },
    image: '/drilling-services.jpg',
  },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(12px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: easeOut } },
  exit: { opacity: 0, y: -16, filter: 'blur(8px)', transition: { duration: 0.35, ease: easeOut } },
};

export default function HeroSlider() {
  const { language, dir } = useLanguage();
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const activeRef = useRef(0);

  const goTo = useCallback((index: number) => {
    const next = (index + slides.length) % slides.length;
    setActive(next);
    activeRef.current = next;
    startTimeRef.current = Date.now();
    setProgress(0);
  }, []);

  const next = useCallback(() => goTo(activeRef.current + 1), [goTo]);
  const prev = useCallback(() => goTo(activeRef.current - 1), [goTo]);

  useEffect(() => {
    startTimeRef.current = Date.now();
    setProgress(0);

    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min(elapsed / AUTOPLAY_MS, 1);
      setProgress(pct);
      if (pct >= 1) {
        const nextIdx = (activeRef.current + 1) % slides.length;
        setActive(nextIdx);
        activeRef.current = nextIdx;
        startTimeRef.current = Date.now();
        setProgress(0);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const PrevIcon = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const NextIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const activeSlide = slides[active];

  return (
    <section
      className="relative h-screen min-h-[700px] w-full overflow-hidden bg-charcoal-900"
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
            className={`h-full w-full object-cover ${i === active ? 'hero-ken-burns' : ''}`}
            loading={i === 0 ? 'eager' : 'lazy'}
            onError={(e) => {
              const img = e.currentTarget;
              if (img.src !== FALLBACK_IMAGE) {
                img.src = FALLBACK_IMAGE;
              }
            }}
          />
          {dir === 'rtl' ? (
            <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/50 to-black/25" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/25" />
          )}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent" />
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
            className="max-w-2xl px-4 pt-20 sm:px-0"
          >
            <motion.p
              variants={itemVariants}
              className="text-xs font-bold uppercase tracking-[0.25em] text-[#5CA941] sm:text-sm"
            >
              {t(activeSlide.eyebrow, language)}
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-white sm:mt-5 sm:text-3xl md:text-5xl lg:text-7xl"
            >
              {t(activeSlide.title, language)}
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200 md:text-xl"
            >
              {t(activeSlide.subtitle, language)}
            </motion.p>
            <motion.div variants={itemVariants} className="mt-10">
              <Link
                to={activeSlide.path}
                className="group inline-flex items-center gap-2 rounded-full bg-[#5CA941] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#5CA941]/30 transition-all duration-300 hover:bg-[#4A8C33] hover:shadow-xl hover:shadow-[#5CA941]/40"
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
        className="absolute top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:bg-white/25 md:flex ltr:left-4 rtl:right-4 sm:ltr:left-8 sm:rtl:right-8"
      >
        <PrevIcon className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:bg-white/25 md:flex ltr:right-4 rtl:left-4 sm:ltr:right-8 sm:rtl:left-8"
      >
        <NextIcon className="h-5 w-5" />
      </button>

      <div className="absolute bottom-0 z-30 w-full">
        <div className="h-1 w-full bg-white/20">
          <div
            className="h-full bg-[#5CA941]"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div className="flex items-center justify-center gap-2.5 pb-6 pt-4">
          {slides.map((slide, i) => (
            <button
              key={slide.path}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-[#5CA941]' : 'w-2 bg-white/40 hover:bg-white/70'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
