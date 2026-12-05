import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Globe, Menu, Phone, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { services, t, translations } from '@/i18n/translations';

function Logo({ scrolled }: { scrolled: boolean }) {
  const { language } = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);
  const { brand } = translations;

  return (
    <Link to="/" className="flex shrink-0 items-center gap-3">
      {imgFailed ? (
        <div className="flex items-center gap-2">
          <span className={`text-2xl font-extrabold tracking-tight ${scrolled ? 'text-brand-500' : 'text-brand-400'}`}>
            {brand.name}
          </span>
          <span className={`hidden h-6 w-px sm:block ${scrolled ? 'bg-charcoal-200' : 'bg-white/30'}`} />
          <span className={`hidden text-[11px] font-bold uppercase tracking-[0.25em] sm:block ${scrolled ? 'text-charcoal-900' : 'text-white'}`}>
            {t(brand.tagline, language)}
          </span>
        </div>
      ) : (
        <img
          src="/logo.png"
          alt="GTF Logo"
          className={`h-14 md:h-16 w-auto object-contain transition-all duration-300 ${scrolled ? 'drop-shadow-none' : 'drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]'}`}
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
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const tr = translations.nav;

  const isHome = location.pathname === '/';
  const transparent = isHome && !scrolled;

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const linkColor = (isActive: boolean) =>
    transparent
      ? `text-base md:text-lg font-semibold transition-colors duration-200 ${isActive ? 'text-brand-400' : 'text-white hover:text-brand-400'}`
      : `text-base md:text-lg font-semibold transition-colors duration-200 ${isActive ? 'text-brand-600' : 'text-[#232323] hover:text-brand-600'}`;

  const navLinkClass = ({ isActive }: { isActive: boolean }) => linkColor(isActive);

  const headerClass = transparent
    ? 'fixed inset-x-0 top-0 z-50 transition-all duration-300 bg-gradient-to-b from-black/40 to-transparent'
    : 'fixed inset-x-0 top-0 z-50 transition-all duration-300 bg-white/90 backdrop-blur-xl shadow-md border-b border-slate-200/80';

  const langBtnClass = transparent
    ? 'flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25'
    : 'flex items-center gap-1.5 rounded-lg border border-charcoal-200 bg-white/80 px-5 py-2.5 text-base font-semibold text-charcoal-800 transition-colors hover:border-brand-500 hover:text-brand-600';

  const phoneBtnClass = transparent
    ? 'hidden md:inline-flex items-center justify-center gap-2 rounded-lg bg-[#5CA941] px-5 py-2.5 text-base font-semibold text-white shadow-lg shadow-[#5CA941]/30 transition-all hover:bg-[#4A8C33]'
    : 'hidden md:inline-flex items-center justify-center gap-2 rounded-lg bg-[#5CA941] px-5 py-2.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-[#4A8C33] hover:shadow-lg hover:shadow-[#5CA941]/25';

  const mobileBtnClass = transparent
    ? 'rounded-lg p-2 text-white transition-colors hover:bg-white/10 lg:hidden'
    : 'rounded-lg p-2 text-charcoal-900 transition-colors hover:bg-charcoal-50 lg:hidden';

  return (
    <header className={headerClass}>
      <div className="container-gtf flex h-20 md:h-24 items-center justify-between gap-4">
        <Logo scrolled={!transparent} />

        <nav className="hidden items-center gap-8 lg:gap-10 lg:flex">
          <NavLink to="/" end className={navLinkClass}>
            {t(tr.home, language)}
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            {t(tr.about, language)}
          </NavLink>

          <div className="relative" ref={dropdownRef}>
            <div className="flex items-center">
              <NavLink
                to="/services"
                className={linkColor(location.pathname === '/services' || location.pathname.startsWith('/services/'))}
              >
                {t(tr.services, language)}
              </NavLink>
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                className={`flex items-center px-1 transition-colors ${transparent ? 'text-white hover:text-brand-400' : 'text-[#232323] hover:text-brand-600'}`}
                aria-label="Toggle services dropdown"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
            <div
              className={`absolute top-full mt-3 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-charcoal-900/10 transition-all duration-200 ltr:left-1/2 ltr:-translate-x-1/2 rtl:right-1/2 rtl:translate-x-1/2 ${servicesOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'}`}
            >
              <Link
                to="/services"
                className="flex items-center gap-3 border-b border-charcoal-100 bg-brand-50 px-5 py-3.5 transition-colors hover:bg-brand-100"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-xs font-bold text-white">6</span>
                <div>
                  <span className="block text-sm font-bold text-charcoal-900">
                    {language === 'ar' ? 'جميع الخدمات' : 'All Services'}
                  </span>
                  <span className="block text-xs text-charcoal-500">
                    {language === 'ar' ? 'نظرة عامة على كل القطاعات' : 'Overview of all divisions'}
                  </span>
                </div>
              </Link>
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
            className={langBtnClass}
            aria-label="Switch language"
          >
            <Globe className="h-4 w-4" />
            {language === 'en' ? 'العربية' : 'EN'}
          </button>

          <a
            href={translations.contact.phoneHref}
            className={phoneBtnClass}
          >
            <Phone className="h-4 w-4" />
            <span dir="ltr">{translations.contact.phone}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={mobileBtnClass}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {mobileOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex w-screen h-screen flex-col bg-white overflow-y-auto lg:hidden">
          <div className="flex h-20 items-center justify-between border-b border-slate-100 bg-white px-6">
            <Link to="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
              <img src="/logo.png" alt="GTF Logo" className="h-10 w-auto object-contain" />
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-brand-500 hover:text-brand-600"
                aria-label="Switch language"
              >
                <Globe className="h-4 w-4" />
                {language === 'en' ? 'العربية' : 'EN'}
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-full p-2 text-slate-800 transition-colors hover:bg-slate-100"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          <nav className="flex-1 space-y-6 overflow-y-auto px-6 py-8">
            <NavLink
              to="/"
              end
              onClick={() => setMobileOpen(false)}
              className="block border-b border-slate-50 pb-3 text-xl font-bold text-[#232323] transition-colors hover:text-[#5CA941]"
            >
              {t(tr.home, language)}
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="block border-b border-slate-50 pb-3 text-xl font-bold text-[#232323] transition-colors hover:text-[#5CA941]"
            >
              {t(tr.about, language)}
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="block border-b border-slate-50 pb-3 text-xl font-bold text-[#232323] transition-colors hover:text-[#5CA941]"
            >
              {t(tr.contact, language)}
            </NavLink>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((v) => !v)}
                className="flex w-full items-center justify-between border-b border-slate-50 pb-3 text-xl font-bold text-[#232323] transition-colors hover:text-[#5CA941]"
                aria-expanded={mobileServicesOpen}
              >
                <span>{t(tr.services, language)}</span>
                <ChevronDown
                  className={`h-5 w-5 text-slate-400 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="mt-3 space-y-1 ltr:pl-4 rtl:pr-4">
                  <Link
                    to="/services"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-base font-bold text-[#5CA941] transition-colors hover:bg-[#5CA941]/5"
                  >
                    {language === 'ar' ? 'جميع الخدمات' : 'All Services'}
                  </Link>
                  {services.map((s) => (
                    <Link
                      key={s.id}
                      to={s.path}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-base font-semibold text-[#232323] transition-colors hover:bg-[#5CA941]/5 hover:text-[#5CA941]"
                    >
                      <s.icon className="h-5 w-5 shrink-0 text-[#5CA941]" />
                      {t(s.title, language)}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <a
              href={translations.contact.phoneHref}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#5CA941] py-4 text-center text-base font-bold text-white shadow-lg shadow-[#5CA941]/30 transition-colors hover:bg-[#4A8C33]"
            >
              <Phone className="h-5 w-5" />
              <span dir="ltr">{translations.contact.phone}</span>
            </a>
          </nav>
        </div>,
        document.body,
      )}
    </header>
  );
}
