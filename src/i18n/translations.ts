import type { LucideIcon } from 'lucide-react';
import {
  Layers,
  FlaskConical,
  Compass,
  Mountain,
  Building2,
} from 'lucide-react';

export type Language = 'en' | 'ar';

export interface Bilingual {
  en: string;
  ar: string;
}

export interface Service {
  id: string;
  path: string;
  icon: LucideIcon;
  title: Bilingual;
  short: Bilingual;
}

export const services: Service[] = [
  {
    id: 'geotechnical-investigation',
    path: '/services/geotechnical-investigation',
    icon: Layers,
    title: {
      en: 'Geotechnical Investigation',
      ar: 'الاستكشافات الجيوتقنية',
    },
    short: {
      en: 'Surface & subsurface explorations, borehole drilling, and foundation design reports across KSA.',
      ar: 'استكشافات سطحية وباطنية، وحفر الآبار، وتقارير تصميم الأساسات في جميع أنحاء المملكة.',
    },
  },
  {
    id: 'material-testing',
    path: '/services/material-testing',
    icon: FlaskConical,
    title: {
      en: 'Construction Material Testing',
      ar: 'اختبارات مواد البناء',
    },
    short: {
      en: 'Certified laboratory & on-site testing for Concrete, Soil, Asphalt, Steel, Aggregates, and Water.',
      ar: 'اختبارات معتمدة في المعمل وفي الموقع للخرسانة والتربة والإسفلت والحديد والركام والمياه.',
    },
  },
  {
    id: 'topographical-survey',
    path: '/services/topographical-survey',
    icon: Compass,
    title: {
      en: 'Topographical & Bathymetric Survey',
      ar: 'المسح الطبوغرافي والبحري',
    },
    short: {
      en: 'Precision land surveying, 3D laser scanning, and multi-beam seabed mapping.',
      ar: 'رف مساحي دقيق، ومسح بالليزر ثلاثي الأبعاد، ورسم خرائط قاع البحر بحزمة متعددة الأشعة.',
    },
  },
  {
    id: 'geological-studies',
    path: '/services/geological-studies',
    icon: Mountain,
    title: {
      en: 'Geological Studies',
      ar: 'الدراسات الجيولوجية',
    },
    short: {
      en: 'Seismicity, fault investigations, rock rippability, and mineral resource exploration.',
      ar: 'النشاط الزلزالي، ودراسات الصدوع، وقابلية تقطيع الصخور، واستكشاف الثروات المعدنية.',
    },
  },
  {
    id: 'building-inspection',
    path: '/services/building-inspection',
    icon: Building2,
    title: {
      en: 'Building Inspection Testing',
      ar: 'فحص واختبار المباني',
    },
    short: {
      en: 'Structural core testing, rebar locating, and concrete crack monitoring.',
      ar: 'اختبار نوات الخرسانة، وتحديد مواقع حديد التسليح، ومراقبة التشققات الخرسانية.',
    },
  },
];

export const translations = {
  brand: {
    name: 'GTF',
    tagline: { en: 'GEOTECH TESTING', ar: 'اختبار الجيوتقني' },
  },
  nav: {
    home: { en: 'Home', ar: 'الرئيسية' },
    about: { en: 'About Us', ar: 'من نحن' },
    services: { en: 'Services', ar: 'خدماتنا' },
    contact: { en: 'Contact', ar: 'اتصل بنا' },
  },
  hero: {
    badge: {
      en: 'Geotechnical Engineering & Material Testing',
      ar: 'هندسة الجيوتقني واختبار المواد',
    },
    cta: { en: 'Explore Service', ar: 'اكتشف الخدمة' },
    standardsTitle: {
      en: 'Committed to international standards',
      ar: 'ملتزمون بالمعايير العالمية',
    },
  },
  standards: [
    'ASTM',
    'BS',
    'BS EN',
    'AASHTO',
    'CIRIA',
    'DIN',
    'ISO',
  ] as string[],
  about: {
    eyebrow: { en: 'About GTF', ar: 'عن الشركة' },
    title: {
      en: 'Engineering confidence from the ground up',
      ar: 'ثقة هندسية تبدأ من الأرض',
    },
    body: {
      en: 'GTF - Geotechnical Testing and Foundation is a leading geotechnical and foundation engineering firm based in the Eastern Province of Saudi Arabia, serving government and private sector clients across the Kingdom. Our certified engineers and laboratories deliver timely, safe, and cost-effective solutions — from subsurface investigation and foundation design reports to full-scale construction material testing.',
      ar: 'شركة GTF للاستكشافات الجيوتقنية والأساسات هي شركة رائدة في هندسة الجيوتقني والأساسات، يقع مقرها في المنطقة الشرقية بالمملكة العربية السعودية، وتخدم القطاعين الحكومي والخاص في جميع أنحاء المملكة. يقدم مهندسونا ومعاملنا المعتمدة حلولاً سريعة وآمنة وفعالة من حيث التكلفة — من الاستكشافات الباطنية وتقارير تصميم الأساسات إلى اختبارات مواد البناء على نطاق واسع.',
    },
    cta: { en: 'Learn More About Us', ar: 'اعرف المزيد عنا' },
    stats: [
      { value: '500+', label: { en: 'Projects Delivered', ar: 'مشروع منجز' } },
      { value: '15+', label: { en: 'Years of Experience', ar: 'سنة من الخبرة' } },
      { value: '7', label: { en: 'Certified Labs', ar: 'معامل معتمدة' } },
      { value: '100%', label: { en: 'Standards Compliant', ar: 'التزام بالمعايير' } },
    ],
  },
  footer: {
    about: {
      en: 'A leading geotechnical engineering and construction material testing firm in the Eastern Province, serving all of Saudi Arabia.',
      ar: 'شركة رائدة في هندسة الجيوتقني واختبار مواد البناء في المنطقة الشرقية، تخدم جميع مناطق المملكة العربية السعودية.',
    },
    quickLinks: { en: 'Quick Links', ar: 'روابط سريعة' },
    servicesTitle: { en: 'Services', ar: 'خدماتنا' },
    contactTitle: { en: 'Contact', ar: 'تواصل معنا' },
    location: {
      en: 'Eastern Province, Saudi Arabia',
      ar: 'المنطقة الشرقية، المملكة العربية السعودية',
    },
    rights: {
      en: 'GTF - Geotechnical Testing and Foundation. All rights reserved.',
      ar: 'شركة GTF للاستكشافات الجيوتقنية والأساسات. جميع الحقوق محفوظة.',
    },
  },
  contact: {
    phone: '+966 53 057 5880',
    phoneHref: 'tel:+966530575880',
  },
} as const;

export function t(value: Bilingual | undefined, lang: Language): string {
  if (!value) return '';
  return value[lang];
}
