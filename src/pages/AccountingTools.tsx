import React, { useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import {
  Calculator,
  Percent,
  Coins,
  Scale,
  TrendingDown,
  DollarSign,
  ArrowLeftRight,
  ChevronDown
} from 'lucide-react';
import { cn } from '../lib/utils';

// Import modular sub-components for the calculators
import VATTool from '../components/accounting-tools/VATTool';
import PayrollTool from '../components/accounting-tools/PayrollTool';
import DepreciationTool from '../components/accounting-tools/DepreciationTool';
import LoanTool from '../components/accounting-tools/LoanTool';
import BreakEvenTool from '../components/accounting-tools/BreakEvenTool';
import CurrencyConverterTool from '../components/accounting-tools/CurrencyConverterTool';

interface ToolItem {
  id: string;
  icon: React.ReactNode;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  component: React.ReactNode;
}

export default function AccountingTools() {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  // Create refs to easily scroll to any specific tool card from the top menu
  const vatRef = useRef<HTMLDivElement>(null);
  const payrollRef = useRef<HTMLDivElement>(null);
  const depreciationRef = useRef<HTMLDivElement>(null);
  const loanRef = useRef<HTMLDivElement>(null);
  const breakevenRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);

  const getRef = (id: string) => {
    switch (id) {
      case 'vat': return vatRef;
      case 'payroll': return payrollRef;
      case 'depreciation': return depreciationRef;
      case 'loan': return loanRef;
      case 'breakeven': return breakevenRef;
      case 'currency': return currencyRef;
      default: return null;
    }
  };

  const scrollToRef = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const location = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const requestedTool = (params.get('tool') || location.hash.replace('#', '')).toLowerCase().trim();
    if (!requestedTool) return;
    const targetRef = getRef(requestedTool);
    if (targetRef) {
      const timer = window.setTimeout(() => {
        scrollToRef(targetRef);
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, [location.search, location.hash]);

  const toolsData: ToolItem[] = [
    {
      id: 'vat',
      icon: <Percent className="w-5 h-5" />,
      titleAr: "حاسبة ضريبة القيمة المضافة",
      titleEn: "VAT Calculator",
      descAr: "حساب ضريبة القيمة المضافة أو فصلها عن القيمة الكلية بدقة للمبيعات والمشتريات.",
      descEn: "Easily calculate added tax or extract it from gross totals for sales and purchases.",
      component: <VATTool />
    },
    {
      id: 'payroll',
      icon: <Coins className="w-5 h-5" />,
      titleAr: "حاسبة الرواتب والأجور",
      titleEn: "Payroll Calculator",
      descAr: "تخمين الراتب الإجمالي ومجموع الاستقطاعات التأمينية والضريبية وصافي الراتب المستحق.",
      descEn: "Estimate gross wages, statutory insurance/tax deductions, and final net take-home salary.",
      component: <PayrollTool />
    },
    {
      id: 'loan',
      icon: <DollarSign className="w-5 h-5" />,
      titleAr: "حاسبة التمويل والقروض",
      titleEn: "Loan Calculator",
      descAr: "احتساب الأقساط الشهرية وجدول الاستهلاك للتمويل والفوائد الثابتة أو المتناقصة.",
      descEn: "Calculate monthly installments, interest payments, and total cost of finance.",
      component: <LoanTool />
    },
    {
      id: 'depreciation',
      icon: <TrendingDown className="w-5 h-5" />,
      titleAr: "حاسبة إهلاك الأصول الثابتة",
      titleEn: "Depreciation Calculator",
      descAr: "حساب مصروف الإهلاك السنوي للأصول الثابتة بطرق القسط الثابت أو المتناقص.",
      descEn: "Calculate annual depreciation expense using Straight-Line or Declining Balance methods.",
      component: <DepreciationTool />
    },
    {
      id: 'breakeven',
      icon: <Scale className="w-5 h-5" />,
      titleAr: "حاسبة نقطة التعادل",
      titleEn: "Break-even Calculator",
      descAr: "تحديد عدد الوحدات وقيمة المبيعات اللازمة لتغطية التكاليف الكلية الثابتة والمتغيرة.",
      descEn: "Determine the units and sales volume required to cover fixed and variable business costs.",
      component: <BreakEvenTool />
    },
    {
      id: 'currency',
      icon: <ArrowLeftRight className="w-5 h-5" />,
      titleAr: "محول العملات المالي",
      titleEn: "Currency Converter",
      descAr: "تحويل المبالغ المالية فوراً بين العملات العالمية والعربية الرئيسية بأسعار حية ومحدثة.",
      descEn: "Convert monetary amounts instantly among major global and Arab currencies with live rates.",
      component: <CurrencyConverterTool />
    }
  ];

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6">
      {/* Header section */}
      <div className="mb-12 text-center max-w-3xl mx-auto space-y-4">
        <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B]">
          <Calculator className="w-4 h-4" />
          <span>{isRtl ? "حزم حاسبية متكاملة وتفاعلية" : "Interactive Calculative Suites"}</span>
        </div>
        
        <h1 className="text-[1.7rem] sm:text-[2rem] md:text-[2.45rem] font-extrabold text-[#0B1B3B] dark:text-white leading-tight">
          {isRtl ? (
            <>الأدوات والآلات <span className="gradient-text">الحسابية والمالية</span></>
          ) : (
            <>Accounting & <span className="gradient-text">Financial Tools</span></>
          )}
        </h1>
        
        <p className="text-base md:text-[17px] leading-[1.7] text-slate-600 dark:text-slate-300 font-medium">
          {isRtl ? (
            "وفر وقتك مع هذه الحزم الحاسبية المصممة خصيصاً لمساعدتك في احتساب الضرائب، القروض، الرواتب، الإهلاكات ونقاط التعادل."
          ) : (
            "Save time and enhance accuracy with our comprehensive digital calculators designed for professional accounting, tax, loans, depreciation, and break-even estimations."
          )}
        </p>
      </div>

      {/* Quick Access Navigation Grid */}
      <div className="mb-14">
        <div className="text-center mb-5">
          <span className="text-xs font-bold tracking-wider text-[#9F7A32] dark:text-[#DFB86B]">
            {isRtl ? "الوصول السريع للأدوات" : "Quick Access Menu"}
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 max-w-6xl mx-auto">
          {toolsData.map((tool) => (
            <button
              key={tool.id}
              onClick={() => scrollToRef(getRef(tool.id))}
              className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] hover:border-[#C69C4D]/60 hover:-translate-y-0.5 transition-all duration-200 text-center cursor-pointer group"
            >
              <div className="p-2.5 rounded-xl mb-2.5 bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/25">
                {tool.icon}
              </div>
              <span className="text-xs font-bold text-[#0B1B3B] dark:text-slate-100 leading-snug">
                {isRtl ? tool.titleAr : tool.titleEn}
              </span>
              <ChevronDown className="w-3.5 h-3.5 mt-1.5 text-[#9F7A32] dark:text-[#DFB86B] opacity-60 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </div>

      {/* Detailed Calculator Wrapper Cards */}
      <div className="space-y-10 max-w-5xl mx-auto">
        {toolsData.map((tool) => {
          const title = isRtl ? tool.titleAr : tool.titleEn;
          const desc = isRtl ? tool.descAr : tool.descEn;
          const ref = getRef(tool.id);

          return (
            <div
              key={tool.id}
              id={tool.id}
              ref={ref}
              className="scroll-mt-24"
            >
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45 }}
                className="bg-white dark:bg-[#0D1B36] rounded-2xl border border-[#E2E6EE] dark:border-[#1E2F52] shadow-[0_12px_36px_-18px_rgba(11,27,59,0.18)] p-6 md:p-9 relative overflow-hidden"
              >
                {/* Unified Metallic Gold Top Rule */}
                <div className="absolute top-0 left-0 right-0 h-[3px] gold-gradient" />

                {/* Card Header */}
                <div className="mb-7 pb-5 border-b border-[#E2E6EE] dark:border-[#1E2F52]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className={cn("flex items-center gap-3.5", isRtl ? "text-right" : "text-left")}>
                      <div className="p-3 rounded-xl bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/30 shrink-0">
                        {tool.icon}
                      </div>
                      <div>
                        <h2 className="text-xl md:text-2xl font-black text-[#0B1B3B] dark:text-white">
                          {title}
                        </h2>
                        <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 font-medium mt-0.5">
                          {desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Calculator body */}
                <div className="relative">
                  {tool.component}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
