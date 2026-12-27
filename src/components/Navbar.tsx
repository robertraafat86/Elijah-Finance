import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Menu, 
  Search, 
  Moon, 
  Sun, 
  User, 
  Calendar,
  Sparkles,
  SearchCheck,
  Bell,
  Scale
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';
import LanguageSwitcher from './LanguageSwitcher';
import { LOGO_URL } from '../constants';

interface NavbarProps {
  isDarkMode?: boolean;
  toggleDarkMode?: () => void;
  isCollapsed: boolean;
  toggleCollapse: () => void;
  isOpenMobile: boolean;
  setIsOpenMobile: (open: boolean) => void;
  fontSizeScale: number;
  setFontSizeScale: React.Dispatch<React.SetStateAction<number>>;
}

export default function Navbar({
  isDarkMode,
  toggleDarkMode,
  isCollapsed,
  toggleCollapse,
  isOpenMobile,
  setIsOpenMobile,
  fontSizeScale,
  setFontSizeScale
}: NavbarProps) {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const isRtl = i18n.language === 'ar';
  
  // Local real-time clock for Accountant Workspace header
  const [currentDateString, setCurrentDateString] = useState('');

  useEffect(() => {
    const updateDateTime = () => {
      const today = new Date();
      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      };
      setCurrentDateString(today.toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', options));
    };
    updateDateTime();
    // Refresh at midnights
    const interval = setInterval(updateDateTime, 60000);
    return () => clearInterval(interval);
  }, [isRtl]);

  // Translate page URL into clear dynamic titles without exposing translation keys
  const getPageTitle = () => {
    const p = location.pathname;
    if (p === '/') return t('nav.home', 'الرئيسية');
    if (p.startsWith('/about')) return t('nav.about', 'من نحن');
    if (p.startsWith('/professional-services')) return t('nav.professional_services', 'الخدمات المحاسبية المهنية');
    if (p.startsWith('/accounting-tools')) return t('nav.accounting_tools', 'الأدوات والآلات الحاسبة');
    if (p.startsWith('/digital-store')) return t('nav.digital_store', 'متجر القوالب الرقمي');
    if (p.startsWith('/templates-library') || p.startsWith('/templates')) return t('nav.accounting_templates', 'مكتبة القوالب المحاسبية');
    if (p.startsWith('/careers') || p.startsWith('/jobs')) return t('nav.careers', 'الوظائف والفرص التدريبية');
    if (p.startsWith('/forum') || p.startsWith('/community-forum')) return t('nav.community_forum', 'المنتدى المحاسبي والمهني');
    if (p.startsWith('/membership') || p.startsWith('/plans')) return t('nav.membership', 'العضوية والباقات');
    if (p.startsWith('/admin')) return t('nav.admin_dashboard', 'لوحة تحكم المشرف');
    if (p.startsWith('/academy')) return t('nav.elijah_academy', 'أكاديمية إيليجا التعليمية');
    if (p.startsWith('/blog')) return t('nav.professional_blog', 'المدونة المحاسبية المهنية');
    if (p.startsWith('/contact')) return t('nav.contact', 'اتصل بنا');
    if (p.startsWith('/saved-content')) return 'المحتوى المحفوظ';
    if (p.startsWith('/accounting-cycle')) return t('nav.accounting_cycle', 'الدورة المحاسبية');
    if (p.startsWith('/financial-statements')) return t('nav.financial_statements', 'القوائم المالية');
    if (p.startsWith('/accounting-standards')) return t('nav.international_standards', 'المعايير الدولية');
    if (p.startsWith('/egyptian-standards')) return t('nav.egyptian_standards', 'المعايير المصرية');
    if (p.startsWith('/financial-regulations')) return t('nav.financial_regulations', 'اللائحة المالية');
    if (p.startsWith('/inventory')) return t('nav.inventory', 'طرق حساب المخزون');
    if (p.startsWith('/bank-reconciliation')) return t('nav.bank_reconciliation', 'مذكرة تسوية البنك');
    if (p.startsWith('/internal-audit')) return t('nav.internal_audit', 'المراجعة الداخلية');
    if (p.startsWith('/accounting-portal')) return t('nav.portal', 'بوابة المحاسبة');
    if (p.startsWith('/tax-accounting')) return t('nav.tax_accounting', 'المحاسبة الضريبية');
    if (p.startsWith('/customs-duties')) return t('nav.customs_duties', 'الضريبة الجمركية');
    if (p.startsWith('/construction-accounting')) return t('nav.construction_accounting', 'محاسبة المقاولات');
    if (p.startsWith('/hospital-accounting')) return t('nav.hospital_accounting', 'محاسبة المستشفيات');
    if (p.startsWith('/cost-accounting')) return t('nav.cost_accounting', 'محاسبة التكاليف');
    if (p.startsWith('/financial-analysis')) return t('nav.financial_analysis', 'التحليل المالي');
    if (p.startsWith('/depreciation-methods')) return 'طرق الإهلاك';
    if (p.startsWith('/fixed-assets-management')) return 'إدارة الأصول الثابتة';
    if (p.startsWith('/scrap')) return 'الحسابات المتخصصة - الخردة';
    if (p.startsWith('/bad-debts')) return 'الحسابات المتخصصة - الديون المعدومة';
    
    // Dynamic accounting subsection titles
    if (p.startsWith('/accounting/')) {
      const parts = p.split('/');
      const section = parts[parts.length - 1];
      if (section === 'customers') return 'إدارة ومحاسبة العملاء';
      if (section === 'suppliers') return 'إدارة ومحاسبة الموردين';
      if (section === 'treasury') return 'إدارة الخزينة والسيولة النقدية';
      if (section === 'settlements') return 'إدارة القيود والتسويات الجارية';
      if (section === 'inventory_jard') return 'جرد المخزون والرقابة المخزنية';
      if (section === 'cogs') return 'تكلفة البضاعة المباعة (COGS)';
      if (section === 'cost_of_sales') return 'تكلفة المبيعات التشغيلية';
      if (section === 'cost_of_purchases') return 'تكلفة المشتريات والاعتمادات';
      if (section === 'depreciation') return 'طرق إهلاك الأصول الثابتة';
      if (section === 'inventory_valuation') return 'قييم وتسعير المخزون بضاعة آخر المدة';
      if (section === 'bad_debts') return 'معالجة الديون المعدومة والمخصصات';
      if (section === 'scrap') return 'محاسبة بيع ومعالجة تالف الخردة';
      if (section === 'bank_reconciliation') return 'إعداد مطابقة كشف تسوية البنك';
      if (section === 'bank_accounting') return 'العمليات والدفاتر البنكية والاعتمادات مستندية';
      if (section === 'financial_analysis') return 'مؤشرات وتقارير التحليل المالي العمودي والأفقي';
      if (section === 'international_standards') return 'تطبيق معايير التقارير المالية الدولية IFRS';
      if (section === 'invoices_settlements') return 'سجل مطابقة الفواتير والتسويات التجارية';
    }
    
    return t('nav.portal', 'بوابة المحاسبة المهنية');
  };

  return (
    <>
      {/* 1. Desktop Sleek Content Header Bar */}
      <header
        className={cn(
          "hidden lg:flex fixed top-0 left-0 right-0 h-16 bg-white/92 dark:bg-[#0B1B3B]/92 backdrop-blur-md border-b border-[#E2E6EE] dark:border-[#1E2F52] z-35 transition-all duration-300 select-none print:hidden",
          isRtl 
            ? (isCollapsed ? "mr-20" : "mr-80") 
            : (isCollapsed ? "ml-20" : "ml-80")
        )}
      >
        <div className="w-full h-full px-6 xl:px-8 flex items-center justify-between gap-4">
          {/* Current Page Title & Date */}
          <div className={cn("flex items-center gap-3 min-w-0 shrink-0", isRtl ? "text-right" : "text-left")}>
            <div className="flex flex-col min-w-0">
              <h2 className="text-[#0B1B3B] dark:text-slate-50 font-extrabold text-sm tracking-tight leading-tight truncate">
                {getPageTitle()}
              </h2>
              <p className={cn(
                "text-[11px] text-slate-500 dark:text-slate-400 font-medium items-center gap-1.5 leading-tight whitespace-nowrap",
                location.pathname === '/' ? "hidden 2xl:flex" : "flex"
              )}>
                <Calendar className="w-3 h-3 text-[#C69C4D] shrink-0" />
                <span>{currentDateString}</span>
              </p>
            </div>
          </div>

          {/* Landing Page Quick Section Links (shown only on '/') */}
          {location.pathname === '/' && (
            <nav
              aria-label={isRtl ? "أقسام الصفحة الرئيسية" : "Home sections"}
              className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-xs font-bold text-[#0B1B3B]/80 dark:text-slate-200 shrink-0"
            >
              {[
                { href: '#services', label: isRtl ? 'الخدمات' : 'Services' },
                { href: '#why-elijah', label: isRtl ? 'لماذا إيليجا' : 'Why Elijah' },
                { href: '#solutions', label: isRtl ? 'الحلول' : 'Solutions' },
                { href: '#showcase', label: isRtl ? 'الاستعراض' : 'Showcase' },
                { href: '#journey', label: isRtl ? 'رحلة العمل' : 'Process' },
                { href: '#contact', label: isRtl ? 'تواصل معنا' : 'Contact' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="hover:text-[#9F7A32] dark:hover:text-[#DFB86B] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:bottom-0 after:inset-x-0 after:h-[2px] after:bg-[#C69C4D] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          {/* Right/Left Header Utilities */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Active Accountant Label (hidden on '/' to keep top bar clean) */}
            {location.pathname !== '/' && (
              <>
                <div className="hidden xl:flex items-center px-3 py-1.5 text-[11px] font-bold text-[#0B1B3B]/75 dark:text-[#DFB86B]/90 whitespace-nowrap shrink-0">
                  <span>روبير رأفت الحساب نشط</span>
                </div>
                <div className="hidden xl:block h-5 w-px bg-[#E2E6EE] dark:bg-[#243963]" />
              </>
            )}

            {/* Language Switcher */}
            <div className="shrink-0">
              <LanguageSwitcher />
            </div>

            {/* Accessibility & Font zoom group */}
            <div className="flex items-center gap-0.5 bg-[#F4F6FA] dark:bg-[#132A54] border border-[#E2E6EE] dark:border-[#243963] rounded-lg p-0.5 shrink-0">
              <button
                onClick={() => setFontSizeScale(prev => Math.max(85, prev - 5))}
                className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white dark:hover:bg-[#1A366B] text-[#0B1B3B]/75 dark:text-slate-200 hover:text-[#0B1B3B] dark:hover:text-white transition-colors font-bold text-[11px] cursor-pointer whitespace-nowrap"
                title={isRtl ? "تصغير الخط (A-)" : "Decrease font size (A-)"}
                aria-label={isRtl ? "تصغير الخط" : "Decrease font size"}
              >
                A-
              </button>
              <button
                onClick={() => setFontSizeScale(100)}
                className="px-2 h-7 flex items-center justify-center rounded-md bg-white dark:bg-[#0B1B3B] text-[#0B1B3B] dark:text-[#DFB86B] font-bold text-[11px] tabular-nums transition-colors cursor-pointer border border-[#E2E6EE] dark:border-[#243963] whitespace-nowrap"
                title={isRtl ? "إعادة الحجم الافتراضي (100%)" : "Reset font size (100%)"}
                aria-label={isRtl ? "إعادة حجم الخط الافتراضي" : "Reset font size"}
              >
                {fontSizeScale}%
              </button>
              <button
                onClick={() => setFontSizeScale(prev => Math.min(130, prev + 5))}
                className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white dark:hover:bg-[#1A366B] text-[#0B1B3B]/75 dark:text-slate-200 hover:text-[#0B1B3B] dark:hover:text-white transition-colors font-bold text-[11px] cursor-pointer whitespace-nowrap"
                title={isRtl ? "تكبير الخط (A+)" : "Increase font size (A+)"}
                aria-label={isRtl ? "تكبير الخط" : "Increase font size"}
              >
                A+
              </button>
            </div>

            {/* AI Advisor Quick Shortcut */}
            <Link
              to="/ai-assistant"
              className="px-3 h-8.5 flex items-center gap-1.5 rounded-lg bg-[#0B1B3B] hover:bg-[#132A54] dark:bg-[#C69C4D] dark:hover:bg-[#DFB86B] text-white dark:text-[#0B1B3B] font-bold text-xs transition-colors cursor-pointer border border-[#C69C4D]/40 dark:border-transparent whitespace-nowrap shrink-0"
              title={isRtl ? "المستشار المالي الذكي (CPA)" : "Elijah AI CPA Advisor"}
              aria-label={isRtl ? "المستشار المالي الذكي (CPA)" : "Elijah AI CPA Advisor"}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#DFB86B] dark:text-[#0B1B3B] shrink-0" />
              <span className="hidden xl:inline">{isRtl ? 'المستشار الذكي' : 'AI Advisor'}</span>
            </Link>

            {/* Dark Mode Switcher */}
            <button
              onClick={toggleDarkMode}
              className="w-8.5 h-8.5 flex items-center justify-center rounded-lg bg-[#F4F6FA] hover:bg-[#C69C4D]/15 dark:bg-[#132A54] dark:hover:bg-[#1A366B] text-[#0B1B3B] dark:text-[#DFB86B] border border-[#E2E6EE] dark:border-[#243963] transition-colors cursor-pointer shrink-0"
              title={isRtl ? "تغيير مظهر المنظومة" : "Toggle theme mode"}
              aria-label={isRtl ? "تغيير مظهر المنظومة" : "Toggle theme mode"}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-[#DFB86B]" /> : <Moon className="w-4 h-4 text-[#0B1B3B]" />}
            </button>

            {/* User Info Profile Badge (hidden on '/' for uncluttered landing navigation) */}
            {location.pathname !== '/' && (
              <div 
                className="flex items-center gap-2 px-2 py-1 bg-[#F4F6FA] dark:bg-[#132A54] border border-[#E2E6EE] dark:border-[#243963] rounded-lg cursor-default shrink-0"
              >
                <div className={cn("flex flex-col leading-tight", isRtl ? "text-right" : "text-left")}>
                  <span className="text-[11px] font-extrabold text-[#0B1B3B] dark:text-slate-100 whitespace-nowrap">روبير رأفت</span>
                  <span className="text-[9px] text-[#9F7A32] dark:text-[#DFB86B] font-bold whitespace-nowrap">محاسب أول</span>
                </div>
                <div className="w-7 h-7 bg-[#0B1B3B] dark:bg-[#C69C4D] rounded-md text-[#DFB86B] dark:text-[#0B1B3B] font-black text-xs flex items-center justify-center shrink-0">
                  ر
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 2. Mobile Compact Logo & Menu Bar */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white/95 dark:bg-[#0B1B3B]/95 backdrop-blur-md border-b border-[#E2E6EE] dark:border-[#1E2F52] z-45 px-4 flex items-center justify-between shadow-sm select-none print:hidden">
        <Link to="/" className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-[#0B1B3B] dark:bg-white/10 p-1 flex items-center justify-center shrink-0 border border-[#C69C4D]/30">
            <img src={LOGO_URL} alt="Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-extrabold text-xs text-[#0B1B3B] dark:text-white leading-tight truncate">مركز ايليجا المالي</span>
            <span className="text-[9px] text-[#9F7A32] dark:text-[#DFB86B] font-bold leading-tight truncate">للخدمات المالية والمحاسبية</span>
          </div>
        </Link>

        {/* Action Widgets on Mobile header */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/ai-assistant"
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#C69C4D]/15 text-[#9F7A32] dark:text-[#DFB86B] border border-[#C69C4D]/30 cursor-pointer"
            title={isRtl ? "المستشار المالي الذكي" : "AI Advisor"}
            aria-label={isRtl ? "المستشار المالي الذكي" : "AI Advisor"}
          >
            <Sparkles className="w-4 h-4" />
          </Link>

          <button
            onClick={toggleDarkMode}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#F4F6FA] dark:bg-[#132A54] text-[#0B1B3B] dark:text-[#DFB86B] border border-[#E2E6EE] dark:border-[#243963] cursor-pointer"
            aria-label={isRtl ? "تغيير مظهر المنظومة" : "Toggle theme mode"}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setIsOpenMobile(true)}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#0B1B3B] hover:bg-[#132A54] dark:bg-[#C69C4D] text-[#DFB86B] dark:text-[#0B1B3B] transition-colors cursor-pointer"
            aria-label={isRtl ? "افتح القائمة الرئيسية" : "Open main menu"}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>
    </>
  );
}
