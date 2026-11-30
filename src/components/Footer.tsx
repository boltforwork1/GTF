import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { services, t, translations } from '@/i18n/translations';

export default function Footer() {
  const { language } = useLanguage();
  const tr = translations;

  return (
    <footer className="bg-charcoal-900 text-charcoal-100">
      <div className="container-gtf grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="inline-flex rounded-xl bg-white px-4 py-3 shadow-sm">
            <img src="/logo.png" alt="GTF Geotech Testing" className="h-12 w-auto object-contain" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-charcoal-300">
            {t(tr.footer.about, language)}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">{t(tr.footer.quickLinks, language)}</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link to="/" className="text-charcoal-300 transition-colors hover:text-brand-400">{t(tr.nav.home, language)}</Link></li>
            <li><Link to="/about" className="text-charcoal-300 transition-colors hover:text-brand-400">{t(tr.nav.about, language)}</Link></li>
            <li><Link to="/services" className="text-charcoal-300 transition-colors hover:text-brand-400">{t(tr.nav.services, language)}</Link></li>
            <li><Link to="/contact" className="text-charcoal-300 transition-colors hover:text-brand-400">{t(tr.nav.contact, language)}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">{t(tr.footer.servicesTitle, language)}</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((service) => (
              <li key={service.id}>
                <Link to={service.path} className="text-charcoal-300 transition-colors hover:text-brand-400">
                  {t(service.title, language)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">{t(tr.footer.contactTitle, language)}</h3>
          <ul className="mt-5 space-y-4 text-sm text-charcoal-300">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
              <span>{t(tr.footer.location, language)}<br />{language === 'ar' ? 'خدمة جميع مناطق المملكة' : 'Serving all of Saudi Arabia'}</span>
            </li>
            <li>
              <a href={tr.contact.phoneHref} className="flex items-center gap-3 transition-colors hover:text-brand-400">
                <Phone className="h-5 w-5 shrink-0 text-brand-400" />
                <span dir="ltr">{tr.contact.phone}</span>
              </a>
            </li>
            <li>
              <a href="https://wa.me/966530575880" target="_blank" rel="noreferrer" className="flex items-center gap-3 transition-colors hover:text-brand-400">
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-brand-400 text-[10px] font-bold text-brand-400">W</span>
                <span>{language === 'ar' ? 'واتساب مباشر' : 'Direct WhatsApp'}</span>
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-brand-400" />
              info@gtf.com.sa
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-charcoal-800">
        <div className="container-gtf flex flex-col items-center justify-between gap-2 py-6 text-xs text-charcoal-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {t(tr.footer.rights, language)}</p>
          <p className="font-semibold tracking-widest text-brand-400">ASTM · BS · AASHTO · DIN · ISO</p>
        </div>
      </div>
    </footer>
  );
}
