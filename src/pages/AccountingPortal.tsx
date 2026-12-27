import React from 'react';
import { Link } from 'react-router-dom';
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
  Target,
  Zap,
  Building2,
  Hospital,
  Factory,
  Truck,
  Trash2,
  Building
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function AccountingPortal() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <div className={cn("flex flex-col", isRtl ? "text-right" : "text-left")}>
      {/* Header Section */}
      <section className="bg-[#0B1B3B] py-16 lg:py-20 text-white relative overflow-hidden">
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] gold-gradient" />
        <div className="container mx-auto px-6">
          <div className="max-w-4xl space-y-5">
            <div className="gold-divider" />
            <h1 className="text-[1.7rem] sm:text-[2rem] md:text-[2.45rem] font-extrabold leading-tight text-white">
              {t('portal.title')} <br />
              <span className="text-[#DFB86B]">{t('portal.subtitle')}</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {t('portal.desc')}
            </p>
          </div>
        </div>
      </section>

      {/* Overview Cards */}
      <section className="py-20 bg-[#F8F9FB] dark:bg-[#071126]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <div className="inline-flex p-3.5 bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/30 rounded-xl">
                <Calculator className="w-7 h-7" />
              </div>
              <h2 className="text-3xl font-black text-[#0B1B3B] dark:text-white tracking-tight">
                {t('portal.what_is_accounting')}
              </h2>
              <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('portal.accounting_definition')}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="clean-card">
                  <TrendingUp className="w-6 h-6 text-[#9F7A32] dark:text-[#DFB86B] mb-3" />
                  <h4 className="font-extrabold text-[#0B1B3B] dark:text-white mb-2">{t('portal.performance_measurement')}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{t('portal.performance_desc')}</p>
                </div>
                <div className="clean-card">
                  <Briefcase className="w-6 h-6 text-[#9F7A32] dark:text-[#DFB86B] mb-3" />
                  <h4 className="font-extrabold text-[#0B1B3B] dark:text-white mb-2">{t('portal.compliance_control')}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{t('portal.compliance_desc')}</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-[#0B1B3B] border border-[#C69C4D]/30 rounded-2xl p-8 shadow-[0_24px_50px_-24px_rgba(11,27,59,0.45)]">
                <div className="w-full h-[360px] bg-white/[0.04] border border-white/10 rounded-xl flex items-center justify-center p-10">
                  <div className="text-center space-y-5">
                    <div className="w-20 h-20 bg-[#C69C4D]/15 border border-[#C69C4D]/40 rounded-2xl flex items-center justify-center mx-auto text-[#DFB86B]">
                      <Calculator className="w-10 h-10" />
                    </div>
                    <div className="w-12 h-[2px] gold-gradient mx-auto rounded-full" />
                    <p className="text-slate-200 font-bold text-base">{t('portal.financial_system_analysis')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-14 space-y-3">
            <div className="gold-divider mx-auto" />
            <h2 className="text-3xl font-black text-[#0B1B3B] dark:text-white tracking-tight">
              {t('portal.core_pillars')}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              {t('portal.core_pillars_desc')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: t('portal.assets'), desc: t('portal.assets_desc'), example: t('portal.assets_example'), icon: <DollarSign className="w-5 h-5" /> },
              { title: t('portal.liabilities'), desc: t('portal.liabilities_desc'), example: t('portal.liabilities_example'), icon: <Gavel className="w-5 h-5" /> },
              { title: t('portal.equity'), desc: t('portal.equity_desc'), example: t('portal.equity_example'), icon: <ShieldCheck className="w-5 h-5" /> },
              { title: t('portal.revenue'), desc: t('portal.revenue_desc'), example: t('portal.revenue_example'), icon: <TrendingUp className="w-5 h-5" /> },
              { title: t('portal.expenses'), desc: t('portal.expenses_desc'), example: t('portal.expenses_example'), icon: <Zap className="w-5 h-5" /> },
            ].map((item, i) => (
              <div key={i} className="clean-card flex flex-col group h-full hover:border-[#C69C4D]/50 transition-colors">
                <div className="w-11 h-11 bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/25 rounded-xl flex items-center justify-center mb-5">
                  {item.icon}
                </div>
                <h3 className="text-xl font-extrabold text-[#0B1B3B] dark:text-white mb-2.5">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm mb-5 leading-relaxed flex-grow">{item.desc}</p>
                <div className="bg-[#F8F9FB] dark:bg-[#071126] p-3.5 rounded-xl border border-[#E2E6EE] dark:border-[#1E2F52]">
                  <p className="text-xs text-[#9F7A32] dark:text-[#DFB86B] font-bold">{item.example}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Knowledge Bank (Educational Hub) */}
      <section id="knowledge-bank" className="py-24 bg-white dark:bg-[#0D1B36] border-t border-[#E2E6EE] dark:border-[#1E2F52]">
        <div className="container mx-auto px-6">
          <div className={cn("flex flex-col lg:flex-row gap-14 items-start", isRtl ? "lg:flex-row-reverse" : "")}>
            <div className="lg:w-1/3 lg:sticky lg:top-24 space-y-5">
              <div className="flex items-center gap-2.5 text-[#9F7A32] dark:text-[#DFB86B] text-sm font-bold">
                <BookOpen className="w-4 h-4" />
                <span>{t('knowledge_bank.title')}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-[#0B1B3B] dark:text-white leading-tight">
                {t('knowledge_bank.featured_title')}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('knowledge_bank.subtitle')}
              </p>
              
              <div className="mt-8 p-7 bg-[#0B1B3B] border border-[#C69C4D]/30 rounded-2xl text-white hidden lg:block">
                <Zap className="w-8 h-8 text-[#DFB86B] mb-4" />
                <h4 className="text-lg font-extrabold mb-2">Continuous Learning</h4>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">
                  Our bank is regularly updated with new professional standards and practical case studies.
                </p>
                <div className="flex -space-x-2.5 overflow-hidden">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="inline-flex h-8 w-8 rounded-full ring-2 ring-[#0B1B3B] bg-[#1A366B] text-[#DFB86B] items-center justify-center text-[10px] font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                  <div className="inline-flex items-center justify-center h-8 w-8 rounded-full ring-2 ring-[#0B1B3B] bg-[#C69C4D] text-[#0B1B3B] text-[10px] font-black tabular-nums">
                    +50
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { 
                  id: 'inventory',
                  title: t('nav.inventory_valuation'), 
                  path: '/inventory', 
                  icon: <Calculator className="w-5 h-5" />,
                  desc: t('knowledge_bank.inventory_desc')
                },
                { 
                  id: 'reconciliation',
                  title: t('nav.bank_reconciliation'), 
                  path: '/bank-reconciliation', 
                  icon: <RefreshCw className="w-5 h-5" />,
                  desc: t('knowledge_bank.reconciliation_desc')
                },
                { 
                  id: 'bad_debts',
                  title: t('nav.bad_debts'), 
                  path: '/bad-debts', 
                  icon: <Briefcase className="w-5 h-5" />,
                  desc: t('knowledge_bank.bad_debts_desc')
                },
                { 
                  id: 'scrap',
                  title: t('nav.scrap'), 
                  path: '/scrap', 
                  icon: <Trash2 className="w-5 h-5" />,
                  desc: t('knowledge_bank.scrap_desc')
                },
                { 
                  id: 'depreciation',
                  title: t('nav.depreciation_methods'), 
                  path: '/depreciation-methods', 
                  icon: <TrendingUp className="w-5 h-5" />,
                  desc: t('depreciation_page.subtitle')
                },
                { 
                  id: 'fixed_assets_management',
                  title: isRtl ? 'إدارة الأصول الثابتة' : 'Fixed Assets Management', 
                  path: '/fixed-assets-management', 
                  icon: <Building className="w-5 h-5" />,
                  desc: isRtl ? 'مرجع متكامل لشرح الأصول، طرق الإهلاك، وسجل تتبع المعاملات والقيود.' : 'In-depth educational guide alongside dynamic tracking registers, equations, and journals.'
                },
              ].map((item, i) => (
                <Link 
                  key={i} 
                  to={item.path}
                  className="premium-card group p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/25 flex items-center justify-center mb-5 transition-transform group-hover:scale-105">
                      {item.icon}
                    </div>
                    <h4 className="text-lg font-extrabold text-[#0B1B3B] dark:text-white group-hover:text-[#9F7A32] dark:group-hover:text-[#DFB86B] transition-colors mb-2.5">
                      {item.title}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                      {item.desc}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#E2E6EE] dark:border-[#1E2F52]">
                    <span className="text-xs font-bold text-[#0B1B3B] dark:text-[#DFB86B] group-hover:text-[#9F7A32] dark:group-hover:text-white transition-colors">
                      {t('knowledge_bank.view_details')}
                    </span>
                    {isRtl ? (
                      <ArrowLeft className="w-4 h-4 text-[#9F7A32] dark:text-[#DFB86B] transition-transform group-hover:-translate-x-1" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-[#9F7A32] dark:text-[#DFB86B] transition-transform group-hover:translate-x-1" />
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Accounting Cycle Promo Card */}
      <section className="py-20 bg-white dark:bg-[#0D1B36]">
        <div className="container mx-auto px-6">
          <div className="bg-[#0B1B3B] border border-[#C69C4D]/30 rounded-2xl p-9 md:p-12 text-white relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <span className="gold-divider" />
                  <span className="text-xs font-bold text-[#DFB86B] tracking-wide">
                    {t('portal.first_path')}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black tracking-tight">{t('portal.full_cycle_title')}</h2>
                <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                  {t('portal.full_cycle_desc')}
                </p>
                <Link 
                  to="/accounting-cycle" 
                  className="inline-flex items-center gap-2.5 bg-[#C69C4D] hover:bg-[#DFB86B] text-[#0B1B3B] px-8 py-3.5 rounded-xl font-black text-sm transition-colors group"
                >
                  <span>{t('portal.browse_path')}</span>
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                  ) : (
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  )}
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: t('portal.analysis_ops'), icon: <Target className="w-6 h-6" /> },
                  { title: t('portal.journal_entries'), icon: <FileText className="w-6 h-6" /> },
                  { title: t('portal.general_ledger'), icon: <BookOpen className="w-6 h-6" /> },
                  { title: t('portal.trial_balance'), icon: <Calculator className="w-6 h-6" /> },
                ].map((step, i) => (
                  <div key={i} className="bg-white/[0.05] p-6 rounded-xl border border-white/10 flex flex-col items-center gap-3 text-center">
                    <div className="text-[#DFB86B]">{step.icon}</div>
                    <p className="text-sm font-bold text-white">{step.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Topics Links */}
      <section className="py-20 bg-[#F8F9FB] dark:bg-[#071126] border-t border-[#E2E6EE] dark:border-[#1E2F52]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-14 space-y-3">
            <div className="gold-divider mx-auto" />
            <h2 className="text-3xl font-black text-[#0B1B3B] dark:text-white tracking-tight">
              {t('portal.advanced_topics_title')}
            </h2>
            <p className="text-slate-600 dark:text-slate-300">{t('portal.advanced_topics_desc')}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: t('nav.tax_accounting'), path: '/tax-accounting', icon: <Calculator className="w-5 h-5" /> },
              { title: t('nav.construction_accounting'), path: '/construction-accounting', icon: <Building2 className="w-5 h-5" /> },
              { title: t('nav.hospital_accounting'), path: '/hospital-accounting', icon: <Hospital className="w-5 h-5" /> },
              { title: t('nav.cost_accounting'), path: '/cost-accounting', icon: <Factory className="w-5 h-5" /> },
              { title: t('nav.customs_duties'), path: '/customs-duties', icon: <Truck className="w-5 h-5" /> },
              { title: t('nav.internal_audit'), path: '/internal-audit', icon: <ShieldCheck className="w-5 h-5" /> },
            ].map((link, i) => (
              <Link 
                key={i}
                to={link.path}
                className="clean-card flex items-center justify-between group py-5 hover:border-[#C69C4D]/60 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 shrink-0 bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/25 flex items-center justify-center rounded-lg">
                    {link.icon}
                  </div>
                  <span className="font-bold text-[#0B1B3B] dark:text-white truncate">{link.title}</span>
                </div>
                {isRtl ? (
                  <ArrowLeft className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-[#9F7A32] dark:group-hover:text-[#DFB86B] transition-all group-hover:-translate-x-1" />
                ) : (
                  <ArrowRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-[#9F7A32] dark:group-hover:text-[#DFB86B] transition-all group-hover:translate-x-1" />
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
