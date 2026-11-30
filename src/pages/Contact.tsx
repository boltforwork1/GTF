import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { Reveal, Stagger, StaggerItem } from '@/components/Motion';
import { useLanguage } from '@/context/LanguageContext';
import { services, t, translations, type Bilingual } from '@/i18n/translations';

interface FormState {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  details: string;
}

const initialForm: FormState = {
  name: '', company: '', phone: '', email: '', service: '', location: '', details: '',
};

const labels = {
  name: { en: 'Full Name', ar: 'الاسم الكامل' },
  company: { en: 'Company Name', ar: 'اسم الشركة' },
  phone: { en: 'Phone Number', ar: 'رقم الجوال' },
  email: { en: 'Email Address', ar: 'البريد الإلكتروني' },
  service: { en: 'Service Required', ar: 'الخدمة المطلوبة' },
  location: { en: 'Project Location', ar: 'موقع المشروع' },
  details: { en: 'Project Details', ar: 'تفاصيل المشروع' },
  namePh: { en: 'Your full name', ar: 'اكتب اسمك الكامل' },
  companyPh: { en: 'Your company', ar: 'اسم الشركة' },
  phonePh: { en: '+966 5X XXX XXXX', ar: '+966 5X XXX XXXX' },
  detailsPh: { en: 'Tell us about your scope, timeline, and testing needs...', ar: 'حدثنا عن نطاق العمل والمدة واحتياجات الاختبار...' },
  selectService: { en: 'Select a service', ar: 'اختر الخدمة' },
  selectLocation: { en: 'Select a region', ar: 'اختر المنطقة' },
  submit: { en: 'Send Request', ar: 'إرسال الطلب' },
  whatsapp: { en: 'Send via WhatsApp', ar: 'إرسال عبر واتساب' },
  success: { en: 'Thank you. Your request has been received and our team will contact you shortly.', ar: 'شكراً لكم. تم استلام طلبكم وسيتواصل معكم فريقنا قريباً.' },
  required: { en: 'Please complete all required fields.', ar: 'يرجى تعبئة جميع الحقول المطلوبة.' },
  phoneCard: { en: 'Phone', ar: 'الهاتف' },
  whatsappCard: { en: 'WhatsApp', ar: 'واتساب' },
  emailCard: { en: 'Email', ar: 'البريد الإلكتروني' },
  locationCard: { en: 'Head Office & Coverage', ar: 'المقر والتغطية' },
};

const regions: Bilingual[] = [
  { en: 'Eastern Province', ar: 'المنطقة الشرقية' },
  { en: 'Riyadh Region', ar: 'منطقة الرياض' },
  { en: 'Makkah Region', ar: 'منطقة مكة المكرمة' },
  { en: 'Madinah Region', ar: 'منطقة المدينة المنورة' },
  { en: 'Qassim Region', ar: 'منطقة القصيم' },
  { en: 'Asir Region', ar: 'منطقة عسير' },
  { en: 'Tabuk Region', ar: 'منطقة تبوك' },
  { en: 'Other KSA Region', ar: 'منطقة أخرى في المملكة' },
];

