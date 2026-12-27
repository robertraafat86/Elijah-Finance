import React, { useMemo, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  BookOpen,
  Calculator,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  ArrowLeft,
  ArrowRight,
  DollarSign,
  Briefcase,
  FileText,
  Gavel,
  Zap,
  Building2,
  Hospital,
  Factory,
  Truck,
  Trash2,
  Building,
  Search,
  X,
  Clock,
  Sparkles,
  Scale,
  Layers,
  History,
  BarChart3,
  BookMarked,
} from 'lucide-react';
import { cn } from '../lib/utils';
import {
  KNOWLEDGE_CATEGORIES,
  KNOWLEDGE_TOPICS,
  ACCOUNTING_TOOLS_DIRECTORY,
  KnowledgeCategoryId,
  KnowledgeTopic,
  getCategoryById,
  getMostReadTopics,
  getLatestTopics,
  getKnowledgeTopicById,
  searchKnowledgeTopics,
} from '../data/knowledgeBankData';

const RECENT_TOPICS_KEY = 'elijah_kb_recent_topics';

const CATEGORY_ICONS: Record<KnowledgeCategoryId, React.ReactNode> = {
  basics: <BookOpen className="w-4 h-4" />,
  financial: <DollarSign className="w-4 h-4" />,
  cost: <Factory className="w-4 h-4" />,
  sector: <Building2 className="w-4 h-4" />,
  tax: <Gavel className="w-4 h-4" />,
  audit: <ShieldCheck className="w-4 h-4" />,
  standards: <Scale className="w-4 h-4" />,
};

