import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, MessageSquare, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const WHATSAPP_URL = 'https://wa.me/966530575880';

interface QuickQuestion {
  id: string;
  question: { en: string; ar: string };
  answer: { en: string; ar: string };
  link: { label: { en: string; ar: string }; to: string };
}

const QUICK_QUESTIONS: QuickQuestion[] = [
  {
    id: 'services',
    question: { en: 'What services does GTF offer?', ar: 'ما هي الخدمات التي تقدمها GTF؟' },
    answer: {
      en: 'GTF operates six divisions: Material Testing, Geotechnical Investigation, Topographical & Bathymetric Survey, Geological Studies, Building Inspection, and Drilling Services.',
      ar: 'تعمل GTF عبر ستة أقسام: اختبارات المواد، الاستكشاف الجيوتقني، المسح الطبوغرافي والبحري، الدراسات الجيولوجية، فحص المباني، وخدمات الحفر.'
    },
    link: { label: { en: 'Explore All Services', ar: 'استكشف جميع الخدمات' }, to: '/services' },
  },
  {
    id: 'materials',
    question: { en: 'What materials do you test in your labs?', ar: 'ما هي المواد التي يتم اختبارها في مختبراتكم؟' },
    answer: {
      en: 'We test Concrete, Soil & Rock, Asphalt, Aggregates, Steel, Cement, and Water per ASTM, BS, ISO, and AASHTO standards.',
      ar: 'نختبر الخرسانة والتربة والصخور والإسفلت والركام والحديد والأسمنت والمياه وفقاً لمعايير ASTM و BS و ISO و AASHTO.',
    },
    link: { label: { en: 'View Material Testing', ar: 'عرض اختبارات المواد' }, to: '/services/material-testing' },
  },
  {
    id: 'onsite',
    question: { en: 'Can GTF set up an on-site testing laboratory?', ar: 'هل توفر GTF تجهيز مختبرات داخل موقع المشروع؟' },
    answer: {
      en: 'Yes — from basic site-testing setups to fully fledged dedicated project laboratories with direct access for clients, consultants, and contractors.',
      ar: 'نعم — من مختبرات ميدانية بسيطة إلى مختبرات مخصصة كاملة للمشاريع مع وصول مباشر للعملاء والاستشاريين والمقاولين.',
    },
    link: { label: { en: 'Material Testing & On-Site Labs', ar: 'اختبارات المواد والمختبرات الميدانية' }, to: '/services/material-testing' },
  },
  {
    id: 'geotechnical',
    question: { en: 'What does Geotechnical Investigation include?', ar: 'ماذا تشمل خدمات الاستكشاف الجيوتقني؟' },
    answer: {
      en: 'Surface & subsurface explorations, borehole drilling, SPT, CPT, plate bearing tests, groundwater monitoring, and interpretive foundation reports.',
      ar: 'استكشافات سطحية وتحت السطحية، حفر الآبار، اختبارات SPT و CPT وحمولة الصفيحة، مراقبة المياه الجوفية، وتقارير تأسيس تفسيرية.',
    },
    link: { label: { en: 'Geotechnical Investigation', ar: 'الاستكشاف الجيوتقني' }, to: '/services/geotechnical-investigation' },
  },
  {
    id: 'survey',
    question: { en: 'Do you offer Land & Bathymetric (Marine) surveys?', ar: 'هل تقدمون خدمات المسح الأرضي والبحري؟' },
    answer: {
      en: 'Yes — topographic & as-built surveys, 3D laser scanning, multi-beam seabed mapping, side-scan sonar, and ADCP wave/current measurements.',
      ar: 'نعم — مسح طبوغرافي ومسح الأعمال المنفذة، مسح بالليزر ثلاثي الأبعاد، رسم خرائط قاع البحر متعدد الأشعة، سونار مسحي، وقياسات ADCP للأمواج والتيارات.',
    },
    link: { label: { en: 'Topographical & Bathymetric Survey', ar: 'المسح الطبوغرافي والبحري' }, to: '/services/topographical-survey' },
  },
  {
    id: 'geological',
    question: { en: 'What Geological Studies do you conduct?', ar: 'ما هي الدراسات الجيولوجية التي تقدمونها؟' },
    answer: {
      en: 'Seismicity studies, fault & landslide investigations, rock rippability studies, and economic mineral resource exploration.',
      ar: 'دراسات النشاط الزلزالي، دراسات الصدوع والانهيارات الأرضية، دراسات قابلية تفتيت الصخور، واستكشاف الموارد المعدنية الاقتصادية.',
    },
    link: { label: { en: 'Geological Studies', ar: 'الدراسات الجيولوجية' }, to: '/services/geological-studies' },
  },
  {
    id: 'building',
    question: { en: 'How do you test existing buildings and concrete?', ar: 'كيف يتم فحص المباني القائمة والخرسانة؟' },
    answer: {
      en: 'Concrete structural core tests, rebound hammer surface hardness, rebar locating, void/crack detection, and crack monitoring.',
      ar: 'اختبارات النواة الإنشائية للخرسانة، اختبار مطرقة الارتداد لصلابة السطح، تحديد حديد التسليح، كشف الفراغات والتشققات، ومراقبة التشققات.',
    },
    link: { label: { en: 'Building Inspection Testing', ar: 'فحص المباني' }, to: '/services/building-inspection' },
  },
  {
    id: 'drilling',
    question: { en: 'What drilling services does GTF provide?', ar: 'ما خدمات الحفر التي تقدمها GTF؟' },
    answer: {
      en: 'GTF provides diamond, reverse circulation, hydraulic, and geotechnical drilling, supported by technical consulting, rig mobilization, and site logistics for mining and infrastructure projects.',
      ar: 'تقدم GTF الحفر الماسي والدوران العكسي والحفر الهيدروليكي والجيوتقني، مدعومة بالاستشارات الفنية وتعبئة الحفارات ولوجستيات المواقع لمشاريع التعدين والبنية التحتية.',
    },
    link: { label: { en: 'Explore Drilling Services', ar: 'استكشف خدمات الحفر' }, to: '/services/drilling-services' },
  },
  {
    id: 'location',
    question: { en: 'Where is GTF located and do you cover all of KSA?', ar: 'أين مقر الشركة وهل تغطون جميع مناطق المملكة؟' },
    answer: {
      en: 'Our offices and testing facilities are based in the Eastern Province, and we serve government and private sector projects across all regions of Saudi Arabia.',
      ar: 'مكاتبنا ومرافق الاختبار لدينا في المنطقة الشرقية، ونخدم مشاريع القطاع الحكومي والخاص في جميع مناطق المملكة العربية السعودية.',
    },
    link: { label: { en: 'About GTF', ar: 'نبذة عن GTF' }, to: '/about' },
  },
  {
    id: 'quote',
    question: { en: 'How can I request a project quotation?', ar: 'كيف يمكنني طلب عرض سعر لمشروعي؟' },
    answer: {
      en: 'You can submit your project scope through our Contact page or reach our engineering team directly via phone/WhatsApp at +966 53 057 5880.',
      ar: 'يمكنك تقديم نطاق مشروعك عبر صفحة الاتصال أو التواصل مباشرة مع فريقنا الهندسي عبر الهاتف/واتساب على +966 53 057 5880.',
    },
    link: { label: { en: 'Request a Quote', ar: 'اطلب عرض سعر' }, to: '/contact' },
  },
];

