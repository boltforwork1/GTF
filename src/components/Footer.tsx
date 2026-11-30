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
          <div className="flex items-center gap-2">
            <span className="text-2xl font-extrabold tracking-tight text-brand-400">
              {tr.brand.name}
            </span>
            <span className="hidden h-6 w-px bg-charcoal-700 sm:block" />
            <span className="hidden text-[11px] font-bold uppercase tracking-[0.25em] text-white sm:block">
              {t(tr.brand.tagline, language)}
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-charcoal-300">
            {t(tr.footer.about, language)}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">
            {t(tr.footer.quickLinks, language)}
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link to="/" className="text-charcoal-300 transition-colors hover:text-brand-400">
                {t(tr.nav.home, language)}
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-charcoal-300 transition-colors hover:text-brand-400">
                {t(tr.nav.about, language)}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-charcoal-300 transition-colors hover:text-brand-400">
                {t(tr.nav.contact, language)}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">
            {t(tr.footer.servicesTitle, language)}
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  to={s.path}
                  className="text-charcoal-300 transition-colors hover:text-brand-400"
                >
                  {t(s.title, language)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">
            {t(tr.footer.contactTitle, language)}
          </h3>
          <ul className="mt-4 space-y-4 text-sm text-charcoal-300">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
              {t(tr.footer.location, language)}
            </li>
            <li>
              <a
                href={tr.contact.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-brand-400"
              >
                <Phone className="h-5 w-5 shrink-0 text-brand-400" />
                <span dir="ltr">{tr.contact.phone}</span>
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
          <p>
            © {new Date().getFullYear()} {t(tr.footer.rights, language)}
          </p>
          <p className="font-semibold tracking-widest text-brand-400">ASTM · BS · AASHTO · DIN · ISO</p>
        </div>
      </div>
    </footer>
  );
}
