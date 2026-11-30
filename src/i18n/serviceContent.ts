import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  Box,
  CircleDot,
  Compass,
  Droplets,
  FlaskConical,
  Gauge,
  Layers,
  Mountain,
  Ruler,
  ScanLine,
  Search,
  ShieldCheck,
  TestTube2,
  Wrench,
} from 'lucide-react';
import type { Bilingual } from '@/i18n/translations';

export interface IconItem {
  title: Bilingual;
  body?: Bilingual;
  icon: LucideIcon;
}

export interface ServiceContent {
  heroImage: string;
  overview: Bilingual;
  sectionTitle: Bilingual;
  materials?: IconItem[];
  checklist?: Bilingual[];
  landSurvey?: Bilingual[];
  bathymetricSurvey?: Bilingual[];
  expertise?: IconItem[];
  inspections?: IconItem[];
}

export const serviceContent: Record<string, ServiceContent> = {
  'material-testing': {
    heroImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2400&q=85',
    overview: {
      en: 'GTF provides construction material testing in strict accordance with international standards including BS, ASTM, BS EN, AASHTO, CIRIA, DIN, and ISO, as well as customer-specified test methods and procedures. Our certified laboratory and field teams deliver clear, defensible results for design, quality control, and project acceptance.',
      ar: 'تقدم GTF اختبارات مواد البناء وفقاً الصارم للمعايير العالمية بما في ذلك BS وASTM وBS EN وAASHTO وCIRIA وDIN وISO، بالإضافة إلى طرق وإجراءات الاختبار التي يحددها العميل. يقدم فريقنا المعتمد في المعامل والمواقع نتائج واضحة وموثوقة للتصميم وضبط الجودة واعتماد المشاريع.',
    },
    sectionTitle: { en: 'Materials we test', ar: 'المواد التي نختبرها' },
    materials: [
      { title: { en: 'Concrete', ar: 'الخرسانة' }, body: { en: 'Fresh and hardened concrete performance, strength, durability, and mix verification.', ar: 'أداء الخرسانة الطازجة والمتصلدة، والمقاومة، والمتانة، والتحقق من الخلطات.' }, icon: Box },
      { title: { en: 'Soil & Rock', ar: 'التربة والصخور' }, body: { en: 'Classification, compaction, strength, consolidation, and engineering behavior.', ar: 'التصنيف والدمك والمقاومة والانضغاط والسلوك الهندسي.' }, icon: Mountain },
      { title: { en: 'Water', ar: 'المياه' }, body: { en: 'Chemical and physical testing for construction, groundwater, and project requirements.', ar: 'اختبارات كيميائية وفيزيائية لمياه البناء والمياه الجوفية ومتطلبات المشروع.' }, icon: Droplets },
      { title: { en: 'Aggregates', ar: 'الركام' }, body: { en: 'Gradation, soundness, abrasion, shape, cleanliness, and performance testing.', ar: 'التدرج والمتانة والتآكل والشكل والنظافة واختبارات الأداء.' }, icon: Layers },
      { title: { en: 'Steel', ar: 'الحديد' }, body: { en: 'Mechanical properties, tensile performance, bending, and compliance checks.', ar: 'الخواص الميكانيكية وأداء الشد والثني والتحقق من المطابقة.' }, icon: Wrench },
      { title: { en: 'Asphalt', ar: 'الإسفلت' }, body: { en: 'Binder, mix design, density, temperature, and pavement performance controls.', ar: 'اختبارات الرابط وتصميم الخلطات والكثافة ودرجة الحرارة وأداء الرصف.' }, icon: Ruler },
      { title: { en: 'Cement', ar: 'الأسمنت' }, body: { en: 'Setting time, fineness, soundness, strength, and chemical compliance testing.', ar: 'زمن الشك والنعومة والثبات والمقاومة واختبارات المطابقة الكيميائية.' }, icon: FlaskConical },
    ],
  },
  'geotechnical-investigation': {
    heroImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2400&q=85',
    overview: {
      en: 'Our geotechnical investigations combine comprehensive surface exploration — including geologic mapping, geophysical methods, and photogrammetry — with subsurface exploration through borehole drilling to required depths and careful sample collection. The results guide consultants and designers on foundation types, bearing conditions, groundwater, and subsurface risks using the right drilling machines and techniques for each site.',
      ar: 'تجمع استكشافاتنا الجيوتقنية بين الاستكشاف السطحي الشامل — بما في ذلك رسم الخرائط الجيولوجية والطرق الجيوفيزيائية والتصوير الفوتوغرامتري — والاستكشاف الباطني من خلال حفر الآبار إلى الأعماق المطلوبة وجمع العينات بعناية. وتوجه النتائج الاستشاريين والمصممين بشأن أنواع الأساسات وظروف التحمل والمياه الجوفية والمخاطر الباطنية باستخدام آلات وتقنيات الحفر المناسبة لكل موقع.',
    },
    sectionTitle: { en: 'Investigation capabilities', ar: 'قدرات الاستكشاف' },
    checklist: [
      { en: 'Drilling, Sampling in Soil and Rock', ar: 'الحفر وأخذ العينات في التربة والصخور' },
      { en: 'Standard Penetration Test (SPT)', ar: 'اختبار الاختراق القياسي (SPT)' },
      { en: 'Cone Penetration Test (CPT)', ar: 'اختبار الاختراق المخروطي (CPT)' },
      { en: 'Ground Water Monitoring / Permeability', ar: 'مراقبة المياه الجوفية / النفاذية' },
      { en: 'Trial Pits Excavation and Logging', ar: 'حفر الخنادق التجريبية وتسجيلها' },
      { en: 'In-Situ Density Test', ar: 'اختبار الكثافة في الموقع' },
      { en: 'Plate Bearing Test', ar: 'اختبار تحمل اللوح' },
      { en: 'Downhole Pressure Meter Test', ar: 'اختبار مقياس الضغط داخل البئر' },
      { en: 'Instrumentation and Settlement Monitoring', ar: 'أجهزة القياس ومراقبة الهبوط' },
      { en: 'Geotechnical Interpretive Reports', ar: 'التقارير التفسيرية الجيوتقنية' },
    ],
  },
  'topographical-survey': {
    heroImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2400&q=85',
    overview: {
      en: 'GTF delivers accurate dimensional data throughout the construction lifecycle — from base topographical surveys, cross-sections, ground modeling, and cut-and-fill calculations to dimensional control, on-site setting-out, and CAD as-built drawings. Our survey teams connect field measurement with the drawings and records teams rely on.',
      ar: 'تقدم GTF بيانات أبعاد دقيقة طوال دورة حياة البناء — بدءاً من الرفع الطبوغرافي الأساسي والمقاطع العرضية ونمذجة الأرض وحسابات القطع والردم، وصولاً إلى التحكم بالأبعاد والتوقيع الموقعي ورسومات CAD التنفيذية. يربط فريق المساحة لدينا بين القياس الميداني والرسومات والسجلات التي تعتمد عليها فرق المشروع.',
    },
    sectionTitle: { en: 'Survey disciplines', ar: 'تخصصات المسح' },
    landSurvey: [
      { en: 'Topographic Survey (Bench Mark)', ar: 'الرفع الطبوغرافي (النقطة المرجعية)' },
      { en: 'As-Built Survey', ar: 'مسح الأعمال المنفذة' },
      { en: 'Demarcation of Plots', ar: 'تحديد حدود قطع الأراضي' },
      { en: 'Establishing Control Points', ar: 'إنشاء نقاط التحكم' },
      { en: 'Traversing & Level Loop Survey', ar: 'مسح الترافرس وحلقات المناسيب' },
      { en: 'Laser Scanning Survey', ar: 'المسح بالليزر' },
      { en: 'Quantity / Volumetric Survey', ar: 'مسح الكميات والحجوم' },
      { en: 'Pipe Route Demarcation Survey', ar: 'مسح تحديد مسارات الأنابيب' },
      { en: 'Hiring of Surveyors & Instruments', ar: 'توفير المساحين والأجهزة' },
    ],
    bathymetricSurvey: [
      { en: 'Multi-Beam Swath Bathymetric Survey', ar: 'المسح البحري بالحزمة متعددة الأشعة' },
      { en: 'Sea Bed Imaging using Side Scan Sonar', ar: 'تصوير قاع البحر باستخدام السونار الجانبي' },
      { en: 'Below Sea Bed Profiling (Subsurface Geology)', ar: 'تحديد المقطع أسفل قاع البحر (الجيولوجيا الباطنية)' },
      { en: 'Magnetic Anomaly Survey (Metal Objects)', ar: 'مسح الشذوذ المغناطيسي (الأجسام المعدنية)' },
      { en: 'Current & Wave Measurements using ADCP', ar: 'قياس التيارات والأمواج باستخدام ADCP' },
      { en: 'Tidal Measurement', ar: 'قياس المد والجزر' },
      { en: 'Near Shore Tidal Zone Survey', ar: 'مسح منطقة المد والجزر الساحلية' },
      { en: 'Seabed Sediment Sampling & Testing', ar: 'أخذ واختبار عينات رواسب قاع البحر' },
    ],
  },
  'geological-studies': {
    heroImage: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=2400&q=85',
    overview: {
      en: 'Our geological studies bring together site reconnaissance, literature research, aerial photography review, drilling and trenching supervision, and geologic profile logging to build a technically sound database for engineering decision-making. We translate regional and site-specific geology into practical information for design, construction, and risk management.',
      ar: 'تجمع دراساتنا الجيولوجية بين الاستطلاع الموقعي والبحث في المراجع ومراجعة الصور الجوية والإشراف على الحفر والخنادق وتسجيل المقاطع الجيولوجية لبناء قاعدة بيانات فنية سليمة لاتخاذ القرارات الهندسية. نحول الجيولوجيا الإقليمية والخاصة بالموقع إلى معلومات عملية للتصميم والتنفيذ وإدارة المخاطر.',
    },
    sectionTitle: { en: 'Core expertise', ar: 'الخبرات الأساسية' },
    expertise: [
      { title: { en: 'Seismicity Studies', ar: 'دراسات النشاط الزلزالي' }, body: { en: 'Assessing seismic setting and site response inputs for resilient engineering decisions.', ar: 'تقييم البيئة الزلزالية ومدخلات استجابة الموقع لقرارات هندسية أكثر مرونة.' }, icon: Activity },
      { title: { en: 'Fault Investigations', ar: 'دراسات الصدوع' }, body: { en: 'Identifying, mapping, and interpreting faults and their implications for development.', ar: 'تحديد الصدوع ورسم خرائطها وتفسيرها وآثارها على التطوير.' }, icon: Search },
      { title: { en: 'Landslide Investigations', ar: 'دراسات الانهيارات الأرضية' }, body: { en: 'Understanding slope materials, movement mechanisms, and practical mitigation needs.', ar: 'فهم مواد المنحدرات وآليات الحركة واحتياجات المعالجة العملية.' }, icon: Mountain },
      { title: { en: 'Economic Mineral Resource Exploration', ar: 'استكشاف الموارد المعدنية الاقتصادية' }, body: { en: 'Structured exploration programs that help evaluate mineral potential and accessibility.', ar: 'برامج استكشاف منظمة تساعد على تقييم الإمكانات المعدنية وإمكانية الوصول إليها.' }, icon: Compass },
      { title: { en: 'Rock Rippability Studies', ar: 'دراسات قابلية تفتيت الصخور' }, body: { en: 'Characterizing rock mass behavior to inform excavation plant, productivity, and cost.', ar: 'تحديد سلوك الكتلة الصخرية لتوجيه معدات الحفر والإنتاجية والتكلفة.' }, icon: Wrench },
    ],
  },
  'building-inspection': {
    heroImage: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=2400&q=85',
    overview: {
      en: 'GTF provides professional, cost-effective, and expedient on-site and laboratory inspection testing and technical services for the building construction industry. Our experienced specialists work across piles, concrete, and steel to help owners, consultants, and contractors understand existing conditions and make confident decisions.',
      ar: 'تقدم GTF خدمات فنية واختبارات فحص احترافية وفعالة من حيث التكلفة وسريعة في الموقع والمعمل لقطاع تشييد المباني. يعمل متخصصونا ذوو الخبرة في الركائز والخرسانة والحديد لمساعدة المالكين والاستشاريين والمقاولين على فهم الظروف القائمة واتخاذ قرارات واثقة.',
    },
    sectionTitle: { en: 'Key inspection tests', ar: 'اختبارات الفحص الرئيسية' },
    inspections: [
      { title: { en: 'Concrete Structural Core Test', ar: 'اختبار النواة الإنشائية للخرسانة' }, body: { en: 'Direct strength evidence from carefully selected concrete cores.', ar: 'أدلة مباشرة على المقاومة من نوى خرسانية يتم اختيارها بعناية.' }, icon: TestTube2 },
      { title: { en: 'Surface Hardness using Rebound Hammer', ar: 'صلادة السطح باستخدام مطرقة الارتداد' }, body: { en: 'Rapid, non-destructive indications of concrete surface uniformity.', ar: 'مؤشرات سريعة وغير متلفة لتجانس سطح الخرسانة.' }, icon: Gauge },
      { title: { en: 'Concrete Rebar Locating', ar: 'تحديد حديد التسليح في الخرسانة' }, body: { en: 'Locate reinforcement and cover before drilling, cutting, or strengthening work.', ar: 'تحديد حديد التسليح وغطائه قبل الحفر أو القطع أو أعمال التقوية.' }, icon: ScanLine },
      { title: { en: 'Concrete Quality, Cracks, and Void Detection', ar: 'كشف جودة الخرسانة والتشققات والفراغات' }, body: { en: 'Non-destructive investigation of defects, discontinuities, and hidden voids.', ar: 'فحص غير متلف للعيوب والانقطاعات والفراغات الخفية.' }, icon: ShieldCheck },
      { title: { en: 'Crack Monitoring and Investigation', ar: 'مراقبة ودراسة التشققات' }, body: { en: 'Documenting crack behavior over time to support repair and risk decisions.', ar: 'توثيق سلوك التشققات مع الوقت لدعم قرارات الإصلاح والمخاطر.' }, icon: CircleDot },
    ],
  },
};
