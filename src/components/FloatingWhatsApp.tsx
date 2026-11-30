import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function FloatingWhatsApp() {
  const { language } = useLanguage();
  const label = language === 'ar' ? 'تواصل مع مهندسي GTF' : 'Chat with GTF Engineers';

  return (
    <motion.a
      href="https://wa.me/966530575880"
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-6 z-40 flex items-center gap-3 ltr:right-6 rtl:left-6"
    >
      <motion.span
        className="pointer-events-none absolute inset-0 rounded-full bg-brand-500/40"
        animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
      />
      <motion.span
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-white shadow-xl shadow-brand-500/30 transition-colors duration-300 group-hover:bg-brand-600"
      >
        <MessageCircle className="h-6 w-6" />
      </motion.span>
      <span className="pointer-events-none absolute bottom-full mb-3 whitespace-nowrap rounded-lg bg-charcoal-900 px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:-translate-y-1 group-hover:opacity-100 ltr:right-0 rtl:left-0">
        {label}
      </span>
    </motion.a>
  );
}
