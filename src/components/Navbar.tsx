import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Globe, Menu, Phone, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { services, t, translations } from '@/i18n/translations';

function Logo() {
  const { language } = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);
  const { brand } = translations;

  return (
    <Link to="/" className="flex shrink-0 items-center gap-3">
      {imgFailed ? (
        <div className="flex items-center gap-2">
          <span className="text-2xl font-extrabold tracking-tight text-brand-500">
            {brand.name}
          </span>
          <span className="hidden h-6 w-px bg-charcoal-200 sm:block" />
          <span className="hidden text-[11px] font-bold uppercase tracking-[0.25em] text-charcoal-900 sm:block">
            {t(brand.tagline, language)}
          </span>
        </div>
      ) : (
        <img
          src="/logo.png"
          alt="GTF Logo"
          className="h-10 w-auto"
          onError={() => setImgFailed(true)}
        />
      )}
    </Link>
  );
}

export default function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const tr = translations.nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive ? 'text-brand-600' : 'text-charcoal-700 hover:text-brand-600'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="container-gtf flex h-20 items-center justify-between gap-4">
        {/* When at top over the hero, force readable logo/links */}
        <div className={scrolled ? '' : 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'}>
          <Logo />
        </div>

        <nav className="hidden items-center gap-8 lg:flex">
          <NavLink to="/" end className={navLinkClass}>
            {t(tr.home, language)}
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            {t(tr.about, language)}
          </NavLink>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              className={`flex items-center gap-1 text-sm font-medium transition-colors duration-200 ${
                location.pathname.startsWith('/services')
                  ? 'text-brand-600'
                  : 'text-charcoal-700 hover:text-brand-600'
              } ${scrolled ? '' : 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'}`}
            >
              {t(tr.services, language)}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`absolute top-full mt-3 w-80 overflow-hidden rounded-xl border border-charcoal-100 bg-white shadow-xl shadow-charcoal-900/10 transition-all duration-200 ltr:left-1/2 ltr:-translate-x-1/2 rtl:right-1/2 rtl:translate-x-1/2 ${
                servicesOpen
                  ? 'visible opacity-100 translate-y-0'
                  : 'invisible -translate-y-1 opacity-0'
              }`}
            >
              {services.map((s) => (
                <Link
                  key={s.id}
                  to={s.path}
                  className="flex items-start gap-3 border-b border-charcoal-50 px-5 py-3.5 transition-colors hover:bg-brand-50 last:border-b-0"
                >
                  <s.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                  <span className="text-sm font-semibold text-charcoal-900">
                    {t(s.title, language)}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <NavLink to="/contact" className={navLinkClass}>
            {t(tr.contact, language)}
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLanguage}
            className={`flex items-center gap-1.5 rounded-lg border border-charcoal-200 px-3 py-2 text-sm font-semibold text-charcoal-800 transition-colors hover:border-brand-500 hover:text-brand-600 ${
              scrolled ? 'bg-white/70' : 'bg-white/20 backdrop-blur-sm'
            }`}
            aria-label="Switch language"
          >
            <Globe className="h-4 w-4" />
            {language === 'en' ? 'العربية' : 'EN'}
          </button>

          <a
            href={translations.contact.phoneHref}
            className="btn-primary hidden !px-5 !py-2.5 md:inline-flex"
          >
            <Phone className="h-4 w-4" />
            <span dir="ltr">{translations.contact.phone}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={`rounded-lg p-2 text-charcoal-900 transition-colors hover:bg-charcoal-50 lg:hidden ${
              scrolled ? '' : 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'
            }`}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileOpen ? '' : 'pointer-events-none'
        }`}
      >
        <div
          className={`absolute inset-0 bg-charcoal-900/50 transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute inset-y-0 w-80 max-w-[85%] bg-white shadow-2xl transition-transform duration-300 ltr:left-0 rtl:right-0 ${
            mobileOpen
              ? 'translate-x-0'
              : 'ltr:-translate-x-full rtl:translate-x-full'
          }`}
        >
          <div className="flex h-20 items-center justify-between border-b border-charcoal-100 px-5">
            <Logo />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg p-2 text-charcoal-700 hover:bg-charcoal-50"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex flex-col gap-1 p-4">
            <NavLink to="/" end className={navLinkClass}>
              <span className="block rounded-lg px-4 py-3 hover:bg-brand-50">
                {t(tr.home, language)}
              </span>
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              <span className="block rounded-lg px-4 py-3 hover:bg-brand-50">
                {t(tr.about, language)}
              </span>
            </NavLink>
            <div className="rounded-lg px-4 py-3 text-xs font-bold uppercase tracking-widest text-charcoal-400">
              {t(tr.services, language)}
            </div>
            {services.map((s) => (
              <Link
                key={s.id}
                to={s.path}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-charcoal-700 hover:bg-brand-50 hover:text-brand-600"
              >
                <s.icon className="h-5 w-5 text-brand-500" />
                {t(s.title, language)}
              </Link>
            ))}
            <NavLink to="/contact" className={navLinkClass}>
              <span className="block rounded-lg px-4 py-3 hover:bg-brand-50">
                {t(tr.contact, language)}
              </span>
            </NavLink>
            <a
              href={translations.contact.phoneHref}
              className="btn-primary mt-4 w-full"
            >
              <Phone className="h-4 w-4" />
              <span dir="ltr">{translations.contact.phone}</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
