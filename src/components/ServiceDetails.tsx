import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, FlaskConical, Map, Waves } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { t, type Bilingual, type Service } from '@/i18n/translations';
import type { IconItem } from '@/i18n/serviceContent';
import { serviceContent } from '@/i18n/serviceContent';

const labels = {
  overview: { en: 'Service overview', ar: 'نظرة عامة على الخدمة' },
  materials: { en: 'Core materials', ar: 'المواد الأساسية' },
  capabilities: { en: 'Key capabilities', ar: 'القدرات الرئيسية' },
  land: { en: 'Land Survey', ar: 'المسح البري' },
  marine: { en: 'Bathymetric Survey', ar: 'المسح البحري' },
  landIntro: { en: 'Precision measurement and spatial control for every stage of development.', ar: 'قياس دقيق وتحكم مكاني لكل مرحلة من مراحل التطوير.' },
  marineIntro: { en: 'Specialist marine data for safe design and informed decisions below the waterline.', ar: 'بيانات بحرية متخصصة لتصميم آمن وقرارات مستنيرة تحت سطح الماء.' },
  onSiteTitle: { en: 'Dedicated On-Site Testing Laboratories', ar: 'معامل اختبار ميدانية مخصصة' },
  onSiteBody: { en: 'GTF can establish project-specific on-site laboratories ranging from basic site-testing facilities to complete, fully fledged dedicated labs. This gives clients, consultants, and contractors direct access to witness the entire testing process, shorten feedback cycles, and keep quality decisions close to the work.', ar: 'تستطيع GTF إنشاء معامل اختبار مخصصة للمشروع، بدءاً من مرافق الاختبار الأساسية في الموقع وحتى المعامل المتكاملة والمجهزة بالكامل. ويمنح ذلك العملاء والاستشاريين والمقاولين وصولاً مباشراً لمتابعة عملية الاختبار كاملة، وتقليص دورات الملاحظات، وإبقاء قرارات الجودة قريبة من العمل.' },
  onSitePoints: [
    { en: 'Project-specific equipment and trained personnel', ar: 'معدات وموظفون مدربون مخصصون للمشروع' },
    { en: 'Direct client and consultant witnessing', ar: 'إمكانية حضور العميل والاستشاري مباشرة' },
    { en: 'Fast, traceable results for active works', ar: 'نتائج سريعة وقابلة للتتبع للأعمال الجارية' },
  ] as Bilingual[],
};

function IconCard({ item }: { item: IconItem }) {
  const { language } = useLanguage();
  return (
    <motion.article whileHover={{ y: -5 }} className="rounded-xl border border-charcoal-100 bg-white p-5 transition-all duration-300 hover:border-brand-300 hover:shadow-lg">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
        <item.icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-base font-bold text-charcoal-900">{t(item.title, language)}</h3>
      {item.body ? <p className="mt-2 text-sm leading-relaxed text-charcoal-500">{t(item.body, language)}</p> : null}
    </motion.article>
  );
}

function Checklist({ items }: { items: Bilingual[] }) {
  const { language } = useLanguage();
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item, index) => (
        <motion.div key={item.en} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.04 }} className="flex items-start gap-3 rounded-xl border border-charcoal-100 bg-white p-4">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-600">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="pt-1 text-sm font-semibold leading-relaxed text-charcoal-800">{t(item, language)}</span>
        </motion.div>
      ))}
    </div>
  );
}

function SurveyPanel({ items, marine }: { items: Bilingual[]; marine: boolean }) {
  const { language } = useLanguage();
  return (
    <div className="rounded-2xl border border-charcoal-100 bg-white p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
          {marine ? <Waves className="h-6 w-6" /> : <Map className="h-6 w-6" />}
        </span>
        <div>
          <h3 className="text-xl font-bold text-charcoal-900">{t(marine ? labels.marine : labels.land, language)}</h3>
          <p className="mt-1 text-sm leading-relaxed text-charcoal-500">{t(marine ? labels.marineIntro : labels.landIntro, language)}</p>
        </div>
      </div>
      <div className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.en} className="flex items-start gap-3 border-b border-charcoal-100 py-3 text-sm font-medium text-charcoal-700">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
            <span>{t(item, language)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ServiceDetails({ service }: { service: Service }) {
  const { language } = useLanguage();
  const content = serviceContent[service.id];
  const [surveyTab, setSurveyTab] = useState<'land' | 'marine'>('land');

  return (
    <div className="space-y-12">
      <section>
        <p className="section-eyebrow">{t(labels.overview, language)}</p>
        <h2 className="section-title mt-3">{t(service.title, language)}</h2>
        <p className="mt-5 text-base leading-[1.9] text-charcoal-600 sm:text-lg">{t(content.overview, language)}</p>
      </section>

      {content.materials ? (
        <section>
          <h2 className="text-2xl font-bold text-charcoal-900">{t(content.sectionTitle, language)}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {content.materials.map((item) => <IconCard key={item.title.en} item={item} />)}
          </div>
        </section>
      ) : null}

      {content.checklist ? (
        <section>
          <h2 className="text-2xl font-bold text-charcoal-900">{t(content.sectionTitle, language)}</h2>
          <div className="mt-6"><Checklist items={content.checklist} /></div>
        </section>
      ) : null}

      {content.landSurvey && content.bathymetricSurvey ? (
        <section>
          <h2 className="text-2xl font-bold text-charcoal-900">{t(content.sectionTitle, language)}</h2>
          <div className="mt-6 flex flex-wrap gap-2 rounded-xl bg-charcoal-50 p-2">
            <button type="button" onClick={() => setSurveyTab('land')} aria-pressed={surveyTab === 'land'} className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-bold transition-colors ${surveyTab === 'land' ? 'bg-white text-brand-700 shadow-sm' : 'text-charcoal-500 hover:text-charcoal-900'}`}>
              <Map className="h-4 w-4" />{t(labels.land, language)}
            </button>
            <button type="button" onClick={() => setSurveyTab('marine')} aria-pressed={surveyTab === 'marine'} className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-bold transition-colors ${surveyTab === 'marine' ? 'bg-white text-brand-700 shadow-sm' : 'text-charcoal-500 hover:text-charcoal-900'}`}>
              <Waves className="h-4 w-4" />{t(labels.marine, language)}
            </button>
          </div>
          <div className="mt-4"><SurveyPanel items={surveyTab === 'land' ? content.landSurvey : content.bathymetricSurvey} marine={surveyTab === 'marine'} /></div>
        </section>
      ) : null}

      {content.expertise ? (
        <section>
          <h2 className="text-2xl font-bold text-charcoal-900">{t(content.sectionTitle, language)}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">{content.expertise.map((item) => <IconCard key={item.title.en} item={item} />)}</div>
        </section>
      ) : null}

      {content.inspections ? (
        <section>
          <h2 className="text-2xl font-bold text-charcoal-900">{t(content.sectionTitle, language)}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">{content.inspections.map((item) => <IconCard key={item.title.en} item={item} />)}</div>
        </section>
      ) : null}

      {service.id === 'material-testing' ? (
        <section className="overflow-hidden rounded-2xl bg-charcoal-900 p-7 text-white sm:p-9">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white"><FlaskConical className="h-6 w-6" /></span>
            <div>
              <h2 className="text-2xl font-bold">{t(labels.onSiteTitle, language)}</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-200 sm:text-base">{t(labels.onSiteBody, language)}</p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {labels.onSitePoints.map((point) => <div key={point.en} className="flex items-start gap-2 text-sm text-charcoal-100"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" /><span>{t(point, language)}</span></div>)}
          </div>
        </section>
      ) : null}
    </div>
  );
}
