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
    previewLabel: { en: 'Preview key capabilities', ar: 'استعرض القدرات الرئيسية' },
    previewAll: { en: 'All services', ar: 'جميع الخدمات' },
    previewTabs: [
      { id: 'material-testing', title: { en: 'Material Testing', ar: 'اختبارات المواد' }, points: [{ en: 'Concrete strength & durability', ar: 'مقاومة ومتانة الخرسانة' }, { en: 'Soil and asphalt classification', ar: 'تصنيف التربة والإسفلت' }, { en: 'Certified on-site laboratories', ar: 'معامل ميدانية معتمدة' }] },
      { id: 'geotechnical-investigation', title: { en: 'Geotechnical Investigation', ar: 'الاستكشافات الجيوتقنية' }, points: [{ en: 'Borehole drilling and SPT', ar: 'حفر الآبار واختبار SPT' }, { en: 'CPT and groundwater monitoring', ar: 'اختبار CPT ومراقبة المياه الجوفية' }, { en: 'Foundation design reports', ar: 'تقارير تصميم الأساسات' }] },
      { id: 'topographical-survey', title: { en: 'Topographical Survey', ar: 'المسح الطبوغرافي' }, points: [{ en: 'Land and as-built surveys', ar: 'المسح البري ومسح الأعمال المنفذة' }, { en: '3D laser scanning', ar: 'المسح بالليزر ثلاثي الأبعاد' }, { en: 'Bathymetric seabed mapping', ar: 'رسم خرائط قاع البحر' }] },
      { id: 'geological-studies', title: { en: 'Geological Studies', ar: 'الدراسات الجيولوجية' }, points: [{ en: 'Seismicity and fault studies', ar: 'دراسات النشاط الزلزالي والصدوع' }, { en: 'Landslide investigations', ar: 'دراسات الانهيارات الأرضية' }, { en: 'Rock rippability', ar: 'قابلية تفتيت الصخور' }] },
      { id: 'building-inspection', title: { en: 'Building Inspection', ar: 'فحص المباني' }, points: [{ en: 'Structural core testing', ar: 'اختبار النواة الإنشائية' }, { en: 'Rebar locating and cover', ar: 'تحديد حديد التسليح وغطائه' }, { en: 'Crack and void monitoring', ar: 'مراقبة التشققات والفراغات' }] },
    ],
    sectorsEyebrow: { en: 'Sectors we serve', ar: 'القطاعات التي نخدمها' },
    sectorsTitle: { en: 'Ground intelligence for Saudi Arabia’s defining projects', ar: 'ذكاء هندسي لمشاريع المملكة العربية السعودية' },
    sectorsBody: { en: 'From transport corridors to coastal assets, GTF brings the right field knowledge and testing discipline to complex environments.', ar: 'من ممرات النقل إلى الأصول الساحلية، تقدم GTF المعرفة الميدانية والانضباط في الاختبار للبيئات المعقدة.' },
    sectors: [
      { title: { en: 'Infrastructure & Highways', ar: 'البنية التحتية والطرق' }, body: { en: 'Reliable ground and pavement data for roads, bridges, utilities, and major corridors.', ar: 'بيانات موثوقة عن التربة والرصف للطرق والجسور والمرافق والممرات الرئيسية.' }, image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=85' },
      { title: { en: 'Oil, Gas & Petrochemicals', ar: 'النفط والغاز والبتروكيماويات' }, body: { en: 'Controlled investigation and testing for high-consequence industrial sites.', ar: 'استكشاف واختبار منضبط للمواقع الصناعية عالية الأهمية.' }, image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1400&q=85' },
      { title: { en: 'Commercial & High-Rise Towers', ar: 'الأبراج والمباني التجارية' }, body: { en: 'Foundation insight, structural checks, and quality assurance for vertical development.', ar: 'رؤية للأساسات وفحوص إنشائية وضمان جودة للتطوير الرأسي.' }, image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85' },
      { title: { en: 'Marine, Ports & Coastal Projects', ar: 'المشاريع البحرية والموانئ' }, body: { en: 'Bathymetric, seabed, and material intelligence for work at the water’s edge.', ar: 'ذكاء مساحي وبحري ومواد للمشاريع عند حافة المياه.' }, image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1400&q=85' },
    ],
    processEyebrow: { en: 'Our engineering process', ar: 'منهجنا الهندسي' },
    processTitle: { en: 'A clear path from site question to confident decision', ar: 'مسار واضح من سؤال الموقع إلى القرار الواثق' },
    processBody: { en: 'Every assignment follows a disciplined workflow designed to make information useful, traceable, and ready for action.', ar: 'تتبع كل مهمة سير عمل منضبطاً مصمماً لجعل المعلومات مفيدة وقابلة للتتبع وجاهزة للتنفيذ.' },
    process: [
      { title: { en: 'Site Reconnaissance & Planning', ar: 'المعاينة الميدانية والتخطيط' }, body: { en: 'Define the question, constraints, scope, and safest route to reliable data.', ar: 'تحديد السؤال والقيود والنطاق والطريق الآمن إلى بيانات موثوقة.' } },
      { title: { en: 'Field Drilling, Sampling & Surveying', ar: 'الحفر الميداني وأخذ العينات والمسح' }, body: { en: 'Capture representative ground, material, and spatial information in the field.', ar: 'جمع معلومات ممثلة عن الأرض والمواد والموقع في الميدان.' } },
      { title: { en: 'Certified Lab & On-Site Testing', ar: 'الاختبارات المعملية والموقعية المعتمدة' }, body: { en: 'Apply controlled methods with results that clients and consultants can witness.', ar: 'تطبيق أساليب مضبوطة مع نتائج يمكن للعملاء والاستشاريين متابعتها.' } },
      { title: { en: 'Geotechnical Interpretive Reports', ar: 'التقارير الهندسية والتفسيرية المعتمدة' }, body: { en: 'Turn tested evidence into clear recommendations for design and construction.', ar: 'تحويل الأدلة المختبرة إلى توصيات واضحة للتصميم والتنفيذ.' } },
    ],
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
      { value: '7+', label: { en: 'International Standards', ar: 'معايير دولية' } },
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