export default function Contact() {
  const { language } = useLanguage();
  const tr = translations;
  const [form, setForm] = useState<FormState>(initialForm);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const label = (value: Bilingual) => value[language];
  const updateField = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const field = event.target.name as keyof FormState;
    setForm((previous) => ({ ...previous, [field]: event.target.value }));
    setError('');
    setSent(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim() || !form.service || !form.location || !form.details.trim()) {
      setError(label(labels.required));
      return;
    }
    setError('');
    setSent(true);
  };

  const sendViaWhatsApp = () => {
    const selectedService = services.find((service) => service.id === form.service);
    const selectedLocation = regions.find((region) => region.en === form.location || region.ar === form.location);
    const message = [
      language === 'ar' ? 'طلب عرض سعر من موقع GTF' : 'GTF quote request',
      `${label(labels.name)}: ${form.name || '-'}`,
      `${label(labels.company)}: ${form.company || '-'}`,
      `${label(labels.phone)}: ${form.phone || '-'}`,
      `${label(labels.email)}: ${form.email || '-'}`,
      `${label(labels.service)}: ${selectedService ? t(selectedService.title, language) : '-'}`,
      `${label(labels.location)}: ${selectedLocation ? label(selectedLocation) : '-'}`,
      `${label(labels.details)}: ${form.details || '-'}`,
    ].join('\n');
    window.open(`https://wa.me/966530575880?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <PageHeader
        title={{ en: 'Contact Us', ar: 'اتصل بنا' }}
        eyebrow={{ en: 'Start a conversation', ar: 'ابدأ محادثة' }}
        subtitle={{ en: 'Request a quotation or speak with our engineering team about your project.', ar: 'اطلب عرض سعر أو تحدث مع فريقنا الهندسي بخصوص مشروعك.' }}
        image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2400&q=85"
      />

      <section className="engineering-grid bg-surface">
        <div className="container-gtf grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <Stagger className="space-y-4 lg:sticky lg:top-28">
            <StaggerItem>
              <motion.a whileHover={{ y: -3 }} href={tr.contact.phoneHref} className="flex items-start gap-4 rounded-xl border border-charcoal-100 bg-white p-5 shadow-sm transition-colors duration-300 hover:border-brand-300 hover:shadow-lg">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600"><Phone className="h-5 w-5" /></span>
                <div><p className="text-sm font-semibold text-charcoal-500">{label(labels.phoneCard)}</p><p dir="ltr" className="mt-1 font-bold text-charcoal-900">{tr.contact.phone}</p></div>
              </motion.a>
            </StaggerItem>
            <StaggerItem>
              <motion.a whileHover={{ y: -3 }} href="https://wa.me/966530575880" target="_blank" rel="noreferrer" className="flex items-start gap-4 rounded-xl border border-charcoal-100 bg-white p-5 shadow-sm transition-colors duration-300 hover:border-brand-300 hover:shadow-lg">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600"><MessageCircle className="h-5 w-5" /></span>
                <div><p className="text-sm font-semibold text-charcoal-500">{label(labels.whatsappCard)}</p><p dir="ltr" className="mt-1 font-bold text-charcoal-900">{language === 'ar' ? 'تواصل معنا مباشرة' : 'Chat with us directly'}</p></div>
              </motion.a>
            </StaggerItem>
            <StaggerItem>
              <motion.a whileHover={{ y: -3 }} href="mailto:info@gtf.com.sa" className="flex items-start gap-4 rounded-xl border border-charcoal-100 bg-white p-5 shadow-sm transition-colors duration-300 hover:border-brand-300 hover:shadow-lg">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600"><Mail className="h-5 w-5" /></span>
                <div><p className="text-sm font-semibold text-charcoal-500">{label(labels.emailCard)}</p><p className="mt-1 font-bold text-charcoal-900">info@gtf.com.sa</p></div>
              </motion.a>
            </StaggerItem>
            <StaggerItem>
              <div className="flex items-start gap-4 rounded-xl border border-charcoal-100 bg-white p-5 shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600"><MapPin className="h-5 w-5" /></span>
                <div><p className="text-sm font-semibold text-charcoal-500">{label(labels.locationCard)}</p><p className="mt-1 font-bold leading-relaxed text-charcoal-900">{t(tr.footer.location, language)}<br />{language === 'ar' ? 'خدمة جميع مناطق المملكة' : 'Serving all regions of KSA'}</p></div>
              </div>
            </StaggerItem>
          </Stagger>

          <Reveal direction="right" className="rounded-2xl border border-charcoal-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-8 border-b border-charcoal-100 pb-6"><p className="section-eyebrow">{language === 'ar' ? 'طلب عرض سعر' : 'Request a quote'}</p><h2 className="section-title mt-3">{language === 'ar' ? 'أخبرنا عن مشروعك' : 'Tell us about your project'}</h2></div>
            <AnimatePresence>
              {sent ? <motion.div role="status" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mb-6 rounded-lg border border-brand-200 bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-800">{label(labels.success)}</motion.div> : null}
            </AnimatePresence>
            {error ? <div role="alert" className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div> : null}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={labels.name} name="name" value={form.name} placeholder={labels.namePh} onChange={updateField} required />
                <Field label={labels.company} name="company" value={form.company} placeholder={labels.companyPh} onChange={updateField} />
                <Field label={labels.phone} name="phone" value={form.phone} placeholder={labels.phonePh} onChange={updateField} required dir="ltr" />
                <Field label={labels.email} name="email" value={form.email} onChange={updateField} required type="email" dir="ltr" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <SelectField label={labels.service} name="service" value={form.service} onChange={updateField} required>
                  <option value="">{label(labels.selectService)}</option>
                  {services.map((service) => <option key={service.id} value={service.id}>{t(service.title, language)}</option>)}
                  <option value="on-site-lab">{language === 'ar' ? 'إنشاء معمل ميداني' : 'On-site Lab Setup'}</option>
                </SelectField>
                <SelectField label={labels.location} name="location" value={form.location} onChange={updateField} required>
                  <option value="">{label(labels.selectLocation)}</option>
                  {regions.map((region) => <option key={region.en} value={region.en}>{label(region)}</option>)}
                </SelectField>
              </div>
              <div>
                <label htmlFor="details" className="mb-1.5 block text-sm font-semibold text-charcoal-700">{label(labels.details)}</label>
                <textarea id="details" name="details" value={form.details} onChange={updateField} required rows={5} placeholder={label(labels.detailsPh)} className="w-full resize-none rounded-lg border border-charcoal-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="btn-primary group"><Send className="h-4 w-4" />{label(labels.submit)}</motion.button>
                <button type="button" onClick={sendViaWhatsApp} className="inline-flex items-center justify-center gap-2 rounded-lg border border-brand-200 bg-brand-50 px-5 py-3 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-100"><MessageCircle className="h-4 w-4" />{label(labels.whatsapp)}</button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}

interface FieldProps {
  label: Bilingual;
  name: keyof FormState;
  value: string;
  placeholder?: Bilingual;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  type?: string;
  dir?: 'ltr' | 'rtl';
}

function Field({ label: fieldLabel, name, value, placeholder, onChange, required, type = 'text', dir }: FieldProps) {
  const { language } = useLanguage();
  return <div><label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-charcoal-700">{fieldLabel[language]}</label><input id={name} name={name} value={value} onChange={onChange} required={required} type={type} dir={dir} placeholder={placeholder ? placeholder[language] : undefined} className="w-full rounded-lg border border-charcoal-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 rtl:text-right" /></div>;
}

interface SelectFieldProps {
  label: Bilingual;
  name: keyof FormState;
  value: string;
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  children: ReactNode;
  required?: boolean;
}

function SelectField({ label: fieldLabel, name, value, onChange, children, required }: SelectFieldProps) {
  const { language } = useLanguage();
  return <div><label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-charcoal-700">{fieldLabel[language]}</label><select id={name} name={name} value={value} onChange={onChange} required={required} className="w-full rounded-lg border border-charcoal-200 bg-white px-4 py-3 text-sm text-charcoal-800 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20">{children}</select></div>;
}
