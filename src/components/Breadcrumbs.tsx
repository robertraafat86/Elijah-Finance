import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NAV_ITEMS } from '../constants';
import { getKnowledgeTopicById } from '../data/knowledgeBankData';

export default function Breadcrumbs() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (pathnames.length === 0) return null;

  const isTopicRoute =
    pathnames.length >= 3 &&
    pathnames[0] === 'accounting-portal' &&
    pathnames[1] === 'topic';

  const getTitle = (path: string, segment: string, index: number): string => {
    // Resolve Knowledge Bank topic titles dynamically instead of showing raw slug
    if (isTopicRoute && index === 2) {
      const topic = getKnowledgeTopicById(segment);
      if (topic) {
        return isRtl ? topic.titleAr : topic.titleEn;
      }
      return isRtl ? 'موضوع محاسبي' : 'Accounting Topic';
    }

    // Check main items
    const mainItem = NAV_ITEMS.find((item) => item.path === path);
    if (mainItem) return t(mainItem.title);

    // Check children
    for (const item of NAV_ITEMS) {
      if (item.children) {
        const child = item.children.find((c) => c.path === path);
        if (child) return t(child.title);
      }
    }

    // Fallback based on path
    const titles: Record<string, string> = {
      'accounting-portal': 'nav.portal',
      'accounting-cycle': 'nav.accounting_cycle',
      'cost-accounting': 'nav.cost_accounting',
      'tax-accounting': 'nav.tax_accounting',
      'construction-accounting': 'nav.construction_accounting',
      'hospital-accounting': 'nav.hospital_accounting',
      'customs-duties': 'nav.customs_duties',
      'internal-audit': 'nav.internal_audit',
      'accounting-standards': 'nav.international_standards',
      'egyptian-standards': 'nav.egyptian_standards',
      'financial-regulations': 'nav.financial_regulations',
      'financial-statements': 'nav.financial_statements',
      'inventory': 'nav.inventory',
      'bank-reconciliation': 'nav.bank_reconciliation',
      'accounting': 'nav.accounting_knowledge_base',
      'accounting-tools': 'nav.accounting_tools',
      'about': 'nav.about',
      'services': 'nav.services',
      'contact': 'nav.contact',
    };

    const bilingualFallbacks: Record<string, { ar: string; en: string }> = {
      'accounting-tools': { ar: 'الأدوات والحاسبات المحاسبية', en: 'Accounting Tools' },
      'depreciation-methods': { ar: 'طرق الإهلاك', en: 'Depreciation Methods' },
      'fixed-assets-management': { ar: 'إدارة الأصول الثابتة', en: 'Fixed Assets Management' },
      'scrap': { ar: 'الخردة والتوالف', en: 'Scrap & Spoilage' },
      'bad-debts': { ar: 'الديون المعدومة والمخصصات', en: 'Bad Debts & Provisions' },
      'financial-analysis': { ar: 'التحليل المالي', en: 'Financial Analysis' },
    };

    const slug = path.replace(/^\//, '');
    const key = titles[slug];
    if (key) {
      const translated = t(key);
      if (translated !== key) return translated;
    }

    if (bilingualFallbacks[slug]) {
      return isRtl ? bilingualFallbacks[slug].ar : bilingualFallbacks[slug].en;
    }

    return slug;
  };

  const Separator = isRtl ? ChevronLeft : ChevronRight;

  return (
    <nav className="flex py-3 overflow-x-auto no-scrollbar print:hidden" aria-label="Breadcrumb">
      <ol className="inline-flex items-center gap-1.5 text-xs font-semibold">
        <li className="inline-flex items-center">
          <Link to="/" className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-[#9F7A32] dark:hover:text-[#DFB86B] transition-colors whitespace-nowrap">
            <Home className="w-3.5 h-3.5" />
            <span>{t('nav.home')}</span>
          </Link>
        </li>
        {pathnames.map((value, index) => {
          // Skip literal 'topic' intermediate segment on /accounting-portal/topic/:topicId
          if (isTopicRoute && index === 1) return null;

          const last = index === pathnames.length - 1;
          const to = `/${pathnames.slice(0, index + 1).join('/')}`;
          const label = getTitle(to, value, index);

          return (
            <li key={to} className="flex items-center gap-1.5 min-w-0">
              <Separator className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
              {last ? (
                <span
                  className="text-[#0B1B3B] dark:text-[#DFB86B] font-bold whitespace-nowrap max-w-[200px] sm:max-w-xs md:max-w-md truncate"
                  aria-current="page"
                  title={label}
                >
                  {label}
                </span>
              ) : (
                <Link to={to} className="text-slate-500 dark:text-slate-400 hover:text-[#9F7A32] dark:hover:text-[#DFB86B] transition-colors whitespace-nowrap">
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
