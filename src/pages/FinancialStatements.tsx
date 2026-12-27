import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FINANCIAL_STATEMENTS } from '../constants';
import { ArrowLeft, ArrowRight, FileText, GitCompareArrows, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';
import DynamicGallery from '../components/DynamicGallery';
import SectionImage from '../components/SectionImage';
import financialStatementsReview from '../assets/images/financial_statements_review_1798370633884.jpg';

export default function FinancialStatements() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const equationLinks = isRtl
    ? [
        { step: '1', title: 'قائمة الدخل', desc: 'تُظهر الإيرادات والمصروفات لتحديد صافي الربح أو الخسارة خلال الفترة.' },
        { step: '2', title: 'قائمة التغير في حقوق الملكية', desc: 'ينتقل إليها صافي الربح لتعديل الأرباح المحتجزة ورأس المال العامل.' },
        { step: '3', title: 'قائمة المركز المالي', desc: 'تعكس الأصول = الالتزامات + حقوق الملكية (بما فيها رصيد الأرباح المحتجزة).' },
        { step: '4', title: 'قائمة التدفقات النقدية', desc: 'تطابق صافي النقدية من الأنشطة التشغيلية والاستثمارية والتمويلية مع رصيد النقدية بالميزانية.' },
      ]
    : [
        { step: '1', title: 'Income Statement', desc: 'Reports revenues and expenses to determine net profit or loss for the period.' },
        { step: '2', title: 'Changes in Equity', desc: 'Net profit flows into retained earnings and updates total shareholders’ equity.' },
        { step: '3', title: 'Balance Sheet', desc: 'Balances Assets = Liabilities + Equity (including updated retained earnings).' },
        { step: '4', title: 'Cash Flow Statement', desc: 'Reconciles operating, investing, and financing cash flows with the Balance Sheet cash balance.' },
      ];

  const mistakes = isRtl
    ? [
        'الخلط بين صافي الربح والتدفق النقدي الفعلي؛ فقد تحقق المنشأة ربحاً دفترياً مع عجز سيولة.',
        'تصنيف الالتزامات طويلة الأجل ضمن الالتزامات المتداولة مما يشوّه نسب السيولة.',
        'إغفال الإيضاحات المتممة للقوائم المالية المتعلقة بالسياسات المحاسبية والمخصصات.',
        'عدم اتساق فترات المقارنة أو تجاهل معايير الإفصاح المعتمدة.',
      ]
    : [
        'Confusing net profit with cash flow; profitable firms can still face liquidity shortages.',
        'Misclassifying long-term debt as current liabilities, distorting liquidity ratios.',
        'Omitting explanatory footnotes covering accounting policies and provisions.',
        'Using inconsistent comparative periods or skipping required disclosures.',
      ];

  return (
    <div className="pt-4 bg-[#F8F9FB] dark:bg-[#071126] transition-colors">
      {/* Header */}
      <section className="navy-gradient py-16 md:py-20 text-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className={cn("lg:col-span-7 space-y-5", isRtl ? "text-right" : "text-left")}>
              <div className="gold-divider" />
              <h1 className="font-extrabold text-white">{t('statements.page_title')}</h1>
              <p className="text-base md:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {t('statements.page_subtitle')}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                {isRtl
                  ? 'تُلخص القوائم المالية الأداء المالي والمركز المالي والتدفقات النقدية للمنشأة وفقاً للمعايير المحاسبية المعتمدة لتوفير شفافية كاملة للإدارة والمستثمرين والجهات الرقابية.'
                  : 'Financial statements summarize an entity’s performance, financial position, and cash flows under recognized standards to support management, investors, and regulators.'}
              </p>
            </div>
            <div className="lg:col-span-5">
              <SectionImage
                src={financialStatementsReview}
                alt={isRtl ? 'تقارير القوائم المالية ومؤشرات الأداء على طاولة اجتماعات' : 'Financial statements and executive chart reports'}
                aspectClass="aspect-[4/3]"
                priority
                className="border-[#C69C4D]/30 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Grid of Statements */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8">
            {FINANCIAL_STATEMENTS.map((statement, index) => (
              <motion.div
                key={statement.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={cn(
                  "clean-card p-6 md:p-10 flex flex-col lg:flex-row gap-8 lg:gap-10",
                  isRtl ? "text-right" : "text-left"
                )}
              >
                <div className="lg:w-1/2 space-y-5">
                  <div className="bg-[#0B1B3B] dark:bg-[#C69C4D]/15 border border-[#C69C4D]/30 p-3.5 rounded-xl w-fit text-[#DFB86B]">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h2 className="text-[#0B1B3B] dark:text-slate-50">{t(statement.title)}</h2>
                  <p className="text-slate-700 dark:text-slate-300 text-sm md:text-[15px] leading-relaxed">
                    {t(statement.description)}
                  </p>

                  <div className="bg-[#F8F9FB] dark:bg-[#0A162D] p-5 rounded-xl border border-[#E2E6EE] dark:border-[#1E2F52] space-y-2">
                    <h4 className="font-bold text-xs text-[#9F7A32] dark:text-[#DFB86B] tracking-wide">
                      {t('statements.simple_example')}
                    </h4>
                    <p className="text-[#0B1B3B] dark:text-slate-100 text-sm font-medium leading-relaxed">
                      {t(statement.example)}
                    </p>
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex bg-[#0B1B3B] hover:bg-[#132A54] dark:bg-[#C69C4D] dark:hover:bg-[#DFB86B] text-white dark:text-[#0B1B3B] py-3 px-6 rounded-xl text-sm font-bold transition-colors items-center gap-2"
                  >
                    {t('statements.order_btn')}
                    {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </Link>
                </div>

                <div className="lg:w-1/2">
                  <div className="bg-[#0B1B3B] text-slate-100 p-6 md:p-7 rounded-2xl border border-[#1E2F52] font-mono text-xs md:text-sm overflow-x-auto h-full">
                    <h4 className="text-[#DFB86B] font-bold mb-5 border-b border-white/10 pb-3 font-sans text-sm">
                      {t('statements.template_title')}
                    </h4>
                    <pre className={cn("whitespace-pre leading-relaxed tabular-nums", isRtl ? "text-right" : "text-left")}>
                      {t(statement.template)}
                    </pre>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How Statements Interconnect */}
      <section className="py-16 bg-white dark:bg-[#0A162D] border-y border-[#E2E6EE] dark:border-[#1E2F52]">
        <div className={cn("container mx-auto px-4 sm:px-6 space-y-10", isRtl ? "text-right" : "text-left")}>
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center gap-2 text-[#9F7A32] dark:text-[#DFB86B] text-xs font-bold">
              <GitCompareArrows className="w-4 h-4" />
              <span>{isRtl ? 'الترابط المحاسبي' : 'Accounting Linkage'}</span>
            </div>
            <h2 className="text-[#0B1B3B] dark:text-slate-50">
              {isRtl ? 'كيف تترابط القوائم المالية الأربع معاً؟' : 'How the Four Financial Statements Connect'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {equationLinks.map((item) => (
              <div key={item.step} className="clean-card p-6 space-y-3">
                <span className="inline-flex w-8 h-8 rounded-lg bg-[#C69C4D]/15 text-[#9F7A32] dark:text-[#DFB86B] font-black text-sm items-center justify-center tabular-nums">
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-[#0B1B3B] dark:text-slate-50">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Illustrative Image Section (Dynamic from Drive) */}
      <section className="py-14">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <DynamicGallery tag="financial-center" className="max-w-6xl mx-auto" />
        </div>
      </section>

      {/* Importance & Common Mistakes */}
      <section className="py-16 bg-white dark:bg-[#0A162D] border-t border-[#E2E6EE] dark:border-[#1E2F52]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className={cn("clean-card p-7 md:p-8 space-y-6", isRtl ? "text-right" : "text-left")}>
              <h2 className="text-[#0B1B3B] dark:text-slate-50">{t('statements.importance_title')}</h2>
              <ul className="space-y-3.5">
                {(t('statements.importance_items', { returnObjects: true }) as string[]).map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-[#9F7A32] dark:text-[#DFB86B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={cn("clean-card p-7 md:p-8 space-y-6", isRtl ? "text-right" : "text-left")}>
              <h2 className="flex items-center gap-2.5 text-[#0B1B3B] dark:text-slate-50">
                <AlertTriangle className="w-6 h-6 text-[#9F7A32] dark:text-[#DFB86B] shrink-0" />
                {isRtl ? 'أخطاء شائعة عند إعداد القوائم' : 'Common Preparation Mistakes'}
              </h2>
              <ul className="space-y-3.5">
                {mistakes.map((item, i) => (
                  <li key={i} className="p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
