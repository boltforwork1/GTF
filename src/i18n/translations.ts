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
  home: {
    servicesEyebrow: { en: 'What We Do', ar: 'ماذا نقدم' },
    servicesTitle: { en: 'Technical expertise for every stage of your project', ar: 'خبرة فنية لكل مرحلة من مراحل مشروعك' },
    servicesBody: {
      en: 'From the first soil sample to the final inspection, our specialists provide dependable engineering data for confident decisions.',
      ar: 'من أول عينة تربة إلى الفحص النهائي، يقدم متخصصونا بيانات هندسية موثوقة لاتخاذ قرارات واثقة.',
    },
    viewDetails: { en: 'View Details', ar: 'عرض التفاصيل' },
    serviceCards: [
      {
        id: 'material-testing',
        summary: { en: 'Certified testing for the materials that build tomorrow.', ar: 'اختبارات معتمدة للمواد التي تبني الغد.' },
        tags: ['Soil', 'Concrete', 'Asphalt', 'Steel'],
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85',
      },
      {
        id: 'geotechnical-investigation',
        summary: { en: 'Understand the ground. Design stronger foundations.', ar: 'افهم الأرض وصمم أساسات أقوى.' },
        tags: ['Boreholes', 'SPT', 'CPT', 'Reports'],
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
      },
      {
        id: 'topographical-survey',
        summary: { en: 'Precise mapping for smarter planning and execution.', ar: 'خرائط دقيقة لتخطيط وتنفيذ أكثر ذكاءً.' },
        tags: ['Land Survey', '3D Scan', 'Bathymetry'],
        image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80',
      },
      {
        id: 'geological-studies',
        summary: { en: 'Read the landscape and manage geological risk.', ar: 'اقرأ التضاريس وأدر المخاطر الجيولوجية.' },
        tags: ['Seismicity', 'Faults', 'Rippability'],
        image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
      },
      {
        id: 'building-inspection',
        summary: { en: 'Evidence-based insight into existing structures.', ar: 'رؤية مبنية على الأدلة للمنشآت القائمة.' },
        tags: ['Core Testing', 'Rebar', 'Cracks'],
        image: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    advantagesEyebrow: { en: 'Why GTF', ar: 'لماذا GTF' },
    advantagesTitle: { en: 'Built for the realities of Saudi projects', ar: 'مصمم لواقع المشاريع السعودية' },
    advantagesBody: {
      en: 'Our team combines field experience, laboratory discipline, and local reach to keep projects moving with clarity and confidence.',
      ar: 'يجمع فريقنا بين الخبرة الميدانية وانضباط المعامل والانتشار المحلي للحفاظ على تقدم المشاريع بوضوح وثقة.',
    },
    advantages: [
      {
        title: { en: 'Dedicated On-Site Laboratories', ar: 'معامل ميدانية مخصصة' },
        body: { en: 'Fully fledged, project-specific testing labs give clients and consultants direct access to results where the work is happening.', ar: 'معامل اختبار متكاملة ومخصصة للمشروع تمنح العملاء والاستشاريين وصولاً مباشراً إلى النتائج في موقع العمل.' },
      },
      {
        title: { en: 'Kingdom-Wide Coverage', ar: 'تغطية على مستوى المملكة' },
        body: { en: 'Our Eastern Province base supports government and private projects across all of Saudi Arabia.', ar: 'يدعم مقرنا في المنطقة الشرقية المشاريع الحكومية والخاصة في جميع أنحاء المملكة العربية السعودية.' },
      },
      {
        title: { en: 'Timely & Cost-Effective Solutions', ar: 'حلول سريعة وفعالة من حيث التكلفة' },
        body: { en: 'Safe, accurate engineering data delivered on schedule so decisions never wait on testing.', ar: 'بيانات هندسية آمنة ودقيقة يتم تسليمها في موعدها حتى لا تتأخر القرارات بسبب الاختبارات.' },
      },
      {
        title: { en: 'International Compliance', ar: 'الالتزام بالمعايير العالمية' },
        body: { en: 'Strict adherence to ASTM, BS, BS EN, AASHTO, CIRIA, DIN, and ISO standards.', ar: 'التزام صارم بمعايير ASTM وBS وBS EN وAASHTO وCIRIA وDIN وISO.' },
      },
    ],
    ctaTitle: { en: 'Ready to start your project with certified geotechnical precision?', ar: 'هل أنت مستعد لبدء مشروعك بدقة هندسية معتمدة؟' },
    ctaBody: { en: 'Talk to our team about the right testing and investigation plan for your next milestone.', ar: 'تحدث مع فريقنا حول خطة الاختبار والاستكشاف المناسبة لمرحلتك القادمة.' },
    requestQuote: { en: 'Request a Quote', ar: 'اطلب عرض سعر' },
    call: { en: 'Call +966 53 057 5880', ar: 'اتصل +966 53 057 5880' },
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
