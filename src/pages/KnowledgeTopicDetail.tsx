import React, { useEffect, useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FileText,
  AlertTriangle,
  HelpCircle,
  ListChecks,
  Printer,
  ShieldCheck,
  Target,
  ArrowUp,
  Tag,
  Layers,
  XCircle,
} from 'lucide-react';
import {
  getKnowledgeTopicById,
  getCategoryById,
  getRelatedTopics,
} from '../data/knowledgeBankData';
import { cn } from '../lib/utils';

const RECENT_TOPICS_KEY = 'elijah_kb_recent_topics';

function saveRecentTopic(topicId: string) {
  try {
    const raw = localStorage.getItem(RECENT_TOPICS_KEY);
    const list: string[] = raw ? JSON.parse(raw) : [];
    const updated = [topicId, ...list.filter((id) => id !== topicId)].slice(0, 6);
    localStorage.setItem(RECENT_TOPICS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage errors silently
  }
}

export default function KnowledgeTopicDetail() {
  const { topicId } = useParams<{ topicId: string }>();
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const topic = useMemo(() => (topicId ? getKnowledgeTopicById(topicId) : undefined), [topicId]);
  const category = useMemo(() => (topic ? getCategoryById(topic.categoryId) : undefined), [topic]);
  const relatedTopics = useMemo(() => (topic ? getRelatedTopics(topic, 4) : []), [topic]);

  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizChecked, setQuizChecked] = useState<Record<number, boolean>>({});
  const [tocOpenMobile, setTocOpenMobile] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    setSelectedAnswers({});
    setQuizChecked({});
    setTocOpenMobile(false);
    if (topic) {
      saveRecentTopic(topic.id);
      document.title = `${isRtl ? topic.titleAr : topic.titleEn} | ${isRtl ? 'إيليجا' : 'ELIJAH'}`;
    }
  }, [topic, isRtl]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!topic) {
    return (
      <div className="container mx-auto px-4 sm:px-6 py-20 max-w-2xl text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#0B1B3B] text-[#DFB86B] flex items-center justify-center border border-[#C69C4D]/30">
          <BookOpen className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-black text-[#0B1B3B] dark:text-white">
          {isRtl ? 'الموضوع غير موجود' : 'Topic Not Found'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {isRtl
            ? 'ربما تم تغيير رابط الموضوع. يمكنك العودة إلى بنك المعلومات المحاسبي والبحث عن الموضوع.'
            : 'This topic link may have changed. Return to the Knowledge Bank to search all topics.'}
        </p>
        <Link
          to="/accounting-portal#knowledge-bank"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B1B3B] hover:bg-[#132A54] text-white font-bold text-sm border border-[#C69C4D]/35"
        >
          {isRtl ? <ArrowRight className="w-4 h-4 text-[#DFB86B]" /> : <ArrowLeft className="w-4 h-4 text-[#DFB86B]" />}
          <span>{isRtl ? 'العودة إلى بنك المعلومات' : 'Back to Knowledge Bank'}</span>
        </Link>
      </div>
    );
  }

  const levelLabels = {
    beginner: { ar: 'مبتدئ', en: 'Beginner' },
    intermediate: { ar: 'متوسط', en: 'Intermediate' },
    advanced: { ar: 'متقدم', en: 'Advanced' },
  };

  const tocItems = [
    { id: 'sec-overview', ar: 'التعريف والهدف ومتى نستخدمها', en: 'Overview, Goal & Scope' },
    { id: 'sec-docs', ar: 'المستندات وخطوات التنفيذ', en: 'Documents & Steps' },
    { id: 'sec-entries', ar: 'القيود اليومية (مدين ودائن)', en: 'Journal Entries' },
    ...(topic.example ? [{ id: 'sec-example', ar: 'المثال الرقمي العملي', en: 'Practical Example' }] : []),
    { id: 'sec-impact', ar: 'الأثر على القوائم المالية', en: 'Financial Statement Impact' },
    { id: 'sec-mistakes', ar: 'الأخطاء الشائعة ونقاط الرقابة', en: 'Mistakes & Audit Checks' },
    ...(topic.quiz.length > 0 ? [{ id: 'sec-quiz', ar: 'اختبار سريع للفهم', en: 'Quick Self-Check Quiz' }] : []),
    { id: 'sec-related', ar: 'الموضوعات المرتبطة والمراجع', en: 'Related Topics & References' },
  ];

  const ArrowNext = isRtl ? ArrowLeft : ArrowRight;
  const ArrowBack = isRtl ? ArrowRight : ArrowLeft;
  const formatNum = (n?: number) => (typeof n === 'number' ? n.toLocaleString(isRtl ? 'ar-EG' : 'en-US') : '—');

  return (
    <div className={cn('bg-[#F8F9FB] dark:bg-[#071126] pb-20 print:bg-white print:pb-4', isRtl ? 'text-right' : 'text-left')}>
      {/* Header Hero */}
      <section className="bg-[#0B1B3B] text-white py-12 md:py-16 relative overflow-hidden print:bg-white print:text-[#0B1B3B] print:py-6 print:border-b-2 print:border-[#C69C4D]">
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] gold-gradient print:hidden" />
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
            <Link
              to="/accounting-portal#knowledge-bank"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#DFB86B] hover:text-white transition-colors"
            >
              <ArrowBack className="w-4 h-4" />
              <span>{isRtl ? 'العودة إلى بنك المعلومات المحاسبي' : 'Back to Knowledge Bank'}</span>
            </Link>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-[#C69C4D] text-white hover:text-[#0B1B3B] dark:hover:text-[#0B1B3B] border border-white/15 text-xs font-bold transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{isRtl ? 'طباعة الموضوع / PDF' : 'Print Topic / PDF'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-bold">
            {category && (
              <span className="px-3 py-1 rounded-full bg-[#C69C4D] text-[#0B1B3B]">
                {isRtl ? category.titleAr : category.titleEn}
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-white/10 text-slate-100 border border-white/15 print:bg-slate-100 print:text-[#0B1B3B] print:border-slate-300">
              {isRtl ? levelLabels[topic.level].ar : levelLabels[topic.level].en}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 text-slate-200 border border-white/15 tabular-nums print:bg-slate-100 print:text-[#0B1B3B] print:border-slate-300">
              <Clock className="w-3.5 h-3.5 text-[#DFB86B] print:text-[#9F7A32]" />
              {topic.readTimeMinutes} {isRtl ? 'دقائق قراءة' : 'min read'}
            </span>
            <span className="text-slate-300 tabular-nums print:text-slate-600">
              {isRtl ? `آخر تحديث: ${topic.updatedAt}` : `Updated: ${topic.updatedAt}`}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black leading-snug text-white max-w-4xl print:text-[#0B1B3B]">
            {isRtl ? topic.titleAr : topic.titleEn}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl print:text-slate-700">
            {isRtl ? topic.summaryAr : topic.summaryEn}
          </p>

          {/* Direct Links to Existing Pages & Related Tools */}
          {((topic.existingPageLinks && topic.existingPageLinks.length > 0) ||
            (topic.relatedTools && topic.relatedTools.length > 0)) && (
            <div className="flex flex-wrap gap-2.5 pt-2 print:hidden">
              {topic.existingPageLinks?.map((page) => (
                <Link
                  key={page.path}
                  to={page.path}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C69C4D] hover:bg-[#DFB86B] text-[#0B1B3B] text-xs font-black transition-colors"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{isRtl ? page.labelAr : page.labelEn}</span>
                  <ArrowNext className="w-3.5 h-3.5" />
                </Link>
              ))}
              {topic.relatedTools?.map((tool) => (
                <Link
                  key={tool.id}
                  to={`/accounting-tools?tool=${tool.id}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-[#C69C4D]/45 text-xs font-bold transition-colors"
                >
                  <Calculator className="w-3.5 h-3.5 text-[#DFB86B]" />
                  <span>{isRtl ? tool.labelAr : tool.labelEn}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl mt-8">
        {/* Official Review Notice for Tax / Standards Topics */}
        {topic.officialReviewNotice && (
          <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300/70 dark:border-amber-700/60 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm font-semibold text-amber-950 dark:text-amber-100 leading-relaxed">
              {isRtl ? topic.officialReviewNotice.ar : topic.officialReviewNotice.en}
            </p>
          </div>
        )}

        {/* Mobile TOC Accordion */}
        <div className="lg:hidden mb-6 print:hidden">
          <button
            type="button"
            onClick={() => setTocOpenMobile((v) => !v)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] text-sm font-bold text-[#0B1B3B] dark:text-white cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#C69C4D]" />
              {isRtl ? 'فهرس الموضوع' : 'Table of Contents'}
            </span>
            {tocOpenMobile ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          {tocOpenMobile && (
            <nav className="mt-2 p-3 rounded-xl bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] space-y-1">
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setTocOpenMobile(false)}
                  className="block px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#C69C4D]/10 hover:text-[#0B1B3B] dark:hover:text-[#DFB86B]"
                >
                  {isRtl ? item.ar : item.en}
                </a>
              ))}
            </nav>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sticky TOC */}
          <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24 space-y-5 print:hidden">
            <div className="bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-2xl p-5 space-y-3">
              <h2 className="text-xs font-black text-[#9F7A32] dark:text-[#DFB86B] flex items-center gap-2">
                <FileText className="w-4 h-4" />
                {isRtl ? 'فهرس المحتوى' : 'Contents'}
              </h2>
              <nav className="space-y-1">
                {tocItems.map((item, idx) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="flex items-start gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-[#C69C4D]/10 hover:text-[#0B1B3B] dark:hover:text-[#DFB86B] transition-colors"
                  >
                    <span className="text-[#C69C4D] font-black tabular-nums">{idx + 1}.</span>
                    <span>{isRtl ? item.ar : item.en}</span>
                  </a>
                ))}
              </nav>
            </div>

            {topic.keywords.length > 0 && (
              <div className="bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-2xl p-5 space-y-3">
                <h3 className="text-xs font-black text-[#0B1B3B] dark:text-slate-200 flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-[#C69C4D]" />
                  {isRtl ? 'كلمات مفتاحية' : 'Keywords'}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {topic.keywords.slice(0, 8).map((kw) => (
                    <span
                      key={kw}
                      className="px-2.5 py-1 rounded-md bg-[#F2F4F8] dark:bg-[#132A54] text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Article Body */}
          <article className="lg:col-span-9 print:col-span-12 space-y-7 min-w-0">
            {/* 1–4: Definition, Objective, When to Use */}
            <section id="sec-overview" className="scroll-mt-24 bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-2xl p-5 sm:p-7 space-y-6">
              <div className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-black text-[#0B1B3B] dark:text-white flex items-center gap-2.5">
                  <BookOpen className="w-5 h-5 text-[#C69C4D] shrink-0" />
                  <span>{isRtl ? '1. التعريف المبسط والدقيق' : '1. Definition'}</span>
                </h2>
                <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-8">
                  {isRtl ? topic.definitionAr : topic.definitionEn}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E2E6EE] dark:border-[#1E2F52]">
                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#071126] border border-[#E2E6EE] dark:border-[#1E2F52] space-y-1.5">
                  <h3 className="text-sm font-black text-[#0B1B3B] dark:text-[#DFB86B] flex items-center gap-2">
                    <Target className="w-4 h-4 text-[#C69C4D] shrink-0" />
                    {isRtl ? '2. الهدف والأهمية' : '2. Objective & Importance'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isRtl ? topic.objectiveAr : topic.objectiveEn}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#071126] border border-[#E2E6EE] dark:border-[#1E2F52] space-y-1.5">
                  <h3 className="text-sm font-black text-[#0B1B3B] dark:text-[#DFB86B] flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#C69C4D] shrink-0" />
                    {isRtl ? '3. متى نستخدم هذه المعالجة؟' : '3. When to Apply'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isRtl ? topic.whenToUseAr : topic.whenToUseEn}
                  </p>
                </div>
              </div>
            </section>

            {/* 5–6: Required Documents & Execution Steps */}
            <section id="sec-docs" className="scroll-mt-24 bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-2xl p-5 sm:p-7 space-y-6">
              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-black text-[#0B1B3B] dark:text-white flex items-center gap-2.5">
                  <FileText className="w-5 h-5 text-[#C69C4D] shrink-0" />
                  <span>{isRtl ? '4. المستندات المطلوبة' : '4. Required Documents'}</span>
                </h2>
                <ul className="space-y-2">
                  {topic.requiredDocuments.map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0D7A5F] dark:text-emerald-400 shrink-0 mt-1" />
                      <span>{isRtl ? doc.ar : doc.en}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#E2E6EE] dark:border-[#1E2F52]">
                <h2 className="text-lg sm:text-xl font-black text-[#0B1B3B] dark:text-white flex items-center gap-2.5">
                  <ListChecks className="w-5 h-5 text-[#C69C4D] shrink-0" />
                  <span>{isRtl ? '5. خطوات التنفيذ المحاسبي' : '5. Accounting Execution Steps'}</span>
                </h2>
                <ol className="space-y-3">
                  {topic.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#071126] border border-[#E2E6EE] dark:border-[#1E2F52]">
                      <span className="w-6 h-6 rounded-full bg-[#0B1B3B] dark:bg-[#C69C4D] text-[#DFB86B] dark:text-[#0B1B3B] text-xs font-black flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        {isRtl ? step.ar : step.en}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* 7: Journal Entries */}
            <section id="sec-entries" className="scroll-mt-24 bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-2xl p-5 sm:p-7 space-y-5">
              <h2 className="text-lg sm:text-xl font-black text-[#0B1B3B] dark:text-white flex items-center gap-2.5">
                <Calculator className="w-5 h-5 text-[#C69C4D] shrink-0" />
                <span>{isRtl ? '6. القيود اليومية التوضيحية (مدين ودائن)' : '6. Illustrative Journal Entries (Debit & Credit)'}</span>
              </h2>

              <div className="space-y-5">
                {topic.journalEntries.map((entry, eIdx) => {
                  const totalDebit = entry.lines.reduce((s, l) => s + (l.debit || 0), 0);
                  const totalCredit = entry.lines.reduce((s, l) => s + (l.credit || 0), 0);
                  const balanced = totalDebit === totalCredit && totalDebit > 0;

                  return (
                    <div key={eIdx} className="rounded-xl border border-[#E2E6EE] dark:border-[#1E2F52] overflow-hidden">
                      <div className="px-4 py-3 bg-[#0B1B3B] text-white flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-bold">
                          {isRtl ? entry.titleAr : entry.titleEn}
                        </span>
                        {balanced && (
                          <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                            {isRtl ? 'قيد متوازن ✓' : 'Balanced ✓'}
                          </span>
                        )}
                      </div>
                      {(entry.noteAr || entry.noteEn) && (
                        <p className="px-4 py-2 text-xs text-amber-900 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/30 border-b border-[#E2E6EE] dark:border-[#1E2F52]">
                          {isRtl ? entry.noteAr : entry.noteEn}
                        </p>
                      )}
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[330px] text-xs sm:text-sm">
                          <thead>
                            <tr className="bg-[#F2F4F8] dark:bg-[#102246]">
                              <th className={cn('px-3 sm:px-4 py-3 font-bold text-[#0B1B3B] dark:text-[#DFB86B]', isRtl ? 'text-right' : 'text-left')}>
                                {isRtl ? 'اسم الحساب' : 'Account'}
                              </th>
                              <th className="px-2 sm:px-4 py-3 font-bold text-[#0B1B3B] dark:text-[#DFB86B] text-center w-24 sm:w-32">
                                {isRtl ? 'مدين (ج.م)' : 'Debit (EGP)'}
                              </th>
                              <th className="px-2 sm:px-4 py-3 font-bold text-[#0B1B3B] dark:text-[#DFB86B] text-center w-24 sm:w-32">
                                {isRtl ? 'دائن (ج.م)' : 'Credit (EGP)'}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {entry.lines.map((line, lIdx) => (
                              <tr key={lIdx} className="border-t border-[#EDF0F5] dark:border-[#1A2B4C]">
                                <td className={cn('px-3 sm:px-4 py-3 text-slate-700 dark:text-slate-200 font-medium break-words', line.credit && (isRtl ? 'pr-7 sm:pr-10' : 'pl-7 sm:pl-10'))}>
                                  {isRtl ? line.accountAr : line.accountEn}
                                </td>
                                <td className="px-2 sm:px-4 py-3 text-center font-bold tabular-nums text-[#0B1B3B] dark:text-emerald-300 whitespace-nowrap">
                                  {line.debit ? formatNum(line.debit) : '—'}
                                </td>
                                <td className="px-2 sm:px-4 py-3 text-center font-bold tabular-nums text-[#0B1B3B] dark:text-[#DFB86B] whitespace-nowrap">
                                  {line.credit ? formatNum(line.credit) : '—'}
                                </td>
                              </tr>
                            ))}
                            <tr className="bg-[#F8F9FB] dark:bg-[#09152B] border-t-2 border-[#C69C4D]/40 font-black">
                              <td className="px-3 sm:px-4 py-2.5 text-[#0B1B3B] dark:text-white">
                                {isRtl ? 'الإجمالي' : 'Total'}
                              </td>
                              <td className="px-2 sm:px-4 py-2.5 text-center tabular-nums text-[#0B1B3B] dark:text-white whitespace-nowrap">
                                {formatNum(totalDebit)}
                              </td>
                              <td className="px-2 sm:px-4 py-2.5 text-center tabular-nums text-[#0B1B3B] dark:text-white whitespace-nowrap">
                                {formatNum(totalCredit)}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 8: Numeric Example */}
            {topic.example && (
              <section id="sec-example" className="scroll-mt-24 bg-white dark:bg-[#0D1B36] border border-[#C69C4D]/40 rounded-2xl p-5 sm:p-7 space-y-4">
                <h2 className="text-lg sm:text-xl font-black text-[#0B1B3B] dark:text-white">
                  {isRtl ? `7. ${topic.example.titleAr}` : `7. ${topic.example.titleEn}`}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isRtl ? topic.example.scenarioAr : topic.example.scenarioEn}
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#E2E6EE] dark:border-[#1E2F52]">
                  <table className="w-full min-w-[280px] text-xs sm:text-sm">
                    <tbody>
                      {topic.example.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="border-b last:border-b-0 border-[#EDF0F5] dark:border-[#1A2B4C]">
                          <td className="px-3 sm:px-4 py-3 font-semibold text-slate-700 dark:text-slate-200 break-words">
                            {isRtl ? row.labelAr : row.labelEn}
                          </td>
                          <td className="px-3 sm:px-4 py-3 font-black text-[#0B1B3B] dark:text-[#DFB86B] tabular-nums whitespace-nowrap text-center">
                            {isRtl ? row.valueAr : row.valueEn}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs font-semibold text-[#9F7A32] dark:text-[#DFB86B]">
                  {isRtl ? topic.example.noteAr : topic.example.noteEn}
                </p>
              </section>
            )}

            {/* 9: Financial Statements Impact */}
            <section id="sec-impact" className="scroll-mt-24 bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-2xl p-5 sm:p-7 space-y-4">
              <h2 className="text-lg sm:text-xl font-black text-[#0B1B3B] dark:text-white flex items-center gap-2.5">
                <Layers className="w-5 h-5 text-[#C69C4D] shrink-0" />
                <span>{isRtl ? 'أثر المعالجة على القوائم المالية' : 'Impact on Financial Statements'}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {topic.financialStatementsImpact.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#071126] border border-[#E2E6EE] dark:border-[#1E2F52] space-y-1">
                    <h3 className="text-sm font-black text-[#0B1B3B] dark:text-[#DFB86B]">
                      {isRtl ? item.statementAr : item.statementEn}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {isRtl ? item.effectAr : item.effectEn}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 10–11: Common Mistakes & Audit Checklist */}
            <section id="sec-mistakes" className="scroll-mt-24 bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-2xl p-5 sm:p-7 space-y-6">
              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-black text-[#0B1B3B] dark:text-white flex items-center gap-2.5">
                  <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>{isRtl ? 'الأخطاء الشائعة وكيفية تجنبها' : 'Common Mistakes & Fixes'}</span>
                </h2>
                <div className="space-y-3">
                  {topic.commonMistakes.map((cm, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/40 space-y-1.5">
                      <p className="text-sm font-bold text-rose-800 dark:text-rose-300">
                        ✗ {isRtl ? cm.mistakeAr : cm.mistakeEn}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-emerald-800 dark:text-emerald-300">
                        ✓ {isRtl ? cm.fixAr : cm.fixEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#E2E6EE] dark:border-[#1E2F52]">
                <h2 className="text-lg sm:text-xl font-black text-[#0B1B3B] dark:text-white flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#0D7A5F] dark:text-emerald-400 shrink-0" />
                  <span>{isRtl ? 'نقاط المراجعة والرقابة الداخلية' : 'Audit & Control Checklist'}</span>
                </h2>
                <ul className="space-y-2">
                  {topic.auditChecklist.map((chk, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#C69C4D] shrink-0 mt-1" />
                      <span>{isRtl ? chk.ar : chk.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 12: Quick Interactive Quiz */}
            {topic.quiz.length > 0 && (
              <section id="sec-quiz" className="scroll-mt-24 bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-2xl p-5 sm:p-7 space-y-5 print:hidden">
                <h2 className="text-lg sm:text-xl font-black text-[#0B1B3B] dark:text-white flex items-center gap-2.5">
                  <HelpCircle className="w-5 h-5 text-[#C69C4D] shrink-0" />
                  <span>{isRtl ? 'اختبار قصير للتحقق من الفهم' : 'Quick Knowledge Check'}</span>
                </h2>

                {topic.quiz.map((q, qIdx) => {
                  const chosen = selectedAnswers[qIdx];
                  const isChecked = Boolean(quizChecked[qIdx]);
                  const isCorrect = chosen === q.correctIndex;
                  const options = isRtl ? q.optionsAr : q.optionsEn;

                  return (
                    <div key={qIdx} className="space-y-3 p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#071126] border border-[#E2E6EE] dark:border-[#1E2F52]">
                      <p className="text-sm font-bold text-[#0B1B3B] dark:text-white">
                        {isRtl ? q.questionAr : q.questionEn}
                      </p>
                      <div className="space-y-2">
                        {options.map((opt, optIdx) => {
                          const active = chosen === optIdx;
                          const correctStyle = isChecked && optIdx === q.correctIndex;
                          const wrongStyle = isChecked && active && optIdx !== q.correctIndex;

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => {
                                setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
                                setQuizChecked((prev) => ({ ...prev, [qIdx]: true }));
                              }}
                              className={cn(
                                'w-full px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between gap-2',
                                isRtl ? 'text-right' : 'text-left',
                                correctStyle
                                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-200'
                                  : wrongStyle
                                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-800 dark:text-rose-200'
                                    : active
                                      ? 'border-[#C69C4D] bg-[#C69C4D]/10 text-[#0B1B3B] dark:text-white'
                                      : 'bg-white dark:bg-[#0D1B36] border-[#E2E6EE] dark:border-[#1E2F52] text-slate-700 dark:text-slate-200 hover:border-[#C69C4D]/60'
                              )}
                            >
                              <span>{opt}</span>
                              {correctStyle && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                              {wrongStyle && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                      {isChecked && (
                        <p
                          className={cn(
                            'text-xs sm:text-sm font-semibold p-3 rounded-lg',
                            isCorrect
                              ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200'
                              : 'bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
                          )}
                        >
                          {isRtl ? q.explanationAr : q.explanationEn}
                        </p>
                      )}
                    </div>
                  );
                })}
              </section>
            )}

            {/* 13–14: Related Topics & Official References */}
            <section id="sec-related" className="scroll-mt-24 space-y-6">
              {relatedTopics.length > 0 && (
                <div className="bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-2xl p-5 sm:p-7 space-y-4 print:hidden">
                  <h2 className="text-lg font-black text-[#0B1B3B] dark:text-white">
                    {isRtl ? 'موضوعات مرتبطة مقترحة' : 'Related Topics'}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {relatedTopics.map((rel) => (
                      <Link
                        key={rel.id}
                        to={`/accounting-portal/topic/${rel.id}`}
                        className="group p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#071126] border border-[#E2E6EE] dark:border-[#1E2F52] hover:border-[#C69C4D]/60 transition-colors flex flex-col justify-between gap-2"
                      >
                        <h3 className="text-sm font-extrabold text-[#0B1B3B] dark:text-white group-hover:text-[#9F7A32] dark:group-hover:text-[#DFB86B] leading-snug">
                          {isRtl ? rel.titleAr : rel.titleEn}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B]">
                          {isRtl ? 'قراءة الموضوع' : 'Read Topic'}
                          <ArrowNext className="w-3.5 h-3.5" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-2xl p-5 sm:p-7 space-y-3">
                <h2 className="text-base font-black text-[#0B1B3B] dark:text-white">
                  {isRtl ? 'المراجع والمصادر الرسمية' : 'References & Official Sources'}
                </h2>
                <ul className="space-y-2">
                  {topic.references.map((ref, idx) => (
                    <li key={idx} className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-0.5">
                      {ref.url ? (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-bold text-[#0B1B3B] dark:text-[#DFB86B] hover:underline"
                        >
                          <span>{isRtl ? ref.labelAr : ref.labelEn}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      ) : (
                        <span className="font-bold">{isRtl ? ref.labelAr : ref.labelEn}</span>
                      )}
                      {(ref.noteAr || ref.noteEn) && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {isRtl ? ref.noteAr : ref.noteEn}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-[#E2E6EE] dark:border-[#1E2F52]">
                  {isRtl ? `آخر تحديث للمحتوى: ${topic.updatedAt}` : `Last updated: ${topic.updatedAt}`}
                </p>
              </div>
            </section>
          </article>
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={isRtl ? 'العودة إلى الأعلى' : 'Back to top'}
          className={cn(
            'fixed bottom-24 z-40 p-3 rounded-full bg-[#0B1B3B] hover:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/50 shadow-lg cursor-pointer transition-all print:hidden',
            isRtl ? 'left-5' : 'right-5'
          )}
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
