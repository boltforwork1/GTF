import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, FlaskConical, MoveRight, Phone, ScanLine, ShieldCheck, Truck, Drill } from 'lucide-react';
import HeroSlider from '@/components/HeroSlider';
import FaqAccordion from '@/components/FaqAccordion';
import { AnimatedCounter, BlurReveal, Reveal, Stagger, StaggerItem } from '@/components/Motion';
import { useLanguage } from '@/context/LanguageContext';
import { services, t, translations } from '@/i18n/translations';

const fleetIcons: Record<string, typeof Drill> = {
  Drill,
  FlaskConical,
  ScanLine,
  Truck,
};

export default function Home() {
  const { language } = useLanguage();
  const tr = translations;
  const [previewId, setPreviewId] = useState<string>(tr.home.previewTabs[0].id);
  const activePreview = tr.home.previewTabs.find((tab) => tab.id === previewId) ?? tr.home.previewTabs[0];

  return (
    <>
      <HeroSlider />

      <section className="marquee-shell border-b border-charcoal-100 bg-white py-9">
        <Reveal className="container-gtf">
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-charcoal-400">
            {t(tr.hero.standardsTitle, language)}
          </p>
          <div className="marquee-track mt-6 gap-4" aria-label={t(tr.hero.standardsTitle, language)}>
            {[...tr.standards, ...tr.standards].map((standard, index) => (
              <span key={`${standard}-${index}`} className="flex min-w-[106px] items-center justify-center rounded-lg border border-charcoal-200 bg-gradient-to-b from-white to-charcoal-50 px-5 py-3 text-sm font-extrabold tracking-[0.16em] text-charcoal-600 shadow-sm transition-colors hover:border-brand-400 hover:text-brand-600">
                {standard}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="engineering-grid bg-surface">
        <div className="container-gtf grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16">
          <BlurReveal direction="left" className="relative">
            <div className="overflow-hidden rounded-2xl shadow-2xl shadow-charcoal-900/20">
              <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=85" alt={t(tr.about.title, language)} className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
            </div>
            <motion.div whileHover={{ y: -6 }} className="absolute -bottom-6 rounded-xl bg-brand-500 px-6 py-4 text-white shadow-lg shadow-brand-500/30 ltr:-right-4 rtl:-left-4 sm:ltr:-right-6 sm:rtl:-left-6">
              <div className="flex items-center gap-3"><ShieldCheck className="h-8 w-8" /><div><p className="text-2xl font-extrabold leading-none"><AnimatedCounter value="15+" /></p><p className="mt-1 text-xs font-medium text-brand-100">{language === 'ar' ? 'سنة من الخبرة' : 'Years of Experience'}</p></div></div>
            </motion.div>
          </BlurReveal>

          <BlurReveal direction="right">
            <p className="section-eyebrow">{t(tr.about.eyebrow, language)}</p>
            <h2 className="section-title mt-3">{t(tr.about.title, language)}</h2>
            <p className="mt-5 text-base leading-[1.8] text-charcoal-600 sm:text-lg">{t(tr.about.body, language)}</p>
            <Stagger className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {tr.about.stats.map((stat) => <StaggerItem key={stat.value} className="border-s-2 border-brand-500 ps-4"><dt className="sr-only">{t(stat.label, language)}</dt><dd className="text-2xl font-extrabold text-charcoal-900 sm:text-3xl"><AnimatedCounter value={stat.value} /></dd><dd className="mt-1 text-xs font-medium text-charcoal-500 sm:text-sm">{t(stat.label, language)}</dd></StaggerItem>)}
            </Stagger>
            <div className="mt-10 flex flex-wrap gap-4"><LinkButton to="/about" primary>{t(tr.about.cta, language)}<MoveRight className="h-5 w-5 rtl:rotate-180" /></LinkButton><LinkButton to="/contact">{t(tr.nav.contact, language)}</LinkButton></div>
          </BlurReveal>
        </div>
      </section>

      <section className="engineering-grid bg-white py-20 sm:py-24">
        <div className="container-gtf">
          <BlurReveal><SectionHeading eyebrow={tr.home.servicesEyebrow} title={tr.home.servicesTitle} body={tr.home.servicesBody} /></BlurReveal>

          <BlurReveal delay={0.1} className="mt-10 rounded-2xl border border-charcoal-100 bg-surface p-3 shadow-sm">
            <p className="px-3 pb-3 pt-2 text-xs font-bold uppercase tracking-[0.18em] text-charcoal-400">{t(tr.home.previewLabel, language)}</p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {tr.home.previewTabs.map((tab) => <button key={tab.id} type="button" onClick={() => setPreviewId(tab.id)} className={`shrink-0 rounded-lg px-4 py-2.5 text-sm font-bold transition-all ${previewId === tab.id ? 'bg-charcoal-900 text-white shadow-md' : 'bg-white text-charcoal-600 hover:text-brand-600'}`}>{t(tab.title, language)}</button>)}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={activePreview.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="mt-4 flex flex-col justify-between gap-5 rounded-xl bg-charcoal-900 p-5 text-white sm:flex-row sm:items-center sm:p-6">
                <div className="flex flex-wrap gap-x-6 gap-y-3">{activePreview.points.map((point) => <span key={point.en} className="flex items-center gap-2 text-sm text-charcoal-100"><CheckCircle2 className="h-4 w-4 text-brand-400" />{t(point, language)}</span>)}</div>
                <Link to={services.find((service) => service.id === activePreview.id)?.path ?? '/contact'} className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-brand-300 transition-colors hover:text-white">{t(tr.home.viewDetails, language)}<MoveRight className="h-4 w-4 rtl:rotate-180" /></Link>
              </motion.div>
            </AnimatePresence>
          </BlurReveal>

          <Stagger className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {tr.home.serviceCards.map((card) => {
              const service = services.find((item) => item.id === card.id);
              if (!service) return null;
              return <StaggerItem key={card.id}><motion.div whileHover={{ y: -6 }} className="group overflow-hidden rounded-2xl border border-charcoal-100 bg-white shadow-sm transition-shadow duration-300 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/10"><Link to={service.path}><div className="relative h-48 overflow-hidden"><img src={card.image} alt={t(service.title, language)} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" /><div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/75 to-transparent" /><div className="absolute bottom-4 start-5 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500 text-white shadow-lg"><service.icon className="h-5 w-5" /></div><ArrowUpRight className="absolute end-5 top-5 h-5 w-5 text-white opacity-70 transition-all duration-300 group-hover:-translate-y-1 group-hover:text-brand-300 rtl:rotate-[-90deg]" /></div><div className="p-6"><h3 className="text-xl font-bold text-charcoal-900 transition-colors group-hover:text-brand-600">{t(service.title, language)}</h3><p className="mt-3 min-h-[3rem] text-sm leading-relaxed text-charcoal-500">{t(card.summary, language)}</p><div className="mt-5 flex flex-wrap gap-2">{card.tags.map((tag) => <span key={tag} className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700">{tag}</span>)}</div><div className="mt-6 flex items-center gap-2 text-sm font-bold text-brand-600">{t(tr.home.viewDetails, language)}<MoveRight className="h-4 w-4 rtl:rotate-180" /></div></div></Link></motion.div></StaggerItem>;
            })}
          </Stagger>

          <BlurReveal delay={0.1} className="mt-10 text-center">
            <Link to="/services" className="group inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:bg-charcoal-800">
              {t(tr.home.previewAll, language)}
              <MoveRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
          </BlurReveal>
        </div>
      </section>

      {/* QHSE & Vision 2030 Section */}
      <section className="relative overflow-hidden bg-charcoal-900 py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 section-glow opacity-50" />
        <div className="container-gtf relative">
          <BlurReveal>
            <p className="section-eyebrow !text-brand-400">{t(tr.qhse.eyebrow, language)}</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl">{t(tr.qhse.title, language)}</h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal-300">{t(tr.qhse.body, language)}</p>
          </BlurReveal>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <Stagger className="grid gap-5 sm:grid-cols-2">
              {tr.qhse.points.map((point) => (
                <StaggerItem key={point.title.en} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-brand-400/40 hover:bg-white/10">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{t(point.title, language)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-300">{t(point.body, language)}</p>
                </StaggerItem>
              ))}
            </Stagger>
            <BlurReveal delay={0.15} className="rounded-2xl border border-brand-400/20 bg-gradient-to-br from-brand-500/15 to-transparent p-8 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-lg shadow-brand-500/30">
                  <ShieldCheck className="h-7 w-7" />
                </span>
                <div>
                  <p className="text-3xl font-extrabold text-white">0</p>
                  <p className="text-sm font-semibold text-brand-300">{language === 'ar' ? 'حوادث | ثقافة السلامة' : 'Incidents | Safety Culture'}</p>
                </div>
              </div>
              <div className="mt-6 space-y-4 border-t border-white/10 pt-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-charcoal-300">{language === 'ar' ? 'معايير الجودة' : 'Quality Standards'}</span>
                  <span className="font-bold text-brand-400">ISO · ASTM · BS</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-charcoal-300">{language === 'ar' ? 'معايرة المعدات' : 'Equipment Calibration'}</span>
                  <span className="font-bold text-brand-400">{language === 'ar' ? 'منتظمة' : 'Regular'}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-charcoal-300">{language === 'ar' ? 'التدريب المستمر' : 'Continuous Training'}</span>
                  <span className="font-bold text-brand-400">100%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-charcoal-300">{language === 'ar' ? 'رؤية المملكة 2030' : 'Saudi Vision 2030'}</span>
                  <span className="font-bold text-brand-400">{language === 'ar' ? 'متحالفون' : 'Aligned'}</span>
                </div>
              </div>
            </BlurReveal>
          </div>
        </div>
      </section>

      {/* Fleet, Drilling Rigs & Lab Capabilities Section */}
      <section className="engineering-grid bg-surface py-20 sm:py-24">
        <div className="container-gtf">
          <BlurReveal>
            <SectionHeading eyebrow={tr.fleet.eyebrow} title={tr.fleet.title} body={tr.fleet.body} />
          </BlurReveal>
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {tr.fleet.items.map((item) => {
              const Icon = fleetIcons[item.icon] ?? ScanLine;
              return (
                <StaggerItem key={item.title.en}>
                  <motion.div whileHover={{ y: -6 }} className="group h-full overflow-hidden rounded-2xl border border-charcoal-100 bg-white shadow-sm transition-shadow duration-300 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/10">
                    <div className="relative h-44 overflow-hidden">
                      <img src={item.image} alt={t(item.title, language)} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 to-transparent" />
                      <div className="absolute bottom-4 start-5 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500 text-white shadow-lg">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-bold text-charcoal-900">{t(item.title, language)}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal-500">{t(item.body, language)}</p>
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="bg-charcoal-900 py-20 text-white section-glow sm:py-24">
        <div className="container-gtf grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center"><BlurReveal><p className="section-eyebrow !text-brand-400">{t(tr.home.advantagesEyebrow, language)}</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{t(tr.home.advantagesTitle, language)}</h2><p className="mt-5 max-w-md text-base leading-relaxed text-charcoal-300">{t(tr.home.advantagesBody, language)}</p><div className="mt-8 flex items-center gap-3 text-sm font-semibold text-brand-300"><span className="h-px w-10 bg-brand-500" />ASTM · BS · AASHTO · ISO</div></BlurReveal><Stagger className="grid gap-8 sm:grid-cols-2">{tr.home.advantages.map((advantage) => <StaggerItem key={advantage.title.en} className="border-t border-charcoal-700 pt-5"><CheckCircle2 className="h-6 w-6 text-brand-400" /><h3 className="mt-4 text-lg font-bold text-white">{t(advantage.title, language)}</h3><p className="mt-2 text-sm leading-relaxed text-charcoal-300">{t(advantage.body, language)}</p></StaggerItem>)}</Stagger></div>
      </section>

      <section className="engineering-grid bg-surface py-20 sm:py-24">
        <div className="container-gtf"><BlurReveal><SectionHeading eyebrow={tr.home.sectorsEyebrow} title={tr.home.sectorsTitle} body={tr.home.sectorsBody} /></BlurReveal><Stagger className="mt-10 grid gap-5 sm:grid-cols-2"><>{tr.home.sectors.map((sector) => <StaggerItem key={sector.title.en}><motion.article whileHover={{ y: -6 }} className="group relative h-72 overflow-hidden rounded-2xl"><img src={sector.image} alt={t(sector.title, language)} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" /><div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/30 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-6"><h3 className="text-xl font-bold text-white">{t(sector.title, language)}</h3><p className="mt-2 max-w-md translate-y-2 text-sm leading-relaxed text-charcoal-100 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">{t(sector.body, language)}</p></div></motion.article></StaggerItem>)}</></Stagger></div>
      </section>

      <section className="engineering-grid bg-white py-20 sm:py-24"><div className="container-gtf"><BlurReveal><SectionHeading eyebrow={tr.home.processEyebrow} title={tr.home.processTitle} body={tr.home.processBody} /></BlurReveal><Stagger className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6"><div className="absolute start-[12%] end-[12%] top-7 hidden h-px bg-brand-200 md:block" />{tr.home.process.map((step, index) => <StaggerItem key={step.title.en} className="relative text-center"><div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-brand-500 text-lg font-extrabold text-white shadow-lg shadow-brand-500/25">{String(index + 1).padStart(2, '0')}</div><h3 className="mt-5 text-lg font-bold text-charcoal-900">{t(step.title, language)}</h3><p className="mt-2 text-sm leading-relaxed text-charcoal-500">{t(step.body, language)}</p></StaggerItem>)}</Stagger></div></section>

      {/* FAQ Section */}
      <section className="engineering-grid bg-surface py-20 sm:py-24">
        <div className="container-gtf">
          <BlurReveal>
            <p className="section-eyebrow">{t(tr.faq.eyebrow, language)}</p>
            <h2 className="section-title mt-3">{t(tr.faq.title, language)}</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-500">{t(tr.faq.body, language)}</p>
          </BlurReveal>
          <div className="mt-10">
            <FaqAccordion items={tr.faq.items} />
          </div>
        </div>
      </section>

      <BlurReveal><section className="bg-brand-500 py-12 sm:py-16"><div className="container-gtf flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center"><div className="max-w-2xl text-white"><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t(tr.home.ctaTitle, language)}</h2><p className="mt-3 text-brand-100">{t(tr.home.ctaBody, language)}</p></div><div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row"><LinkButton to="/contact" primary>{t(tr.home.requestQuote, language)}<MoveRight className="h-5 w-5 rtl:rotate-180" /></LinkButton><a href={tr.contact.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-brand-600 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-brand-700"><Phone className="h-4 w-4" /><span dir="ltr">{t(tr.home.call, language)}</span></a></div></div></section></BlurReveal>
    </>
  );
}

function SectionHeading({ eyebrow, title, body }: { eyebrow: { en: string; ar: string }; title: { en: string; ar: string }; body: { en: string; ar: string } }) {
  const { language } = useLanguage();
  return <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"><div className="max-w-2xl"><p className="section-eyebrow">{t(eyebrow, language)}</p><h2 className="section-title mt-3">{t(title, language)}</h2></div><p className="max-w-md text-base leading-relaxed text-charcoal-500 lg:text-end rtl:lg:text-start">{t(body, language)}</p></div>;
}

function LinkButton({ to, children, primary = false }: { to: string; children: ReactNode; primary?: boolean }) {
  return <Link to={to} className={primary ? 'btn-primary group' : 'btn-outline'}>{children}</Link>;
}
