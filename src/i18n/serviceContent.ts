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
  Drill,
} from 'lucide-react';
import type { Bilingual } from '@/i18n/translations';

export interface IconItem {
  title: Bilingual;
  body?: Bilingual;
  icon: LucideIcon;
}

export interface MethodologyStep {
  title: Bilingual;
  body: Bilingual;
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
  inPageImages?: string[];
  methodology?: MethodologyStep[];
  deliverablesTitle?: Bilingual;
  deliverables?: Bilingual[];
}

export const serviceContent: Record<string, ServiceContent> = {
  'material-testing': {
    heroImage: 'https://images.pexels.com/photos/14637831/pexels-photo-14637831.jpeg?auto=compress&cs=tinysrgb&w=2400',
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
    inPageImages: [
      'https://images.pexels.com/photos/14637831/pexels-photo-14637831.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.unsplash.com/photo-1572043783634-4e6f0967400f?auto=format&fit=crop&w=1600&q=85',
    ],
    methodology: [
      { title: { en: 'Sample Reception & Registration', ar: 'استقبال وتسجيل العينات' }, body: { en: 'Samples arrive with chain-of-custody tracking and are logged into the LIMS for full traceability.', ar: 'تصل العينات مع تتبع سلسلة الحيازة وتُسجل في نظام إدارة المعمل لقابلية تتبع كاملة.' } },
      { title: { en: 'Controlled Laboratory Testing', ar: 'الاختبارات المعملية المضبوطة' }, body: { en: 'Certified technicians perform tests per ASTM, BS, AASHTO, or client-specified methods on calibrated equipment.', ar: 'يقوم فنيون معتمدون بإجراء الاختبارات وفقاً لطرق ASTM وBS وAASHTO أو المحددة من العميل على معدات معايرة.' } },
      { title: { en: 'Quality Review & Validation', ar: 'مراجعة الجودة والتحقق' }, body: { en: 'Results are checked against acceptance criteria, reviewed by senior engineers, and validated for accuracy.', ar: 'تُراجع النتائج مقابل معايير القبول ويراجعها مهندسون كبار وتُتحقق من دقتها.' } },
      { title: { en: 'Certified Report Issuance', ar: 'إصدار التقرير المعتمد' }, body: { en: 'Signed, stamped test reports are issued with full test data, methodology references, and compliance statements.', ar: 'تُصدر تقارير اختبار موقعة ومختومة ببيانات الاختبار الكاملة ومراجع المنهجية وبيانات المطابقة.' } },
    ],
    deliverablesTitle: { en: 'Key Deliverables', ar: 'المخرجات الرئيسية' },
    deliverables: [
      { en: 'Certified Laboratory Test Reports', ar: 'تقارير الاختبارات المعملية المعتمدة' },
      { en: 'Material Compliance Certificates', ar: 'شهادات مطابقة المواد' },
      { en: 'Quality Control Data Summaries', ar: 'ملخصات بيانات ضبط الجودة' },
      { en: 'On-Site Test Result Records', ar: 'سجلات نتائج الاختبارات الميدانية' },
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
    inPageImages: [
      'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=85',
    ],
    methodology: [
      { title: { en: 'Site Mobilization', ar: 'تعبئة الموقع' }, body: { en: 'Drilling rigs, field crews, and support equipment are mobilized to site with full HSE protocols.', ar: 'تُعبأ حفر الآبار وفرق الموقع ومعدات الدعم إلى الموقع مع بروتوكولات السلامة الكاملة.' } },
      { title: { en: 'Field Drilling & Sampling', ar: 'الحفر وأخذ العينات الميداني' }, body: { en: 'Boreholes are drilled to design depths with SPT/CPT testing and undisturbed sample collection.', ar: 'تُحفر الآبار إلى أعماق التصميم مع اختبارات SPT/CPT وجمع العينات غير المضطربة.' } },
      { title: { en: 'Laboratory Testing', ar: 'الاختبارات المعملية' }, body: { en: 'Recovered samples undergo classification, strength, and consolidation testing in accredited labs.', ar: 'تخضع العينات المسترجعة لاختبارات التصنيف والمقاومة والانضغاط في معامل معتمدة.' } },
      { title: { en: 'Interpretive Engineering Report', ar: 'التقرير الهندسي التفسيري' }, body: { en: 'Geotechnical engineers synthesize all data into foundation recommendations and risk assessments.', ar: 'يُجمع مهندسو الجيوتقني جميع البيانات في توصيات الأساسات وتقييمات المخاطر.' } },
    ],
    deliverablesTitle: { en: 'Key Deliverables', ar: 'المخرجات الرئيسية' },
    deliverables: [
      { en: 'Borehole Logs & Field Records', ar: 'سجلات الآبار والبيانات الميدانية' },
      { en: 'Certified Laboratory Test Reports', ar: 'تقارير الاختبارات المعملية المعتمدة' },
      { en: 'Groundwater Monitoring Data', ar: 'بيانات مراقبة المياه الجوفية' },
      { en: 'Interpretive Foundation Recommendations', ar: 'توصيات الأساسات التفسيرية' },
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
    inPageImages: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=85',
    ],
    methodology: [
      { title: { en: 'Control Network Establishment', ar: 'إنشاء شبكة التحكم' }, body: { en: 'Control points and benchmarks are established and verified across the project area.', ar: 'تُنشأ نقاط التحكم والنقاط المرجعية وتُتحقق في جميع أنحاء منطقة المشروع.' } },
      { title: { en: 'Field Data Capture', ar: 'جمع البيانات الميدانية' }, body: { en: 'Total stations, GPS/GNSS, laser scanners, or multi-beam sonar capture precise spatial data.', ar: 'تجمع أجهزة المحطة الكاملة وGPS/GNSS والماسحات الليزرية أو السونار متعدد الأشعة بيانات مكانية دقيقة.' } },
      { title: { en: 'Data Processing & Modeling', ar: 'معالجة البيانات والنمذجة' }, body: { en: 'Raw data is processed into coordinate models, surfaces, cross-sections, and volumetric calculations.', ar: 'تُعالج البيانات الخام إلى نماذج إحداثية وأسطح ومقاطع عرضية وحسابات حجمية.' } },
      { title: { en: 'CAD Deliverable Production', ar: 'إنتاج المخرجات بـ CAD' }, body: { en: 'Final topographic maps, as-built drawings, and 3D models are produced to client specifications.', ar: 'تُنتج الخرائط الطبوغرافية النهائية ورسومات الأعمال المنفذة والنماذج ثلاثية الأبعاد وفقاً لمواصفات العميل.' } },
    ],
    deliverablesTitle: { en: 'Key Deliverables', ar: 'المخرجات الرئيسية' },
    deliverables: [
      { en: 'Topographic Survey Maps', ar: 'خرائط المسح الطبوغرافي' },
      { en: 'CAD As-Built Drawings', ar: 'رسومات CAD للأعمال المنفذة' },
      { en: '3D Point Cloud & Surface Models', ar: 'نماذج النقاط والأسطح ثلاثية الأبعاد' },
      { en: 'Volumetric Cut & Fill Reports', ar: 'تقارير الحجوم للقطع والردم' },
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
    inPageImages: [
      'https://images.unsplash.com/photo-1583674581788-cb2a9c3e1d92?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=85',
    ],
    methodology: [
      { title: { en: 'Desk Study & Reconnaissance', ar: 'دراسة المكتب والاستطلاع' }, body: { en: 'Published maps, aerial photography, and site walks build the initial geological model.', ar: 'تبني الخرائط المنشورة والتصوير الجوي والاستطلاع الميداني النموذج الجيولوجي الأولي.' } },
      { title: { en: 'Field Mapping & Drilling Supervision', ar: 'رسم الخرائط الميدانية والإشراف على الحفر' }, body: { en: 'Geologists map outcrops, log trenches, and supervise drilling to verify subsurface conditions.', ar: 'يقوم الجيولوجيون برسم المكاشف وتسجيل الخنادق والإشراف على الحفر للتحقق من الظروف الباطنية.' } },
      { title: { en: 'Laboratory & Geophysical Analysis', ar: 'التحليل المعملي والجيوفيزيائي' }, body: { en: 'Rock strength testing and geophysical surveys refine the geological and geotechnical model.', ar: 'تختبر مقاومة الصخور والمسوحات الجيوفيزيائية لتدقيق النموذج الجيولوجي والجيوتقني.' } },
      { title: { en: 'Geological Report & Risk Assessment', ar: 'التقرير الجيولوجي وتقييم المخاطر' }, body: { en: 'Findings are compiled into actionable geological reports with design and construction recommendations.', ar: 'تُجمع النتائج في تقارير جيولوجية قابلة للتنفيذ مع توصيات التصميم والتنفيذ.' } },
    ],
    deliverablesTitle: { en: 'Key Deliverables', ar: 'المخرجات الرئيسية' },
    deliverables: [
      { en: 'Geological Maps & Cross-Sections', ar: 'الخرائط الجيولوجية والمقاطع العرضية' },
      { en: 'Rock Mass Characterization Reports', ar: 'تقارير وصف الكتلة الصخرية' },
      { en: 'Seismic & Fault Assessment Reports', ar: 'تقارير تقييم النشاط الزلزالي والصدوع' },
      { en: 'Excavation & Rippability Recommendations', ar: 'توصيات الحفر وقابلية التفتيت' },
    ],
  },
  'building-inspection': {
    heroImage: 'https://images.pexels.com/photos/2093640/pexels-photo-2093640.jpeg?auto=compress&cs=tinysrgb&w=2400',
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
    inPageImages: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=1600&q=85',
    ],
    methodology: [
      { title: { en: 'Visual Inspection & Survey', ar: 'الفحص البصري والمسح' }, body: { en: 'Engineers conduct a thorough visual survey documenting visible defects, cracks, and distress patterns.', ar: 'يجري المهندسون مسحاً بصرياً شاملاً يوثق العيوب المرئية والتشققات وأنماط التشوه.' } },
      { title: { en: 'Non-Destructive & Core Testing', ar: 'الاختبارات غير المتلفة والنواة' }, body: { en: 'Rebound hammer, ultrasonic, and core extraction provide direct evidence of structural condition.', ar: 'توفر مطرقة الارتداد والموجات فوق الصوتية واستخراج النواة أدلة مباشرة على الحالة الإنشائية.' } },
      { title: { en: 'Data Analysis & Interpretation', ar: 'تحليل البيانات والتفسير' }, body: { en: 'Test results are analyzed against design criteria to assess structural adequacy and identify risks.', ar: 'تُحلل نتائج الاختبار مقابل معايير التصميم لتقييم الكفاءة الإنشائية وتحديد المخاطر.' } },
      { title: { en: 'Inspection Report & Recommendations', ar: 'تقرير الفحص والتوصيات' }, body: { en: 'A comprehensive report details findings, condition ratings, and recommended remedial actions.', ar: 'يوضح تقرير شامل النتائج وتقييمات الحالة والإجراءات العلاجية الموصى بها.' } },
    ],
    deliverablesTitle: { en: 'Key Deliverables', ar: 'المخرجات الرئيسية' },
    deliverables: [
      { en: 'Structural Inspection Reports', ar: 'تقارير الفحص الإنشائي' },
      { en: 'Core Test & NDT Result Records', ar: 'سجلات نتائج اختبار النواة والاختبارات غير المتلفة' },
      { en: 'Crack Monitoring Documentation', ar: 'توثيق مراقبة التشققات' },
      { en: 'Remedial Action Recommendations', ar: 'توصيات الإجراءات العلاجية' },
    ],
  },
  'drilling-services': {
    heroImage: '/drilling-services.jpg',
    overview: {
      en: 'GTF provides specialized geological exploration drilling services tailored to the Saudi Arabian mining and infrastructure markets. We offer comprehensive hydraulic drilling services, technical consulting, site logistics, and advanced drilling techniques. Having entered the Saudi Arabia mining market, GTF is strategically expanding its drilling programs to become one of the leading drilling service providers in the region.',
      ar: 'تقدم GTF خدمات حفر متخصصة للاستكشاف الجيولوجي موجهة لسوق التعدين والبنية التحتية في المملكة العربية السعودية. نوفر خدمات الحفر الهيدروليكي المتكاملة، والاستشارات الفنية، والخدمات اللوجستية الميدانية، وأحدث تقنيات الحفر. ومع انطلاقنا في سوق التعدين السعودي، نعمل على توسيع برامج الحفر لدينا لنصبح من الرواد في هذا المجال على مستوى المنطقة.',
    },
    sectionTitle: { en: 'Core Drilling Methods', ar: 'طرق الحفر الأساسية' },
    materials: [
      { title: { en: 'Diamond Drilling', ar: 'الحفر الماسي' }, body: { en: 'High-precision core recovery for mineral exploration and geological analysis.', ar: 'استرجاع عالي الدقة للعينات اللبية لاستكشاف المعادن والتحليل الجيولوجي.' }, icon: Drill },
      { title: { en: 'Reverse Circulation (RC) Drilling', ar: 'الحفر بالدوران العكسي' }, body: { en: 'Fast, cost-effective chip sampling for mining exploration programs.', ar: 'أخذ عينات الفتات بسرعة وفعالية من حيث التكلفة لبرامج استكشاف التعدين.' }, icon: CircleDot },
      { title: { en: 'Geotechnical Drilling', ar: 'الحفر الجيوتقني' }, body: { en: 'Subsurface soil and rock sampling for foundation and engineering design.', ar: 'أخذ عينات التربة والصخور تحت السطح لتصميم الأساسات والتصميم الهندسي.' }, icon: Mountain },
      { title: { en: 'Hydraulic Drilling Services', ar: 'خدمات الحفر الهيدروليكي' }, body: { en: 'High-efficiency hydraulic rig operations for challenging terrains.', ar: 'عمليات حفر عالية الكفاءة باستخدام الحفارات الهيدروليكية في التضاريس الصعبة.' }, icon: Gauge },
      { title: { en: 'Drilling Consulting & Logistics', ar: 'استشارات ولوجستيات الحفر' }, body: { en: 'End-to-end technical supervision, rig mobilization, and site logistics.', ar: 'الإشراف الفني المتكامل وتعبئة الحفارات والخدمات اللوجستية للموقع.' }, icon: Compass },
    ],
    methodology: [
      { title: { en: 'Exploration Planning & Site Review', ar: 'تخطيط الاستكشاف ومراجعة الموقع' }, body: { en: 'We define the exploration objectives, ground conditions, access requirements, and safest drilling approach for each site.', ar: 'نحدد أهداف الاستكشاف وظروف الأرض ومتطلبات الوصول وأفضل أسلوب حفر آمن لكل موقع.' } },
      { title: { en: 'Rig Mobilization & Setup', ar: 'تعبئة الحفارة وتجهيزها' }, body: { en: 'Rigs, crews, tooling, and support equipment are mobilized and set up with clear HSE controls.', ar: 'تُعبأ الحفارات والفرق وأدوات الحفر ومعدات الدعم وتُجهز مع ضوابط واضحة للصحة والسلامة والبيئة.' } },
      { title: { en: 'Drilling, Sampling & Logging', ar: 'الحفر وأخذ العينات والتسجيل' }, body: { en: 'Specialized drilling methods recover representative cores, chips, soil, and rock samples with disciplined logging.', ar: 'تسترجع تقنيات الحفر المتخصصة عينات ممثلة من اللباب والفتات والتربة والصخور مع تسجيل منضبط.' } },
      { title: { en: 'Technical Review & Reporting', ar: 'المراجعة الفنية وإعداد التقارير' }, body: { en: 'Field records and sample data are reviewed into clear technical outputs for exploration, design, and next-stage decisions.', ar: 'تُراجع السجلات الميدانية وبيانات العينات لإعداد مخرجات فنية واضحة للاستكشاف والتصميم وقرارات المرحلة التالية.' } },
    ],
    deliverablesTitle: { en: 'Key Deliverables', ar: 'المخرجات الرئيسية' },
    deliverables: [
      { en: 'Drilling Plans & Mobilization Records', ar: 'خطط الحفر وسجلات التعبئة' },
      { en: 'Borehole, Core & Chip Logs', ar: 'سجلات الآبار واللباب والفتات' },
      { en: 'Sample Registers & Chain-of-Custody Records', ar: 'سجلات العينات وسلسلة الحيازة' },
      { en: 'Technical Drilling Reports & Recommendations', ar: 'تقارير الحفر الفنية والتوصيات' },
    ],
  },
};
