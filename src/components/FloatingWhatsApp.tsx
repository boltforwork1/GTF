import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function FloatingWhatsApp() {
  const { language } = useLanguage();
  const label = language === 'ar' ? 'تواصل مع مهندسي GTF' : 'Chat with GTF Engineers';

  return (
    <a
      href="https://wa.me/966530575880"
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="group fixed bottom-6 z-40 flex items-center gap-3 ltr:right-6 rtl:left-6"
    >
      <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-brand-500/40" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-white shadow-xl shadow-brand-500/30 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-600">
        <MessageCircle className="h-6 w-6" />
      </span>
      <span className="pointer-events-none absolute bottom-full mb-3 whitespace-nowrap rounded-lg bg-charcoal-900 px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:-translate-y-1 group-hover:opacity-100 ltr:right-0 rtl:left-0">
        {label}
      </span>
    </a>
  );
}
