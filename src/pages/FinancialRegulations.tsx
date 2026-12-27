import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FileText, Download, ExternalLink, Info, ShieldCheck, Wallet, Landmark, MonitorSmartphone, ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import SectionImage from '../components/SectionImage';
import financialRegulationsLibrary from '../assets/images/financial_regulations_library_1798370635251.jpg';
import digitalAccountingSystems from '../assets/images/digital_accounting_systems_1798370637735.jpg';

export default function FinancialRegulations() {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const driveUrl = "https://drive.google.com/file/d/10wjqzf5JztVC6_lkrc1dv6hd-_i0RWW2/view?usp=drivesdk";
  const embedUrl = "https://drive.google.com/file/d/10wjqzf5JztVC6_lkrc1dv6hd-_i0RWW2/preview";

  const pillars = isRtl
    ? [
        {
          icon: ShieldCheck,
          title: 'مصفوفة الصلاحيات والاعتمادات',
          desc: 'تحديد مستويات الاعتماد المالي للمشتريات والمصروفات والعقود لمنع تجاوز الصلاحيات.',
        },
        {
          icon: Wallet,
          title: 'إدارة العهد والسلف والنقدية',
          desc: 'ضبط سقوف العهد المستديمة والمؤقتة ومواعيد الاستعاضة والتسوية بالمستندات المؤيدة.',
        },
        {
          icon: Landmark,
          title: 'ضوابط الصرف والموازنات التقديرية',
          desc: 'مقارنة الصرف الفعلي مع بنود الموازنة المعتمدة وإعداد تقارير الانحرافات الدورية.',
        },
      ]
    : [
        {
          icon: ShieldCheck,
          title: 'Delegation of Authority Matrix',
          desc: 'Define financial approval thresholds for procurement, expenses, and contracts.',
        },
        {
          icon: Wallet,
          title: 'Petty Cash & Advances Controls',
          desc: 'Set clear limits, replenishment schedules, and supporting voucher requirements.',
        },
        {
          icon: Landmark,
          title: 'Disbursement & Budget Oversight',
          desc: 'Compare actual spending against approved budget lines with periodic variance reporting.',
        },
      ];

  return (
    <div className={cn("pt-4 min-h-screen bg-[#F8F9FB] dark:bg-[#071126] transition-colors", isRtl ? "text-right" : "text-left")}>
      {/* Header */}
      <section className="navy-gradient py-16 md:py-20 text-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex p-3 bg-[#C69C4D]/15 border border-[#C69C4D]/30 rounded-xl text-[#DFB86B]">
                <FileText className="w-6 h-6" />
              </div>
              <h1 className="font-extrabold text-white">
                {isRtl
                  ? 'اللائحة المالية والموازنة للحسابات – إصدار أبريل 2021'
                  : 'Financial & Budgetary Regulations – April 2021 Edition'}
              </h1>
              <p className="text-sm md:text-base text-slate-200 leading-relaxed max-w-2xl">
                {isRtl
                  ? 'المرجع المؤسسي المنظم لصلاحيات الصرف، إدارة الخزينة والعهد، وإعداد الموازنات التقديرية لضمان الانضباط المالي وحوكمة الإجراءات.'
                  : 'An institutional reference governing disbursement authorities, treasury and petty cash controls, and budgeting procedures for strong financial governance.'}
              </p>
            </div>
            <div className="lg:col-span-5">
              <SectionImage
                src={financialRegulationsLibrary}
                alt={isRtl ? 'مكتبة اللوائح المالية والحوكمة المؤسسية' : 'Corporate financial governance and regulations reference volumes'}
                aspectClass="aspect-[4/3]"
                priority
                className="border-[#C69C4D]/30 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Governance Pillars */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {pillars.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <div key={i} className="clean-card p-6 space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0B1B3B] dark:bg-[#C69C4D]/15 text-[#DFB86B] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-base font-bold text-[#0B1B3B] dark:text-slate-50">{pillar.title}</h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Info Box */}
            <div className="bg-white dark:bg-[#0D1B36] border border-[#C69C4D]/35 p-5 md:p-6 rounded-2xl flex gap-4 items-start shadow-sm">
              <div className="p-2 rounded-lg bg-[#C69C4D]/15 text-[#9F7A32] dark:text-[#DFB86B] shrink-0">
                <Info className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#0B1B3B] dark:text-slate-50">
                  {isRtl ? 'ملاحظة هامة' : 'Important Note'}
                </h3>
                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                  {isRtl
                    ? 'يمكنك تصفح الكتاب مباشرة هنا، أو تحميله للرجوع إليه في أي وقت عبر الرابط المباشر. هذه اللائحة تعتبر مرجعاً أساسياً لتنظيم العمليات المالية والموازنات (مع مراعاة تحديث البنود القانونية أو الضريبية بما يتوافق مع التشريعات السارية).'
                    : 'You can browse the document directly below or download it anytime. Treat it as a core operational framework and verify statutory or tax clauses against currently enacted regulations.'}
                </p>
              </div>
            </div>

            {/* Iframe Container — Preserved exactly */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white dark:bg-[#0D1B36] rounded-2xl shadow-xl overflow-hidden border border-[#E2E6EE] dark:border-[#1E2F52]"
            >
              <div className="bg-[#0B1B3B] px-5 py-4 flex justify-between items-center gap-4 flex-wrap">
                <span className="text-sm font-bold text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#DFB86B]" />
                  {isRtl ? 'عرض المستند' : 'Document Viewer'}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-200 hover:text-white"
                    title={isRtl ? 'فتح في نافذة جديدة' : 'Open in new window'}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#C69C4D] hover:bg-[#DFB86B] text-[#0B1B3B] px-4 py-1.5 rounded-lg text-xs md:text-sm font-bold transition-colors flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    {isRtl ? 'تحميل' : 'Download'}
                  </a>
                </div>
              </div>

              <div className="aspect-[3/4] md:aspect-video w-full bg-slate-100 dark:bg-[#071126]">
                <iframe
                  src={embedUrl}
                  width="100%"
                  height="100%"
                  className="border-none"
                  allow="autoplay"
                  title={isRtl ? 'اللائحة المالية والموازنة للحسابات' : 'Financial and Budgetary Regulations'}
                >
                  لا يمكن عرض الكتاب، يمكنك <a href={driveUrl} target="_blank" rel="noopener noreferrer">تحميله من هنا</a>.
                </iframe>
              </div>
            </motion.div>

            {/* Digital Accounting Systems Showcase */}
            <div className="navy-gradient rounded-2xl overflow-hidden border border-[#1E2F52] grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 p-7 md:p-9 space-y-4">
                <div className="inline-flex items-center gap-2 text-[#DFB86B] text-xs font-bold">
                  <MonitorSmartphone className="w-4 h-4" />
                  <span>{isRtl ? 'الحلول الرقمية والأنظمة المالية' : 'Digital Systems & Solutions'}</span>
                </div>
                <h2 className="text-white text-xl md:text-2xl">
                  {isRtl
                    ? 'حوّل لائحتك المالية إلى أدوات رقمية قابلة للتنفيذ'
                    : 'Translate Financial Policies Into Digital Workflows'}
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {isRtl
                    ? 'تساعدك أدوات إيليجا والخدمات الرقمية على أتمتة التقارير المالية، ضبط الصلاحيات، وبناء واجهات عمل محاسبية ومواقع احترافية متكاملة.'
                    : 'Explore Elijah accounting tools and professional services to automate reporting, enforce controls, and support digital operations.'}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    to="/accounting-tools"
                    className="inline-flex items-center gap-2 bg-[#C69C4D] hover:bg-[#DFB86B] text-[#0B1B3B] px-5 py-2.5 rounded-xl text-sm font-bold transition-colors"
                  >
                    {isRtl ? 'الأدوات المحاسبية' : 'Accounting Tools'}
                    {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </Link>
                  <Link
                    to="/professional-services"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/25 px-5 py-2.5 rounded-xl text-sm font-bold transition-colors"
                  >
                    {isRtl ? 'الخدمات المهنية' : 'Professional Services'}
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-6 h-full">
                <img
                  src={digitalAccountingSystems}
                  alt={isRtl ? 'لوحات تحكم وأنظمة محاسبية رقمية حديثة' : 'Modern digital accounting analytics dashboard workspace'}
                  loading="lazy"
                  className="w-full h-full min-h-[220px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
