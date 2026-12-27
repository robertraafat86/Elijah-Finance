import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Building2,
  Printer,
  Download,
  AlertTriangle,
  Calculator,
  RefreshCw,
  Clock,
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  FileSpreadsheet,
} from 'lucide-react';
import { cn } from '../lib/utils';
import DynamicGallery from '../components/DynamicGallery';
import SectionImage from '../components/SectionImage';
import bankReconciliationOffice from '../assets/images/bank_reconciliation_office_1798370634919.jpg';

export default function BankReconciliation() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const handlePrint = () => {
    window.print();
  };

  const adjustingEntries = isRtl
    ? [
        {
          desc: 'إثبات مصاريف وعمولات بنكية ظهرت بالكشف ولم تُثبت بالدفاتر (مثال توضيحي)',
          debit: 'حـ/ مصاريف وعمولات بنكية (500)',
          credit: 'حـ/ البنك (500)',
        },
        {
          desc: 'إثبات تحصيل ورقة قبض/حوالة عميل مباشرة عبر البنك (مثال افتراضي)',
          debit: 'حـ/ البنك (2,000)',
          credit: 'حـ/ أوراق قبض / العملاء (2,000)',
        },
      ]
    : [
        {
          desc: 'Record bank service fees shown on statement (illustrative example)',
          debit: 'Bank Service Charges (500)',
          credit: 'Cash at Bank (500)',
        },
        {
          desc: 'Record customer note/transfer collected directly by bank (hypothetical)',
          debit: 'Cash at Bank (2,000)',
          credit: 'Notes Receivable / AR (2,000)',
        },
      ];

  const mistakes = isRtl
    ? [
        'إعداد قيود محاسبية للشيكات المعلقة أو الإيداعات بالطريق رغم أنها مُسجلة بالفعل بالدفاتر.',
        'إهمال إثبات العمولات والفوائد البنكية في الدفاتر مما يترك الرصيد غير مطابق.',
        'تأخير إعداد المذكرة لأشهر عديدة فتتراكم الفروق ويصعب تتبع الشيكات المرتدة.',
      ]
    : [
        'Posting adjusting entries for outstanding checks or deposits in transit (already recorded in books).',
        'Forgetting to book bank fees or interest charges, leaving the ledger balance overstated.',
        'Delaying reconciliation across months, making bounced checks and errors hard to trace.',
      ];

  return (
    <div className={cn("min-h-screen bg-[#F8F9FB] dark:bg-[#071126] pb-20 transition-colors", isRtl ? "text-right" : "text-left")}>
      {/* Header */}
      <section className="navy-gradient text-white pt-14 pb-16 no-print">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-[#DFB86B] text-xs font-bold">
                <RefreshCw className="w-4 h-4" />
                {t('knowledge_bank.title')}
              </div>
              <h1 className="font-extrabold text-white">{t('reconciliation_page.title')}</h1>
              <p className="text-base md:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {t('reconciliation_page.subtitle')}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 bg-[#C69C4D] hover:bg-[#DFB86B] text-[#0B1B3B] px-5 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  {t('common.print_btn')}
                </button>
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/25 px-5 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  {t('common.download_pdf')}
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <SectionImage
                src={bankReconciliationOffice}
                alt={isRtl ? 'مراجعة ومطابقة كشوف الحسابات البنكية على مكتب حديث' : 'Modern desk for bank statement reconciliation workflow'}
                aspectClass="aspect-[4/3]"
                priority
                className="border-[#C69C4D]/30 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 sm:px-6 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Article */}
          <div className="lg:col-span-3 space-y-10">
            {/* Intro Section */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="clean-card p-6 md:p-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                <div className="space-y-4">
                  <h2 className="text-[#0B1B3B] dark:text-slate-50">
                    {t('reconciliation_page.intro.definition_title')}
                  </h2>
                  <p className="text-sm md:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    {t('reconciliation_page.intro.definition_desc')}
                  </p>
                </div>
                <div className="bg-[#0B1B3B] text-white p-6 rounded-2xl border border-[#C69C4D]/30 space-y-3 flex flex-col justify-center">
                  <h3 className="text-[#DFB86B] flex items-center gap-2">
                    <Calculator className="w-5 h-5 shrink-0" />
                    {t('reconciliation_page.intro.goal_title')}
                  </h3>
                  <p className="text-slate-200 text-sm leading-relaxed">
                    {t('reconciliation_page.intro.goal_desc')}
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Reasons Section */}
            <section className="space-y-5">
              <h2 className="text-[#0B1B3B] dark:text-slate-50">
                {t('reconciliation_page.components.title')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {t('reconciliation_page.components.items', { returnObjects: true }) instanceof Array &&
                  (t('reconciliation_page.components.items', { returnObjects: true }) as string[]).map((item, i) => (
                    <div key={i} className="clean-card p-5">
                      <p className="text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">{item}</p>
                    </div>
                  ))}
              </div>
            </section>

            {/* Steps & Template */}
            <section className="navy-gradient rounded-2xl p-6 md:p-10 text-white border border-[#1E2F52] space-y-8">
              <h2 className="text-white flex items-center gap-3">
                <span className="w-10 h-10 bg-[#C69C4D]/20 border border-[#C69C4D]/35 rounded-xl flex items-center justify-center text-[#DFB86B] shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                {t('reconciliation_page.steps.title')}
              </h2>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <div className="space-y-3">
                  {t('reconciliation_page.steps.items', { returnObjects: true }) instanceof Array &&
                    (t('reconciliation_page.steps.items', { returnObjects: true }) as string[]).map((step, i) => (
                      <div key={i} className="flex gap-3.5 items-start bg-white/[0.06] p-4 rounded-xl border border-white/10">
                        <span className="w-7 h-7 rounded-lg bg-[#C69C4D] text-[#0B1B3B] flex items-center justify-center font-black text-xs shrink-0 tabular-nums">
                          {i + 1}
                        </span>
                        <p className="text-slate-200 text-sm leading-relaxed font-medium">{step}</p>
                      </div>
                    ))}
                </div>

                <div className="bg-white dark:bg-[#0D1B36] rounded-2xl p-6 text-[#0B1B3B] dark:text-slate-100 border border-[#E2E6EE] dark:border-[#1E2F52] space-y-5">
                  <h3 className="font-bold text-[#0B1B3B] dark:text-slate-50">
                    {isRtl ? 'نموذج مذكرة تسوية البنك (مثال توضيحي)' : 'Bank Reconciliation Template (Illustrative)'}
                  </h3>

                  <div className="bg-[#F8F9FB] dark:bg-[#0A162D] p-4 rounded-xl border border-[#E2E6EE] dark:border-[#1E2F52] space-y-2 text-sm tabular-nums">
                    <p className="text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B] pb-1">
                      {isRtl ? 'أولاً: التسوية من واقع كشف الحساب' : 'Part 1: Bank Statement Side'}
                    </p>
                    <div className="flex justify-between py-1.5 border-b border-[#E2E6EE] dark:border-[#1E2F52]">
                      <span>{isRtl ? 'رصيد البنك طبقاً لكشف الحساب' : 'Balance per Bank Statement'}</span>
                      <span className="font-bold">12,500</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#E2E6EE] dark:border-[#1E2F52] text-[#0D7A5F] dark:text-emerald-400">
                      <span>{isRtl ? '(+) إيداعات بالطريق' : '(+) Deposits in Transit'}</span>
                      <span className="font-bold">0</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#E2E6EE] dark:border-[#1E2F52] text-rose-700 dark:text-rose-400">
                      <span>{isRtl ? '(-) شيكات لم تقدم للصرف' : '(-) Outstanding Checks'}</span>
                      <span className="font-bold">(3,000)</span>
                    </div>
                    <div className="flex justify-between py-2.5 px-3 bg-[#0B1B3B] text-[#DFB86B] rounded-lg font-bold mt-2">
                      <span>{isRtl ? 'رصيد البنك المعدل' : 'Adjusted Bank Balance'}</span>
                      <span>9,500</span>
                    </div>
                  </div>

                  <div className="bg-[#F8F9FB] dark:bg-[#0A162D] p-4 rounded-xl border border-[#E2E6EE] dark:border-[#1E2F52] space-y-2 text-sm tabular-nums">
                    <p className="text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B] pb-1">
                      {isRtl ? 'ثانياً: التسوية من واقع الدفاتر' : 'Part 2: Book Side'}
                    </p>
                    <div className="flex justify-between py-1.5 border-b border-[#E2E6EE] dark:border-[#1E2F52]">
                      <span>{isRtl ? 'رصيد البنك طبقاً للدفاتر' : 'Balance per Books'}</span>
                      <span className="font-bold">10,000</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#E2E6EE] dark:border-[#1E2F52] text-[#0D7A5F] dark:text-emerald-400">
                      <span>{isRtl ? '(+) أوراق قبض محصلة بالبنك' : '(+) Notes Collected by Bank'}</span>
                      <span className="font-bold">0</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#E2E6EE] dark:border-[#1E2F52] text-rose-700 dark:text-rose-400">
                      <span>{isRtl ? '(-) عمولات ومصاريف بنكية' : '(-) Bank Service Charges'}</span>
                      <span className="font-bold">(500)</span>
                    </div>
                    <div className="flex justify-between py-2.5 px-3 bg-[#C69C4D] text-[#0B1B3B] rounded-lg font-bold mt-2">
                      <span>{isRtl ? 'رصيد الدفاتر المعدل' : 'Adjusted Book Balance'}</span>
                      <span>9,500</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/[0.08] p-6 rounded-xl border border-[#C69C4D]/30 flex flex-col md:flex-row justify-between items-center gap-5">
                <div>
                  <h4 className="font-bold text-[#DFB86B] mb-1">{isRtl ? 'مثال عملي مبسط' : 'Simple Practical Example'}</h4>
                  <p className="text-slate-200 text-sm">
                    {isRtl
                      ? 'رصيد الكشف 12,500 ج، شيكات معلقة 3,000 ج، رصيد الدفاتر 10,000 ج، عمولات 500 ج. النتيجة: تطابق الرصيدين عند 9,500 ج.'
                      : 'Statement balance 12,500, outstanding 3,000, book balance 10,000, fees 500. Result: Both match at 9,500.'}
                  </p>
                </div>
                <div className="bg-[#C69C4D] px-6 py-3 rounded-xl text-[#0B1B3B] font-black text-xl tabular-nums shrink-0">
                  9,500 ج
                </div>
              </div>
            </section>

            {/* Required Adjusting Journal Entries */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-[#0B1B3B] dark:text-slate-50">
                <FileSpreadsheet className="w-5 h-5 text-[#9F7A32] dark:text-[#DFB86B]" />
                {isRtl ? 'قيود التسوية المطلوبة بالدفاتر' : 'Required Adjusting Entries in Books'}
              </h2>
              <div className="table-container overflow-x-auto">
                <table className="min-w-[540px]">
                  <thead>
                    <tr>
                      <th className={isRtl ? 'text-right' : 'text-left'}>{isRtl ? 'البيان' : 'Description'}</th>
                      <th className={isRtl ? 'text-right' : 'text-left'}>{isRtl ? 'من حـ/ (مدين)' : 'Debit'}</th>
                      <th className={isRtl ? 'text-right' : 'text-left'}>{isRtl ? 'إلى حـ/ (دائن)' : 'Credit'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adjustingEntries.map((row, idx) => (
                      <tr key={idx}>
                        <td className="font-medium text-[#0B1B3B] dark:text-slate-100">{row.desc}</td>
                        <td className="text-[#0D7A5F] dark:text-emerald-400 font-semibold tabular-nums">{row.debit}</td>
                        <td className="text-[#9F7A32] dark:text-[#DFB86B] font-semibold tabular-nums">{row.credit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Common Mistakes */}
            <section className="clean-card p-6 md:p-8 space-y-4">
              <h2 className="flex items-center gap-2 text-[#0B1B3B] dark:text-slate-50">
                <AlertTriangle className="w-5 h-5 text-[#9F7A32] dark:text-[#DFB86B]" />
                {isRtl ? 'أخطاء شائعة عند إعداد مذكرة التسوية' : 'Common Reconciliation Mistakes'}
              </h2>
              <ul className="space-y-3">
                {mistakes.map((item, i) => (
                  <li key={i} className="p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#0A162D] border border-[#E2E6EE] dark:border-[#1E2F52] text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* Visual Guide */}
            <section className="clean-card p-6 md:p-10">
              <h3 className="font-bold text-[#0B1B3B] dark:text-slate-50 mb-6">
                {isRtl ? 'دليل مصور لمذكرة التسوية' : 'Reconciliation Visual Guide'}
              </h3>
              <DynamicGallery tag={['bank-reconciliation', 'bank-accounting']} />
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 no-print">
            <div className="clean-card p-6 space-y-4">
              <h4 className="font-bold text-[#0B1B3B] dark:text-slate-50">{t('inventory_page.featured_title')}</h4>
              <nav className="space-y-2">
                {[
                  { title: t('nav.inventory_valuation'), path: '/inventory' },
                  { title: t('nav.bad_debts'), path: '/bad-debts' },
                  { title: t('nav.depreciation_methods'), path: '/depreciation-methods' },
                ].map((item, i) => (
                  <Link
                    key={i}
                    to={item.path}
                    className="flex justify-between items-center p-3.5 bg-[#F8F9FB] dark:bg-[#0A162D] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-xl hover:bg-[#0B1B3B] hover:text-white dark:hover:bg-[#C69C4D] dark:hover:text-[#0B1B3B] transition-all group font-bold text-sm text-[#0B1B3B] dark:text-slate-200"
                  >
                    <span>{item.title}</span>
                    {isRtl ? (
                      <ChevronLeft className="w-4 h-4 text-slate-400 group-hover:text-current" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-current" />
                    )}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="navy-gradient rounded-2xl p-6 text-white border border-[#C69C4D]/30 relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <h4 className="font-bold text-[#DFB86B] text-lg">
                  {isRtl ? 'خدمات المطابقة والمراجعة' : 'Accounting Services'}
                </h4>
                <p className="text-slate-200 text-sm leading-relaxed">
                  {isRtl
                    ? 'دعم مهني متكامل لإمساك الدفاتر وإعداد ومراجعة مذكرات التسوية البنكية شهرياً.'
                    : 'Professional support for bookkeeping and bank audits.'}
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#C69C4D] hover:bg-[#DFB86B] text-[#0B1B3B] px-5 py-2.5 rounded-xl font-bold text-sm transition-colors"
                >
                  {isRtl ? 'تواصل معنا' : 'Contact Us'}
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
              <Building2 className="absolute -bottom-6 -left-6 w-24 h-24 text-white/[0.06]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