export default function AccountingPortal() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<KnowledgeCategoryId | 'all'>('all');
  const [recentIds, setRecentIds] = useState<string[]>([]);

  const location = useLocation();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(RECENT_TOPICS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setRecentIds(parsed);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (location.hash === '#knowledge-bank') {
      const timer = window.setTimeout(() => {
        document.getElementById('knowledge-bank')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash]);

  const filteredTopics = useMemo(
    () => searchKnowledgeTopics(searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  const mostReadTopics = useMemo(() => getMostReadTopics(4), []);
  const latestTopics = useMemo(() => getLatestTopics(4), []);
  const recentTopics = useMemo(
    () =>
      recentIds
        .map((id) => getKnowledgeTopicById(id))
        .filter((item): item is KnowledgeTopic => Boolean(item))
        .slice(0, 3),
    [recentIds]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: KNOWLEDGE_TOPICS.length };
    for (const cat of KNOWLEDGE_CATEGORIES) {
      counts[cat.id] = KNOWLEDGE_TOPICS.filter((tp) => tp.categoryId === cat.id).length;
    }
    return counts;
  }, []);

  const isFiltering = Boolean(searchQuery.trim()) || selectedCategory !== 'all';
  const ArrowNext = isRtl ? ArrowLeft : ArrowRight;

  const levelLabels = {
    beginner: { ar: 'مبتدئ', en: 'Beginner' },
    intermediate: { ar: 'متوسط', en: 'Intermediate' },
    advanced: { ar: 'متقدم', en: 'Advanced' },
  };

  const renderTopicCard = (topic: KnowledgeTopic) => {
    const cat = getCategoryById(topic.categoryId);
    return (
      <Link
        key={topic.id}
        to={`/accounting-portal/topic/${topic.id}`}
        className="group bg-white dark:bg-[#0D1B36] rounded-2xl border border-[#E2E6EE] dark:border-[#1E2F52] hover:border-[#C69C4D]/65 p-5 flex flex-col justify-between transition-all duration-200 shadow-xs hover:shadow-md min-w-0"
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B1B3B]/8 dark:bg-[#132A54] text-[#0B1B3B] dark:text-[#DFB86B]">
              {CATEGORY_ICONS[topic.categoryId]}
              <span>{isRtl ? cat?.shortAr : cat?.shortEn}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 tabular-nums">
              <Clock className="w-3 h-3 text-[#C69C4D]" />
              {topic.readTimeMinutes} {isRtl ? 'د' : 'm'}
            </span>
          </div>

          <h3 className="text-base font-extrabold text-[#0B1B3B] dark:text-white group-hover:text-[#9F7A32] dark:group-hover:text-[#DFB86B] transition-colors leading-snug line-clamp-2">
            {isRtl ? topic.titleAr : topic.titleEn}
          </h3>

          <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
            {isRtl ? topic.summaryAr : topic.summaryEn}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-[#EDF0F5] dark:border-[#1A2B4C] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
            <span>{isRtl ? levelLabels[topic.level].ar : levelLabels[topic.level].en}</span>
            {topic.relatedTools && topic.relatedTools.length > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#C69C4D]/15 text-[#9F7A32] dark:text-[#DFB86B]">
                <Calculator className="w-3 h-3" />
                {isRtl ? 'مرتبط بأداة' : 'Tool'}
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-black text-[#0B1B3B] dark:text-[#DFB86B] group-hover:text-[#9F7A32] dark:group-hover:text-white">
            <span>{isRtl ? 'اقرأ الدليل' : 'Read Guide'}</span>
            <ArrowNext className={cn('w-3.5 h-3.5 transition-transform', isRtl ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5')} />
          </span>
        </div>
      </Link>
    );
  };

  const existingModules = [
    { title: t('nav.accounting_cycle'), path: '/accounting-cycle', icon: <RefreshCw className="w-4 h-4" /> },
    { title: t('nav.financial_statements'), path: '/financial-statements', icon: <FileText className="w-4 h-4" /> },
    { title: t('nav.inventory_valuation'), path: '/inventory', icon: <Calculator className="w-4 h-4" /> },
    { title: t('nav.bank_reconciliation'), path: '/bank-reconciliation', icon: <RefreshCw className="w-4 h-4" /> },
    { title: t('nav.bad_debts'), path: '/bad-debts', icon: <Briefcase className="w-4 h-4" /> },
    { title: t('nav.scrap'), path: '/scrap', icon: <Trash2 className="w-4 h-4" /> },
    { title: isRtl ? 'طرق الإهلاك' : 'Depreciation Methods', path: '/depreciation-methods', icon: <TrendingUp className="w-4 h-4" /> },
    { title: isRtl ? 'إدارة الأصول الثابتة' : 'Fixed Assets Management', path: '/fixed-assets-management', icon: <Building className="w-4 h-4" /> },
    { title: t('nav.cost_accounting'), path: '/cost-accounting', icon: <Factory className="w-4 h-4" /> },
    { title: t('nav.construction_accounting'), path: '/construction-accounting', icon: <Building2 className="w-4 h-4" /> },
    { title: t('nav.hospital_accounting'), path: '/hospital-accounting', icon: <Hospital className="w-4 h-4" /> },
    { title: t('nav.tax_accounting'), path: '/tax-accounting', icon: <Gavel className="w-4 h-4" /> },
    { title: t('nav.customs_duties'), path: '/customs-duties', icon: <Truck className="w-4 h-4" /> },
    { title: t('nav.internal_audit'), path: '/internal-audit', icon: <ShieldCheck className="w-4 h-4" /> },
    { title: t('nav.financial_regulations'), path: '/financial-regulations', icon: <BookMarked className="w-4 h-4" /> },
    { title: t('nav.egyptian_standards'), path: '/egyptian-standards', icon: <Scale className="w-4 h-4" /> },
    { title: t('nav.international_standards'), path: '/accounting-standards', icon: <Layers className="w-4 h-4" /> },
    { title: t('nav.financial_analysis'), path: '/financial-analysis', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  return (
    <div className={cn('flex flex-col', isRtl ? 'text-right' : 'text-left')}>
      {/* 1. Hero Introduction */}
      <section className="bg-[#0B1B3B] py-14 lg:py-18 text-white relative overflow-hidden">
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] gold-gradient" />
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="max-w-3xl space-y-5">
            <div className="gold-divider" />
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight text-white">
              {t('portal.title')} <br />
              <span className="text-[#DFB86B]">
                {isRtl ? 'وبنك المعلومات المحاسبي العملي' : '& Practical Knowledge Bank'}
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              {isRtl
                ? 'مرجع مهني منظم يجمع الشرح التطبيقي، القيود اليومية المتوازنة، الأمثلة العملية بالجنيه المصري، والربط المباشر بجميع الصفحات المتخصصة والأدوات الحسابية.'
                : 'A structured reference combining practical guides, balanced journal entries, EGP examples, and direct links to specialized modules and live calculators.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#knowledge-bank"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C69C4D] hover:bg-[#DFB86B] text-[#0B1B3B] font-black text-sm transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>{isRtl ? 'تصفح بنك المعلومات' : 'Browse Knowledge Bank'}</span>
              </a>
              <Link
                to="/accounting-tools"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold text-sm transition-colors"
              >
                <Calculator className="w-4 h-4 text-[#DFB86B]" />
                <span>{isRtl ? 'الأدوات والحاسبات المحاسبية' : 'Accounting Calculators'}</span>
              </Link>
            </div>
          </div>

          {/* Quick Stats Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-10 max-w-3xl">
            {[
              { val: `${KNOWLEDGE_TOPICS.length}`, label: isRtl ? 'موضوعاً تطبيقياً' : 'Practical Topics' },
              { val: `${KNOWLEDGE_CATEGORIES.length}`, label: isRtl ? 'تصنيفات رئيسية' : 'Core Categories' },
              { val: `${ACCOUNTING_TOOLS_DIRECTORY.length}`, label: isRtl ? 'حاسبات مرتبطة' : 'Linked Calculators' },
              { val: `${existingModules.length}`, label: isRtl ? 'صفحات متخصصة' : 'Dedicated Pages' },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-center">
                <div className="text-xl sm:text-2xl font-black text-[#DFB86B] tabular-nums">{stat.val}</div>
                <div className="text-[11px] sm:text-xs font-semibold text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Knowledge Bank Search, Categories & Topics */}
      <section id="knowledge-bank" className="scroll-mt-20 py-14 bg-[#F8F9FB] dark:bg-[#071126]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl space-y-10">
          {/* Search & Category Controls */}
          <div className="bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-2xl p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-[#0B1B3B] dark:text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#C69C4D]" />
                  <span>{isRtl ? 'بنك المعلومات المحاسبي' : 'Accounting Knowledge Bank'}</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                  {isRtl
                    ? 'ابحث بالعنوان أو الكلمات المفتاحية أو اسم الحساب بالعربية أو الإنجليزية.'
                    : 'Search by title, keyword, or account name in Arabic or English.'}
                </p>
              </div>

              <div className="relative w-full md:w-96">
                <Search className={cn('w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2', isRtl ? 'right-3.5' : 'left-3.5')} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isRtl ? 'مثال: إهلاك، تسوية البنك، VAT، IFRS...' : 'e.g., Depreciation, VAT, Inventory...'}
                  className={cn(
                    'w-full py-2.5 rounded-xl bg-[#F8F9FB] dark:bg-[#071126] border border-[#D7DCE6] dark:border-[#243963] text-sm font-medium text-[#0B1B3B] dark:text-white',
                    isRtl ? 'pr-10 pl-9' : 'pl-10 pr-9'
                  )}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={isRtl ? 'مسح البحث' : 'Clear search'}
                    className={cn('absolute top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white cursor-pointer', isRtl ? 'left-2' : 'right-2')}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 pt-3 border-t border-[#EDF0F5] dark:border-[#1A2B4C]">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer',
                  selectedCategory === 'all'
                    ? 'bg-[#0B1B3B] text-[#DFB86B] border-[#0B1B3B] dark:bg-[#C69C4D] dark:text-[#0B1B3B] dark:border-[#C69C4D]'
                    : 'bg-[#F8F9FB] dark:bg-[#071126] text-slate-700 dark:text-slate-200 border-[#E2E6EE] dark:border-[#1E2F52] hover:border-[#C69C4D]/60'
                )}
              >
                <span>{isRtl ? 'كل التصنيفات' : 'All Categories'}</span>
                <span className="opacity-75 tabular-nums">({categoryCounts.all})</span>
              </button>

              {KNOWLEDGE_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer',
                      active
                        ? 'bg-[#0B1B3B] text-[#DFB86B] border-[#0B1B3B] dark:bg-[#C69C4D] dark:text-[#0B1B3B] dark:border-[#C69C4D]'
                        : 'bg-[#F8F9FB] dark:bg-[#071126] text-slate-700 dark:text-slate-200 border-[#E2E6EE] dark:border-[#1E2F52] hover:border-[#C69C4D]/60'
                    )}
                  >
                    {CATEGORY_ICONS[cat.id]}
                    <span>{isRtl ? cat.shortAr : cat.shortEn}</span>
                    <span className="opacity-75 tabular-nums">({categoryCounts[cat.id] || 0})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search / Filter Results View */}
          {isFiltering ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-bold text-[#0B1B3B] dark:text-slate-200">
                  {isRtl
                    ? `عرض ${filteredTopics.length} موضوع مطابق`
                    : `Showing ${filteredTopics.length} matching topics`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B] hover:underline cursor-pointer"
                >
                  {isRtl ? 'إعادة ضبط البحث والتصنيف' : 'Reset Search & Filter'}
                </button>
              </div>

              {filteredTopics.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredTopics.map(renderTopicCard)}
                </div>
              ) : (
                <div className="bg-white dark:bg-[#0D1B36] border border-dashed border-[#D7DCE6] dark:border-[#243963] rounded-2xl p-12 text-center space-y-3">
                  <Search className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
                  <h3 className="text-base font-black text-[#0B1B3B] dark:text-white">
                    {isRtl ? 'لا توجد موضوعات مطابقة لبحثك' : 'No matching topics found'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isRtl
                      ? 'جرّب مصطلحاً أقصر أو ابحث باسم الحساب بالإنجليزية أو امسح التصنيف المختار.'
                      : 'Try a shorter keyword, an English term, or clear the selected category.'}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-12">
              {/* Recently Viewed (only if user has visited topics) */}
              {recentTopics.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-black text-[#0B1B3B] dark:text-white flex items-center gap-2">
                    <History className="w-5 h-5 text-[#C69C4D]" />
                    <span>{isRtl ? 'موضوعات قرأتها مؤخراً' : 'Recently Viewed Topics'}</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {recentTopics.map(renderTopicCard)}
                  </div>
                </div>
              )}

              {/* Most Read Topics */}
              <div className="space-y-4">
                <h3 className="text-lg font-black text-[#0B1B3B] dark:text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#C69C4D]" />
                  <span>{isRtl ? 'الموضوعات الأكثر قراءة وأهمية' : 'Most Read Topics'}</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {mostReadTopics.map(renderTopicCard)}
                </div>
              </div>

              {/* Latest Added Topics */}
              <div className="space-y-4">
                <h3 className="text-lg font-black text-[#0B1B3B] dark:text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#C69C4D]" />
                  <span>{isRtl ? 'أحدث الموضوعات المضافة والمحدّثة' : 'Latest Updated Topics'}</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {latestTopics.map(renderTopicCard)}
                </div>
              </div>

              {/* All 7 Categories Overview Grid */}
              <div className="space-y-4">
                <h3 className="text-lg font-black text-[#0B1B3B] dark:text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#C69C4D]" />
                  <span>{isRtl ? 'تصفح حسب المجالات السبعة' : 'Browse by 7 Knowledge Domains'}</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {KNOWLEDGE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        document.getElementById('knowledge-bank')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={cn(
                        'group bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] hover:border-[#C69C4D]/65 rounded-2xl p-5 transition-all cursor-pointer flex flex-col justify-between gap-3',
                        isRtl ? 'text-right' : 'text-left'
                      )}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/25 flex items-center justify-center">
                            {CATEGORY_ICONS[cat.id]}
                          </div>
                          <span className="text-xs font-black px-2.5 py-1 rounded-full bg-[#C69C4D]/15 text-[#9F7A32] dark:text-[#DFB86B] tabular-nums">
                            {categoryCounts[cat.id]} {isRtl ? 'موضوع' : 'topics'}
                          </span>
                        </div>
                        <h4 className="text-base font-extrabold text-[#0B1B3B] dark:text-white group-hover:text-[#9F7A32] dark:group-hover:text-[#DFB86B]">
                          {isRtl ? cat.titleAr : cat.titleEn}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {isRtl ? cat.descAr : cat.descEn}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1B3B] dark:text-[#DFB86B]">
                        {isRtl ? 'عرض موضوعات القسم' : 'View Section Topics'}
                        <ArrowNext className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Direct Interactive Accounting Tools Strip */}
      <section className="py-14 bg-white dark:bg-[#0D1B36] border-t border-[#E2E6EE] dark:border-[#1E2F52]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="gold-divider" />
              <h2 className="text-2xl font-black text-[#0B1B3B] dark:text-white">
                {isRtl ? 'الأدوات والحاسبات المحاسبية المباشرة' : 'Direct Accounting Calculators'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {isRtl
                  ? 'افتح الأداة المناسبة مباشرة لتطبيق الحسابات التي قرأتها في بنك المعلومات.'
                  : 'Open the exact live calculator tied to the Knowledge Bank topic you are studying.'}
              </p>
            </div>
            <Link
              to="/accounting-tools"
              className="inline-flex items-center gap-1.5 text-xs font-black text-[#9F7A32] dark:text-[#DFB86B] hover:underline"
            >
              <span>{isRtl ? 'عرض جميع الأدوات' : 'View All Tools'}</span>
              <ArrowNext className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ACCOUNTING_TOOLS_DIRECTORY.map((tool) => (
              <Link
                key={tool.id}
                to={`/accounting-tools?tool=${tool.id}`}
                className="group p-5 rounded-2xl bg-[#F8F9FB] dark:bg-[#071126] border border-[#E2E6EE] dark:border-[#1E2F52] hover:border-[#C69C4D]/60 transition-colors flex items-start gap-3.5"
              >
                <div className="w-10 h-10 shrink-0 rounded-xl bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/25 flex items-center justify-center">
                  <Calculator className="w-4 h-4" />
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="text-sm font-extrabold text-[#0B1B3B] dark:text-white group-hover:text-[#9F7A32] dark:group-hover:text-[#DFB86B]">
                    {isRtl ? tool.titleAr : tool.titleEn}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isRtl ? tool.descAr : tool.descEn}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Existing Standalone Pages Directory (Zero Duplication) */}
      <section className="py-14 bg-[#F8F9FB] dark:bg-[#071126] border-t border-[#E2E6EE] dark:border-[#1E2F52]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl space-y-6">
          <div className="space-y-1.5">
            <div className="gold-divider" />
            <h2 className="text-2xl font-black text-[#0B1B3B] dark:text-white">
              {isRtl ? 'الوحدات والصفحات المتخصصة الموجودة في الموقع' : 'Existing Specialized Modules'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {isRtl
                ? 'وصول سريع ومباشر لجميع الصفحات والأنظمة التطبيقية القائمة دون تكرار.'
                : 'Quick direct access to every existing deep module in the platform.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {existingModules.map((mod) => (
              <Link
                key={mod.path}
                to={mod.path}
                className="group bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] hover:border-[#C69C4D]/60 rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 shrink-0 rounded-lg bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] flex items-center justify-center">
                    {mod.icon}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#0B1B3B] dark:text-white truncate">
                    {mod.title}
                  </span>
                </div>
                <ArrowNext className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-[#9F7A32] dark:group-hover:text-[#DFB86B]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Compact Core Accounting Pillars Summary */}
      <section className="py-14 bg-white dark:bg-[#0D1B36] border-t border-[#E2E6EE] dark:border-[#1E2F52]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="gold-divider mx-auto" />
            <h2 className="text-2xl font-black text-[#0B1B3B] dark:text-white">
              {t('portal.core_pillars')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {t('portal.core_pillars_desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { title: t('portal.assets'), example: t('portal.assets_example'), icon: <DollarSign className="w-4 h-4" /> },
              { title: t('portal.liabilities'), example: t('portal.liabilities_example'), icon: <Gavel className="w-4 h-4" /> },
              { title: t('portal.equity'), example: t('portal.equity_example'), icon: <ShieldCheck className="w-4 h-4" /> },
              { title: t('portal.revenue'), example: t('portal.revenue_example'), icon: <TrendingUp className="w-4 h-4" /> },
              { title: t('portal.expenses'), example: t('portal.expenses_example'), icon: <Zap className="w-4 h-4" /> },
            ].map((pillar, i) => (
              <div key={i} className="p-4 rounded-2xl bg-[#F8F9FB] dark:bg-[#071126] border border-[#E2E6EE] dark:border-[#1E2F52] space-y-2">
                <div className="w-9 h-9 bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] rounded-lg flex items-center justify-center">
                  {pillar.icon}
                </div>
                <h3 className="text-sm font-black text-[#0B1B3B] dark:text-white">{pillar.title}</h3>
                <p className="text-[11px] font-semibold text-[#9F7A32] dark:text-[#DFB86B] leading-relaxed">
                  {pillar.example}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
