import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { t, type Bilingual } from '@/i18n/translations';

interface FaqItem {
  q: Bilingual;
  a: Bilingual;
}

export default function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const { language } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <motion.div
            key={item.q.en}
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${isOpen ? 'border-brand-300 bg-white shadow-lg shadow-brand-900/5' : 'border-charcoal-100 bg-white hover:border-brand-200'}`}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start"
              aria-expanded={isOpen}
            >
              <span className="text-base font-bold text-charcoal-900 sm:text-lg">{t(item.q, language)}</span>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${isOpen ? 'bg-brand-500 text-white' : 'bg-brand-50 text-brand-600'}`}>
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-sm leading-relaxed text-charcoal-600 sm:text-base">{t(item.a, language)}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
