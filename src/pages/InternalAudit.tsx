import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ShieldCheck,
  Search,
  Settings,
  Gavel,
  Monitor,
  ClipboardCheck,
  FileSearch,
  BarChart,
  FileText,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Target,
  Zap,
} from 'lucide-react';
import { cn } from '../lib/utils';
import DynamicGallery from '../components/DynamicGallery';
import SectionImage from '../components/SectionImage';
import internalAuditBoardroom from '../assets/images/internal_audit_boardroom_1798370635095.jpg';

export default function InternalAudit() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const objectivesIcons = [
    <CheckCircle className="w-6 h-6" />,
    <AlertTriangle className="w-6 h-6" />,
    <Zap className="w-6 h-6" />,
    <Gavel className="w-6 h-6" />,
    <Target className="w-6 h-6" />,
  ];

  const types = [
    { key: 'financial', icon: <BarChart className="w-7 h-7" /> },
    { key: 'operational', icon: <Settings className="w-7 h-7" /> },
    { key: 'compliance', icon: <ShieldCheck className="w-7 h-7" /> },
    { key: 'systems', icon: <Monitor className="w-7 h-7" /> },
  ];

  const stepsIcons: React.ReactElement<{ className?: string }>[] = [
    <ClipboardCheck />,
    <FileSearch />,
    <BarChart />,
    <FileText />,
    <RefreshCw />,
  ];

  const servicesIcons: React.ReactElement<{ className?: string }>[] = [
    <FileSearch />,
    <ShieldCheck />,
    <FileText />,
    <AlertTriangle />,
    <Settings />,
    <Briefcase />,
  ];

  const commonFindings = isRtl
    ? [
        { risk: 'عدم فصل المهام المتعارضة', control: 'الفصل بين صلاحية اعتماد الصرف والتنفيذ والتسجيل المحاسبي لتقليل مخاطر الاحتيال.' },
        { risk: 'غياب الجرد المفاجئ للخزينة والمخزون', control: 'تنفيذ محاضر جرد دورية ومفاجئة ومطابقتها فوراً مع أرصدة الدفاتر.' },
        { risk: 'صرف مصروفات دون أمر شراء معتمد', control: 'تفعيل مصفوفة الصلاحيات ومراجعة دورة المستندات الثلاثية (أمر شراء، إذن استلام، فاتورة).' },
        { risk: 'تأخر إغلاق ملاحظات المراجعة السابقة', control: 'متابعة خطة تصحيحية بجدول زمني واضح ومسؤول محدد لكل توصية.' },
      ]
    : [
        { risk: 'Weak segregation of duties', control: 'Separate authorization, custody, and recording roles to minimize fraud risk.' },
        { risk: 'No surprise cash or inventory counts', control: 'Conduct scheduled and unannounced counts reconciled immediately against book balances.' },
        { risk: 'Disbursements without approved POs', control: 'Enforce approval authority matrices and three-way matching (PO, receipt, invoice).' },
        { risk: 'Open repeat audit findings', control: 'Track corrective action plans with clear owners and remediation deadlines.' },
      ];

  return (
    <div className="pt-4 bg-[#F8F9FB] dark:bg-[#071126] transition-colors">
      {/* Header Section */}
      <section className="navy-gradient py-16 md:py-20 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className={cn("lg:col-span-7 space-y-5", isRtl ? "text-right" : "text-left")}>
              <div className="gold-divider" />
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-extrabold text-white"
              >
                {t('audit_page.title')}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-base md:text-lg text-slate-200 leading-relaxed max-w-2xl"
              >
                {t('audit_page.subtitle')}
              </motion.p>
            </div>
            <div className="lg:col-span-5">
              <SectionImage
                src={internalAuditBoardroom}
                alt={isRtl ? 'فريق مراجعة داخلية يفحص ملفات الامتثال والرقابة' : 'Internal auditors reviewing compliance binders in executive office'}
                aspectClass="aspect-[4/3]"
                priority
                className="border-[#C69C4D]/30 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white dark:bg-[#0A162D] border-b border-[#E2E6EE] dark:border-[#1E2F52]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-5">
            <div className="inline-flex p-3.5 bg-[#0B1B3B] dark:bg-[#C69C4D]/15 border border-[#C69C4D]/30 rounded-2xl text-[#DFB86B]">
              <Search className="w-8 h-8" />
            </div>
            <h2 className="text-[#0B1B3B] dark:text-slate-50">{t('audit_page.what_is.title')}</h2>
            <p className="text-sm md:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {t('audit_page.what_is.desc')}
            </p>
          </div>
        </div>
      </section>

      {/* Objectives Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 space-y-2">
            <h2 className="text-[#0B1B3B] dark:text-slate-50">{t('audit_page.objectives.title')}</h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base">{t('audit_page.objectives.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(t('audit_page.objectives.items', { returnObjects: true }) as any[]).map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={cn("clean-card p-6 space-y-3", isRtl ? "text-right" : "text-left")}
              >
                <div className="text-[#9F7A32] dark:text-[#DFB86B]">{objectivesIcons[i]}</div>
                <h3 className="text-base md:text-lg font-bold text-[#0B1B3B] dark:text-slate-50">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Types of Internal Audit Section */}
      <section className="py-16 bg-white dark:bg-[#0A162D] border-y border-[#E2E6EE] dark:border-[#1E2F52]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-[#0B1B3B] dark:text-slate-50">{t('audit_page.types.title')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {types.map((type, i) => (
              <div key={i} className={cn("clean-card flex gap-5 p-6", isRtl ? "text-right" : "text-left")}>
                <div className="w-12 h-12 rounded-xl bg-[#0B1B3B] dark:bg-[#C69C4D]/15 text-[#DFB86B] flex items-center justify-center shrink-0">
                  {type.icon}
                </div>
                <div className="space-y-3 flex-grow min-w-0">
                  <h3 className="text-lg font-bold text-[#0B1B3B] dark:text-slate-50">{t(`audit_page.types.${type.key}.title`)}</h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{t(`audit_page.types.${type.key}.desc`)}</p>
                  <div className="bg-[#F8F9FB] dark:bg-[#0D1B36] p-3.5 rounded-xl border border-[#E2E6EE] dark:border-[#1E2F52] space-y-1">
                    <p className="text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B]">{t('audit_page.types.practical_example')}</p>
                    <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">{t(`audit_page.types.${type.key}.example`)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 navy-gradient text-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-white">{t('audit_page.steps.title')}</h2>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
              {(t('audit_page.steps.items', { returnObjects: true }) as any[]).map((item, i) => (
                <div key={i} className="text-center space-y-3 relative z-10">
                  <div className="bg-[#C69C4D] w-11 h-11 rounded-full flex items-center justify-center mx-auto text-[#0B1B3B] font-black text-base shadow-lg tabular-nums">
                    {i + 1}
                  </div>
                  <h4 className="font-bold text-sm md:text-base text-white">{item.title}</h4>
                  <p className="text-xs text-slate-200 leading-relaxed px-1">{item.desc}</p>
                  <div className="pt-1 text-[#DFB86B]/80 hidden md:block">
                    {React.cloneElement(stepsIcons[i], { className: "w-5 h-5 mx-auto" })}
                  </div>
                </div>
              ))}
              <div className="hidden md:block absolute top-5 left-0 right-0 h-px bg-white/20 -z-0" />
            </div>
          </div>
        </div>
      </section>

      {/* Common Audit Findings & Controls */}
      <section className="py-16">
        <div className={cn("container mx-auto px-4 sm:px-6 space-y-8", isRtl ? "text-right" : "text-left")}>
          <div className="max-w-3xl space-y-2">
            <h2 className="flex items-center gap-2.5 text-[#0B1B3B] dark:text-slate-50">
              <AlertTriangle className="w-6 h-6 text-[#9F7A32] dark:text-[#DFB86B] shrink-0" />
              {isRtl ? 'أبرز ملاحظات المراجعة الداخلية وضوابط المعالجة' : 'Common Audit Findings & Control Remedies'}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {commonFindings.map((item, i) => (
              <div key={i} className="clean-card p-6 space-y-2">
                <h3 className="text-base font-bold text-[#0B1B3B] dark:text-slate-50">{item.risk}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.control}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Importance Section */}
      <section className="py-16 bg-white dark:bg-[#0A162D] border-y border-[#E2E6EE] dark:border-[#1E2F52]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className={cn("space-y-6", isRtl ? "text-right" : "text-left")}>
              <h2 className="text-[#0B1B3B] dark:text-slate-50">{t('audit_page.tools.title')}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {(t('audit_page.tools.items', { returnObjects: true }) as string[]).map((tool, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-[#F8F9FB] dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-xl">
                    <CheckCircle className="w-4 h-4 text-[#9F7A32] dark:text-[#DFB86B] shrink-0" />
                    <span className="text-sm font-semibold text-[#0B1B3B] dark:text-slate-100">{tool}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={cn("space-y-6", isRtl ? "text-right" : "text-left")}>
              <h2 className="text-[#0B1B3B] dark:text-slate-50">{t('audit_page.importance.title')}</h2>
              <ul className="space-y-3.5">
                {(t('audit_page.importance.items', { returnObjects: true }) as string[]).map((text, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <CheckCircle className="w-4 h-4 text-[#9F7A32] dark:text-[#DFB86B] mt-1 shrink-0" />
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center">
              <h2 className="text-[#0B1B3B] dark:text-slate-50">{t('audit_page.comparison.title')}</h2>
            </div>
            <div className="table-container overflow-x-auto">
              <table className="min-w-[600px]">
                <thead>
                  <tr>
                    <th className={isRtl ? 'text-right' : 'text-left'}>{t('audit_page.comparison.header.item')}</th>
                    <th className={isRtl ? 'text-right' : 'text-left'}>{t('audit_page.comparison.header.internal')}</th>
                    <th className={isRtl ? 'text-right' : 'text-left'}>{t('audit_page.comparison.header.external')}</th>
                  </tr>
                </thead>
                <tbody>
                  {(t('audit_page.comparison.rows', { returnObjects: true }) as any[]).map((row, i) => (
                    <tr key={i}>
                      <td className="font-bold text-[#0B1B3B] dark:text-slate-100">{row.item}</td>
                      <td>{row.internal}</td>
                      <td>{row.external}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-16 bg-white dark:bg-[#0A162D] border-t border-[#E2E6EE] dark:border-[#1E2F52]">
        <div className="container mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center space-y-6">
            <h2 className="text-[#0B1B3B] dark:text-slate-50">
              {isRtl ? 'رسوم توضيحية للمراجعة الداخلية' : 'Audit Process Illustrations'}
            </h2>
            <DynamicGallery tag="internal-audit" />
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-[#0B1B3B] dark:text-slate-50">{t('audit_page.our_services.title')}</h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base">{t('audit_page.our_services.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(t('audit_page.our_services.items', { returnObjects: true }) as string[]).map((service, i) => (
              <div
                key={i}
                className={cn(
                  "clean-card p-5 flex items-center gap-4 hover:bg-[#0B1B3B] hover:text-white dark:hover:bg-[#132A54] transition-all group",
                  isRtl ? "text-right" : "text-left"
                )}
              >
                <div className="text-[#9F7A32] dark:text-[#DFB86B] group-hover:text-[#DFB86B] shrink-0">
                  {servicesIcons[i]}
                </div>
                <h4 className="font-bold text-sm text-[#0B1B3B] dark:text-slate-100 group-hover:text-white">{service}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section — Fixed Navy background + Gold button with Navy text for WCAG AA */}
      <section className="py-16 navy-gradient text-white">
        <div className="container mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="text-white">{t('audit_page.cta.title')}</h2>
          <p className="text-slate-200 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            {t('audit_page.cta.desc')}
          </p>
          <Link
            to="/contact"
            className="bg-[#C69C4D] hover:bg-[#DFB86B] text-[#0B1B3B] px-9 py-3.5 rounded-xl font-bold text-sm md:text-base transition-colors inline-flex items-center gap-2 shadow-lg"
          >
            {t('audit_page.cta.button')}
            {isRtl ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
          </Link>
        </div>
      </section>
    </div>
  );
}
