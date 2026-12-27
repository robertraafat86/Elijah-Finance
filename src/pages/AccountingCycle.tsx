import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ACCOUNTING_STEPS } from '../constants';
import { ArrowLeft, ArrowRight, BookOpen, AlertTriangle, FileSpreadsheet, Layers } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';
import SectionImage from '../components/SectionImage';
import accountingCycleDesk from '../assets/images/accounting_cycle_desk_1798370633256.jpg';
import financialStatementsReview from '../assets/images/financial_statements_review_1798370633884.jpg';

export default function AccountingCycle() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const journalExamples = isRtl
    ? [
        {
          event: 'تحصيل إيراد مبيعات نقداً بمبلغ 25,000 ج.م (مثال تعليمي)',
          debitAcc: 'حـ/ النقدية بالخزينة',
          debitVal: '25,000',
          creditAcc: 'حـ/ إيرادات المبيعات',
          creditVal: '25,000',
        },
        {
          event: 'شراء بضاعة على الحساب من مورد بمبلغ 14,000 ج.م',
          debitAcc: 'حـ/ المشتريات / المخزون',
          debitVal: '14,000',
          creditAcc: 'حـ/ الموردون (الذمم الدائنة)',
          creditVal: '14,000',
        },
        {
          event: 'قيد تسوية مصروف إهلاك معدات شهري بمبلغ 1,200 ج.م',
          debitAcc: 'حـ/ مصروف الإهلاك',
          debitVal: '1,200',
          creditAcc: 'حـ/ مجمع إهلاك المعدات',
          creditVal: '1,200',
        },
      ]
    : [
        {
          event: 'Cash sales revenue collected of 25,000 EGP (illustrative)',
          debitAcc: 'Cash on Hand',
          debitVal: '25,000',
          creditAcc: 'Sales Revenue',
          creditVal: '25,000',
        },
        {
          event: 'Credit purchase of inventory from supplier of 14,000 EGP',
          debitAcc: 'Purchases / Inventory',
          debitVal: '14,000',
          creditAcc: 'Accounts Payable',
          creditVal: '14,000',
        },
        {
          event: 'Monthly equipment depreciation adjustment of 1,200 EGP',
          debitAcc: 'Depreciation Expense',
          debitVal: '1,200',
          creditAcc: 'Accumulated Depreciation',
          creditVal: '1,200',
        },
      ];

  const commonMistakes = isRtl
    ? [
        { title: 'إغفال المستندات المؤيدة للقيد', fix: 'لا يُثبت أي قيد يومية دون فاتورة أو إيصال أو إذن صرف معتمد ومؤرخ.' },
        { title: 'عدم توازن طرفي القيد المزدوج', fix: 'تحقق من تساوي إجمالي المدين وإجمالي الدائن قبل الترحيل إلى دفتر الأستاذ ومراجعة ميزان المراجعة.' },
        { title: 'تجاهل قيود التسوية الجردية', fix: 'أثبت المصروفات المستحقة والمقدمة والإهلاك ومخصصات الديون في نهاية كل فترة لتحقيق مبدأ الاستحقاق.' },
        { title: 'تخطي قيود الإقفال أو ترحيل أرصدة الدخل', fix: 'أقفل حسابات الإيرادات والمصروفات في ملخص الدخل ثم حقوق الملكية قبل بدء الفترة الجديدة.' },
      ]
    : [
        { title: 'Recording entries without supporting documents', fix: 'Every journal entry must reference an approved invoice, receipt, or payment voucher.' },
        { title: 'Unbalanced debit and credit totals', fix: 'Verify total debits equal total credits before posting to the general ledger and trial balance.' },
        { title: 'Skipping period-end adjusting entries', fix: 'Record accruals, prepayments, depreciation, and allowances to apply accrual accounting properly.' },
        { title: 'Carrying revenue/expense balances forward', fix: 'Close temporary income statement accounts to equity before opening the next period.' },
      ];

  return (
    <div className={cn("pt-4 bg-[#F8F9FB] dark:bg-[#071126] transition-colors", isRtl ? "text-right" : "text-left")}>
      {/* Header */}
      <section className="navy-gradient py-16 md:py-20 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="gold-divider" />
              <h1 className="font-extrabold text-white">{t('accounting_cycle.title')}</h1>
              <p className="text-base md:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {t('accounting_cycle.subtitle')}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                {isRtl
                  ? 'تمثل الدورة المحاسبية الإطار المنظم الذي يحول العمليات المالية اليومية إلى تقارير وقوائم مالية دقيقة قابلة للتدقيق ودعم اتخاذ القرار.'
                  : 'The accounting cycle provides the structured framework that transforms daily financial transactions into auditable financial statements for decision-making.'}
              </p>
            </div>
            <div className="lg:col-span-5">
              <SectionImage
                src={accountingCycleDesk}
                alt={isRtl ? 'مكتب محاسب ومستندات الدورة المحاسبية ودفاتر اليومية' : 'Accounting desk with ledgers and cycle documentation'}
                aspectClass="aspect-[4/3]"
                priority
                className="border-[#C69C4D]/30 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ACCOUNTING_STEPS.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                className="clean-card flex flex-col justify-between gap-5 p-6 md:p-7"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <span className="bg-[#0B1B3B] dark:bg-[#C69C4D] text-[#DFB86B] dark:text-[#0B1B3B] w-10 h-10 rounded-xl flex items-center justify-center font-black text-base shrink-0 tabular-nums">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B]">
                        {t('accounting_cycle.stage')} {index + 1}
                      </span>
                      <h2 className="text-lg md:text-xl font-bold text-[#0B1B3B] dark:text-slate-50">
                        {t(`accounting_cycle.steps.${step.id}`)}
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm md:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    {t(`accounting_cycle.steps.${step.id}_desc`)}
                  </p>

                  <div className="bg-[#F8F9FB] dark:bg-[#0A162D] border border-[#E2E6EE] dark:border-[#1E2F52] p-4 rounded-xl space-y-1.5">
                    <h4 className="font-bold text-xs text-[#9F7A32] dark:text-[#DFB86B] flex items-center gap-2">
                      <BookOpen className="w-4 h-4 shrink-0" />
                      {t('accounting_cycle.practical_example')}
                    </h4>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {t(`accounting_cycle.steps.${step.id}_example`)}
                    </p>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#0B1B3B] hover:bg-[#132A54] dark:bg-[#C69C4D] dark:hover:bg-[#DFB86B] text-white dark:text-[#0B1B3B] px-5 py-2.5 rounded-xl text-sm font-bold transition-colors w-fit group"
                >
                  {t('accounting_cycle.order_service')}
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                  ) : (
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  )}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Illustrative Journal Entries & Output Reports */}
      <section className="py-16 bg-white dark:bg-[#0A162D] border-y border-[#E2E6EE] dark:border-[#1E2F52]">
        <div className="container mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 text-[#9F7A32] dark:text-[#DFB86B] text-xs font-bold">
              <FileSpreadsheet className="w-4 h-4" />
              <span>{isRtl ? 'تطبيق عملي مبسط (أرقام توضيحية)' : 'Simplified Practical Application (Illustrative Figures)'}</span>
            </div>
            <h2 className="text-[#0B1B3B] dark:text-slate-50">
              {isRtl ? 'نماذج قيود اليومية والتقارير الناتجة عن الدورة' : 'Sample Journal Entries & Resulting Financial Reports'}
            </h2>
          </div>

          <div className="table-container overflow-x-auto">
            <table className="min-w-[640px]">
              <thead>
                <tr>
                  <th className={isRtl ? 'text-right' : 'text-left'}>{isRtl ? 'العملية المالية' : 'Transaction'}</th>
                  <th className={isRtl ? 'text-right' : 'text-left'}>{isRtl ? 'الحساب المدين' : 'Debit Account'}</th>
                  <th className="text-center">{isRtl ? 'مدين (ج.م)' : 'Debit'}</th>
                  <th className={isRtl ? 'text-right' : 'text-left'}>{isRtl ? 'الحساب الدائن' : 'Credit Account'}</th>
                  <th className="text-center">{isRtl ? 'دائن (ج.م)' : 'Credit'}</th>
                </tr>
              </thead>
              <tbody>
                {journalExamples.map((row, idx) => (
                  <tr key={idx}>
                    <td className="font-semibold text-[#0B1B3B] dark:text-slate-100">{row.event}</td>
                    <td>{row.debitAcc}</td>
                    <td className="text-center font-bold text-[#0D7A5F] dark:text-emerald-400 tabular-nums">{row.debitVal}</td>
                    <td>{row.creditAcc}</td>
                    <td className="text-center font-bold text-[#9F7A32] dark:text-[#DFB86B] tabular-nums">{row.creditVal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
            <div className="lg:col-span-7 space-y-5">
              <h3 className="flex items-center gap-2 text-[#0B1B3B] dark:text-slate-50">
                <Layers className="w-5 h-5 text-[#9F7A32] dark:text-[#DFB86B]" />
                {isRtl ? 'التقارير الناتجة بنهاية الدورة' : 'Reports Generated at Cycle End'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(isRtl
                  ? [
                      'ميزان المراجعة قبل وبعد التسويات الجردية',
                      'قائمة الدخل (الأرباح والخسائر)',
                      'قائمة المركز المالي (الميزانية العمومية)',
                      'قائمة التدفقات النقدية وحقوق الملكية',
                    ]
                  : [
                      'Unadjusted & adjusted trial balances',
                      'Income Statement (Profit & Loss)',
                      'Statement of Financial Position (Balance Sheet)',
                      'Cash Flows & Changes in Equity statements',
                    ]
                ).map((item, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] text-sm font-semibold text-[#0B1B3B] dark:text-slate-100">
                    {item}
                  </div>
                ))}
              </div>
              <Link
                to="/financial-statements"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#9F7A32] dark:text-[#DFB86B] hover:underline"
              >
                {isRtl ? 'استعرض دليل القوائم المالية الكامل' : 'Explore the full Financial Statements guide'}
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </Link>
            </div>
            <div className="lg:col-span-5">
              <SectionImage
                src={financialStatementsReview}
                alt={isRtl ? 'مراجعة التقارير والقوائم المالية في غرفة الاجتماعات' : 'Reviewing financial reports in executive boardroom'}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="flex items-center gap-2.5 text-[#0B1B3B] dark:text-slate-50">
              <AlertTriangle className="w-6 h-6 text-[#9F7A32] dark:text-[#DFB86B] shrink-0" />
              {isRtl ? 'أخطاء شائعة في الدورة المحاسبية وكيفية تجنبها' : 'Common Accounting Cycle Mistakes & How to Avoid Them'}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {commonMistakes.map((item, i) => (
              <div key={i} className="clean-card p-6 space-y-2">
                <h3 className="text-base font-bold text-[#0B1B3B] dark:text-slate-50">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Summary CTA */}
      <section className="py-16 navy-gradient text-white">
        <div className="container mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="text-white">{t('accounting_cycle.learn_more_prompt')}</h2>
          <p className="text-slate-200 max-w-2xl mx-auto text-sm md:text-base">{t('accounting_cycle.learn_more_desc')}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="bg-[#C69C4D] hover:bg-[#DFB86B] text-[#0B1B3B] px-7 py-3.5 rounded-xl font-bold text-sm transition-colors">
              {t('common.contact_expert')}
            </Link>
            <Link to="/services" className="bg-white/10 hover:bg-white/15 text-white border border-white/25 px-7 py-3.5 rounded-xl font-bold text-sm transition-colors">
              {t('common.discover_services')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