type Role = 'bot' | 'user';
interface ChatMessage {
  id: string;
  role: Role;
  text: string;
  link?: { label: string; to: string };
  isFallback?: boolean;
}

let idCounter = 0;
const nextId = () => `m${Date.now()}_${idCounter++}`;

function matchQuestion(text: string): QuickQuestion | null {
  const lower = text.trim().toLowerCase();
  if (!lower) return null;
  let best: QuickQuestion | null = null;
  let bestScore = 0;
  for (const q of QUICK_QUESTIONS) {
    const en = q.question.en.toLowerCase();
    const ar = q.question.ar;
    if (lower === en || lower === ar.toLowerCase()) {
      return q;
    }
    const enWords = en.split(/\s+/);
    const hits = enWords.filter((w) => w.length > 3 && lower.includes(w)).length;
    const score = hits / enWords.length;
    if (score > bestScore) {
      bestScore = score;
      best = q;
    }
  }
  return bestScore >= 0.5 ? best : null;
}

export default function ChatAssistant() {
  const { language, dir } = useLanguage();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [thinking, setThinking] = useState(false);
  const [input, setInput] = useState('');
  const [showQuickQuestions, setShowQuickQuestions] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isAr = language === 'ar';
  const ui = useMemo(
    () => ({
      trigger: isAr ? 'اسأل مساعد GTF' : 'Ask GTF Assistant',
      title: isAr ? 'مساعد GTF الذكي' : 'GTF Smart Assistant',
      online: isAr ? 'متصل الآن' : 'Online now',
      newChat: isAr ? 'محادثة جديدة' : 'New Chat',
      placeholder: isAr ? 'اكتب سؤالك هنا...' : 'Type your question...',
      thinking: isAr ? 'جاري التفكير...' : 'Thinking...',
      showQuick: isAr ? 'عرض الأسئلة الشائعة' : 'Show Quick Questions',
      hideQuick: isAr ? 'إخفاء الأسئلة' : 'Hide Quick Questions',
      welcome: isAr
        ? 'مرحباً بك في GTF! أنا مساعدك الذكي. كيف يمكنني مساعدتك اليوم؟ اختر سؤالاً شائعاً أدناه أو اكتب استفسارك.'
        : 'Welcome to GTF! I\'m your smart assistant. How can I help you today? Pick a common question below or type your inquiry.',
      fallback: isAr
        ? 'شكراً لتواصلك معنا! للاستفسارات الفنية الخاصة أو تفاصيل مشروعك، يُرجى التواصل مباشرة مع فريق الدعم الهندسي عبر واتساب.'
        : 'Thank you for your inquiry! For specific technical questions or customized project details, please connect directly with our engineering support team on WhatsApp.',
      whatsapp: isAr ? 'تواصل عبر واتساب' : 'Chat on WhatsApp',
    }),
    [isAr],
  );

  const resetConversation = () => {
    setMessages([{ id: nextId(), role: 'bot', text: ui.welcome }]);
    setThinking(false);
    setInput('');
    setShowQuickQuestions(false);
  };

  useEffect(() => {
    if (open && messages.length === 0) {
      resetConversation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, language]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, thinking, showQuickQuestions]);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 350);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const respondTo = (text: string) => {
    const match = matchQuestion(text);
    setThinking(true);
    window.setTimeout(() => {
      setThinking(false);
      if (match) {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId(),
            role: 'bot',
            text: match.answer[language],
            link: { label: match.link.label[language], to: match.link.to },
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { id: nextId(), role: 'bot', text: ui.fallback, isFallback: true },
        ]);
      }
    }, 800);
  };

  const sendQuick = (q: QuickQuestion) => {
    const userText = q.question[language];
    setMessages((prev) => [...prev, { id: nextId(), role: 'user', text: userText }]);
    setShowQuickQuestions(false);
    respondTo(userText);
  };

  const sendCustom = () => {
    const text = input.trim();
    if (!text || thinking) return;
    setMessages((prev) => [...prev, { id: nextId(), role: 'user', text }]);
    setInput('');
    respondTo(text);
  };

  const handleNavigate = (to: string) => {
    setOpen(false);
    navigate(to);
  };

  const remainingQuick = useMemo(() => {
    const asked = new Set(
      messages.filter((m) => m.role === 'user').map((m) => {
        const q = QUICK_QUESTIONS.find((qq) => qq.question[language] === m.text);
        return q?.id;
      }),
    );
    return QUICK_QUESTIONS.filter((q) => !asked.has(q.id));
  }, [messages, language]);

  const panel = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="chat-panel"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          dir={dir}
          className="fixed bottom-24 z-50 flex w-[92vw] max-h-[82vh] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-[390px] h-[540px] ltr:right-6 rtl:left-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-[#232323] px-4 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 shadow-lg shadow-brand-500/30">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold leading-tight">{ui.title}</p>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
                  </span>
                  <span className="text-[11px] font-medium text-charcoal-300">{ui.online}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetConversation}
                className="group relative rounded-lg p-2 text-charcoal-300 transition-colors hover:bg-white/10 hover:text-white"
                aria-label={ui.newChat}
                title={ui.newChat}
              >
                <RotateCcw className="h-4.5 w-4.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 text-charcoal-300 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div ref={bodyRef} className="flex-1 space-y-4 overflow-y-auto bg-slate-50/70 p-4">
            {messages.map((m) =>
              m.role === 'user' ? (
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[80%] rounded-2xl rounded-br-md bg-brand-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm">
                    {m.text}
                  </div>
                </div>
              ) : (
                <div key={m.id} className="flex flex-col items-start gap-2">
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-4 py-2.5 text-sm leading-relaxed text-charcoal-700 shadow-sm">
                      {m.text}
                    </div>
                  </div>
                  {m.link && (
                    <button
                      type="button"
                      onClick={() => handleNavigate(m.link!.to)}
                      className="ms-9 inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-bold text-brand-700 transition-colors hover:bg-brand-100 ltr:ms-9 rtl:me-9"
                    >
                      {m.link.label}
                      <span aria-hidden>→</span>
                    </button>
                  )}
                  {m.isFallback && (
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="ms-9 inline-flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-xs font-bold text-white shadow-md shadow-brand-500/30 transition-colors hover:bg-brand-600 ltr:ms-9 rtl:me-9"
                    >
                      <MessageSquare className="h-4 w-4" />
                      {ui.whatsapp}
                    </a>
                  )}
                </div>
              ),
            )}

            {thinking && (
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="flex items-center gap-2 rounded-2xl rounded-tl-md bg-white px-4 py-3 shadow-sm">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-brand-500"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-charcoal-400">{ui.thinking}</span>
                </div>
              </div>
            )}

            {messages.length <= 1 && (
              <div className="pt-1">
                <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-charcoal-400">
                  <Sparkles className="h-3.5 w-3.5 text-brand-500" />
                  {isAr ? 'أسئلة شائعة' : 'Quick Questions'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => sendQuick(q)}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-charcoal-700 shadow-sm transition-all hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700"
                    >
                      {q.question[language]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.length > 1 && remainingQuick.length > 0 && (
              <div className="pt-1">
                {showQuickQuestions ? (
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowQuickQuestions(false)}
                      className="mb-2.5 text-xs font-bold text-charcoal-500 underline underline-offset-2 transition-colors hover:text-brand-600"
                    >
                      {ui.hideQuick}
                    </button>
                    <div className="flex flex-wrap gap-2">
                      {remainingQuick.map((q) => (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => sendQuick(q)}
                          className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-charcoal-700 shadow-sm transition-all hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700"
                        >
                          {q.question[language]}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowQuickQuestions(true)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-charcoal-600 shadow-sm transition-all hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-brand-500" />
                    {ui.showQuick}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-slate-200 bg-white p-3">
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    sendCustom();
                  }
                }}
                placeholder={ui.placeholder}
                className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-charcoal-800 outline-none transition-colors placeholder:text-charcoal-400 focus:border-brand-500 focus:bg-white"
              />
              <button
                type="button"
                onClick={sendCustom}
                disabled={thinking || !input.trim()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white shadow-md shadow-brand-500/30 transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label={isAr ? 'إرسال' : 'Send'}
              >
                <Send className="h-4.5 w-4.5 ltr:rtl:rotate-180" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {/* Floating trigger */}
      <div className="fixed bottom-6 z-40 ltr:right-6 rtl:left-6" dir={dir}>
        <AnimatePresence>
          {open ? null : (
            <motion.button
              type="button"
              onClick={() => setOpen(true)}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              onFocus={() => setShowTooltip(true)}
              onBlur={() => setShowTooltip(false)}
              aria-label={ui.trigger}
              className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-white shadow-xl shadow-brand-500/30 transition-colors duration-300 hover:bg-brand-600"
            >
              <span className="pointer-events-none absolute inset-0 rounded-full bg-brand-500/40">
                <motion.span
                  className="block h-full w-full rounded-full bg-brand-500/40"
                  animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                />
              </span>
              <Bot className="relative h-6 w-6" />
            </motion.button>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {showTooltip && !open && (
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-none absolute bottom-full mb-3 whitespace-nowrap rounded-lg bg-[#232323] px-3 py-2 text-xs font-semibold text-white shadow-lg ltr:right-0 rtl:left-0"
            >
              {ui.trigger}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {createPortal(panel, document.body)}
    </>
  );
}
