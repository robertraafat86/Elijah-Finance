import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  CheckCircle2,
  TrendingUp,
  Shield,
  ShieldCheck,
  BookOpen,
  BarChart3,
  Package,
  Building2,
  Search,
  Calculator,
  Ship,
  Percent,
  Activity,
  Scale,
  Maximize2,
  X,
  Layout,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  FileSpreadsheet,
  Receipt,
  Users,
  Settings,
  HelpCircle,
  Eye,
  Clock,
  Award
} from 'lucide-react';
import { cn } from '../lib/utils';
import { LOGO_URL, SITEMAP_URL, SERVICES, ACCOUNTING_STEPS } from '../constants';
import DynamicGallery from '../components/DynamicGallery';
import ContactForm from '../components/ContactForm';

interface ShowcaseService {
  id: string;
  icon: React.ReactNode;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  benefitsAr: string[];
  benefitsEn: string[];
  imageUrl: string;
  waTextAr: string;
  waTextEn: string;
}

function ResilientImage({
  src,
  alt,
  className,
  fallbackIcon,
  loading = 'lazy'
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon: React.ReactNode;
  loading?: 'lazy' | 'eager';
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0B1B3B] via-[#132A54] to-[#071126] flex flex-col items-center justify-center p-6 text-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-white/[0.08] border border-[#C69C4D]/35 text-[#DFB86B] flex items-center justify-center">
          {fallbackIcon}
        </div>
        <span className="text-xs font-bold text-slate-200 max-w-[200px] leading-snug">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function Home() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeSolutionTab, setActiveSolutionTab] = useState<'core' | 'sectors' | 'audit'>('core');
  const [selectedShowcase, setSelectedShowcase] = useState<ShowcaseService | null>(null);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [isSitemapOpen, setIsSitemapOpen] = useState(false);

  const phoneNumber = '201208538580';
  const whatsappGreeting = isRtl
    ? 'مرحباً بك في منظومة "إيليجا للخدمات المالية والمحاسبية" 📊\n\nأريد الاستفسار عن كفاءة الخدمات والحلول المحاسبية المتاحة.'
    : 'Hello "Elijah Financial & Accounting Services" 📊\n\nI would like to inquire about your professional financial and accounting services.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappGreeting)}`;

  // Specialized solutions organized into 3 clean interactive tabs (preserving all 12 existing sections & routes)
  const solutionTabs = [
    {
      id: 'core' as const,
      label: isRtl ? 'البوابة والأساسيات' : 'Core & Portal',
      items: [
        {
          title: t('nav.portal'),
          desc: t('home.portal_desc'),
          icon: <Calculator className="w-5 h-5" />,
          path: '/accounting-portal'
        },
        {
          title: t('nav.accounting_cycle'),
          desc: t('home.cycle_desc'),
          icon: <BookOpen className="w-5 h-5" />,
          path: '/accounting-cycle'
        },
        {
          title: t('nav.fixed_assets_management'),
          desc: t('home.fixed_assets_section_desc'),
          icon: <Building2 className="w-5 h-5" />,
          path: '/fixed-assets-management'
        },
        {
          title: t('nav.financial_regulations'),
          desc: t('home.financial_regulations_section_desc'),
          icon: <Scale className="w-5 h-5" />,
          path: '/financial-regulations'
        }
      ]
    },
    {
      id: 'sectors' as const,
      label: isRtl ? 'محاسبة القطاعات' : 'Sector Specialties',
      items: [
        {
          title: t('nav.cost_accounting'),
          desc: t('home.cost_desc'),
          icon: <BarChart3 className="w-5 h-5" />,
          path: '/cost-accounting'
        },
        {
          title: t('nav.tax_accounting'),
          desc: t('home.tax_desc'),
          icon: <Percent className="w-5 h-5" />,
          path: '/tax-accounting'
        },
        {
          title: t('nav.construction_accounting'),
          desc: t('home.construction_desc'),
          icon: <Building2 className="w-5 h-5" />,
          path: '/construction-accounting'
        },
        {
          title: t('nav.hospital_accounting'),
          desc: t('home.hospital_desc'),
          icon: <Activity className="w-5 h-5" />,
          path: '/hospital-accounting'
        }
      ]
    },
    {
      id: 'audit' as const,
      label: isRtl ? 'الرقابة والمعايير' : 'Audit & Standards',
      items: [
        {
          title: t('nav.internal_audit'),
          desc: t('home.audit_desc'),
          icon: <Search className="w-5 h-5" />,
          path: '/internal-audit'
        },
        {
          title: t('nav.international_standards'),
          desc: t('home.standards_desc'),
          icon: <Scale className="w-5 h-5" />,
          path: '/accounting-standards'
        },
        {
          title: t('nav.customs_duties'),
          desc: t('home.customs_desc'),
          icon: <Ship className="w-5 h-5" />,
          path: '/customs-duties'
        },
        {
          title: t('nav.accounting_misc'),
          desc: t('home.misc_desc'),
          icon: <Package className="w-5 h-5" />,
          path: '/accounting-misc'
        }
      ]
    }
  ];

  // Existing real services & images from ProfessionalServices.tsx (zero invented projects)
  const showcaseItems: ShowcaseService[] = [
    {
      id: 'financial_statements',
      icon: <FileSpreadsheet className="w-5 h-5" />,
      titleAr: 'إعداد القوائم المالية',
      titleEn: 'Financial Statements',
      descAr: 'إعداد وتجهيز الميزانيات العمومية، قوائم الدخل، التدفقات النقدية، والتغير في حقوق الملكية بدقة عالية وفقاً لمعايير المحاسبة.',
      descEn: 'Preparing balance sheets, income statements, cash flows, and changes in equity with precision according to standards.',
      benefitsAr: [
        'دقة متناهية متوافقة تماماً مع معايير المحاسبة المعتمدة',
        'وضوح كامل للرؤية والمركز المالي الفعلي للشركة',
        'تسهيل الحصول على تمويلات بنكية أو جذب مستثمرين جدد'
      ],
      benefitsEn: [
        'Absolute accuracy fully compliant with accounting standards',
        "Complete clarity of the company's real financial status",
        'Facilitating bank funding acquisition and attracting investors'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
      waTextAr: 'مرحباً، أود الاستفسار عن خدمة إعداد القوائم المالية لشركتي.',
      waTextEn: 'Hello, I would like to inquire about your Financial Statements service for my company.'
    },
    {
      id: 'internal_audit',
      icon: <ShieldCheck className="w-5 h-5" />,
      titleAr: 'المراجعة الداخلية',
      titleEn: 'Internal Audit',
      descAr: 'تقييم أنظمة الرقابة الداخلية وإدارة المخاطر للتأكد من كفاءة العمليات وحماية الأصول من التلاعب والأخطاء.',
      descEn: 'Evaluating internal control systems and risk management to ensure operational efficiency and safeguard company assets.',
      benefitsAr: [
        'كشف نقاط الضعف التشغيلية في هيكل الرقابة ومعالجتها',
        'الحد بشكل جذري من مخاطر التلاعب والأخطاء البشرية',
        'تحسين بيئة الرقابة ونظم الضبط والربط الداخلي للمؤسسة'
      ],
      benefitsEn: [
        'Detecting and remediating operational weaknesses in control systems',
        'Drastically reducing risks of fraud and human errors',
        'Improving control environment and internal check systems'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=80',
      waTextAr: 'مرحباً، أود طلب استشارة بخصوص خدمات المراجعة والتدقيق الداخلي.',
      waTextEn: 'Hello, I would like to request an Internal Audit consultation.'
    },
    {
      id: 'tax_services',
      icon: <Receipt className="w-5 h-5" />,
      titleAr: 'الخدمات الضريبية',
      titleEn: 'Tax Services',
      descAr: 'تقديم وتجهيز كافة الإقرارات الضريبية، ضريبة كسب العمل والقيمة المضافة، وضمان الامتثال التام مع تجنب الغرامات.',
      descEn: 'Preparing and filing all tax returns, payroll taxes, VAT, and ensuring total compliance while avoiding penalties.',
      benefitsAr: [
        'الامتثال الضريبي القانوني الكامل وتفادي الغرامات المالية',
        'تخطيط ضريبي ذكي وقانوني لتحسين التكاليف التشغيلية',
        'تمثيل مهني وحماية متكاملة أمام اللجان ومصلحة الضرائب'
      ],
      benefitsEn: [
        'Full legal tax compliance and penalty avoidance',
        'Smart legal tax planning to optimize operational costs',
        'Professional representation and protection before tax authorities'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=900&q=80',
      waTextAr: 'مرحباً، أود المساعدة في الخدمات الضريبية وإعداد الإقرارات لشركتنا.',
      waTextEn: 'Hello, I would like help with Tax Services and preparing our returns.'
    },
    {
      id: 'payroll',
      icon: <Users className="w-5 h-5" />,
      titleAr: 'إعداد الرواتب',
      titleEn: 'Payroll',
      descAr: 'احتساب الأجور والرواتب الشهرية، الاستقطاعات، التأمينات الاجتماعية والضرائب المستقطعة بدقة وسرعة متناهية.',
      descEn: 'Precise calculation of monthly wages, payroll taxes, social insurance, and deductions with absolute accuracy and speed.',
      benefitsAr: [
        'احتساب دقيق للأجور الأساسية والإضافية والتأمينات',
        'توفير الوقت والجهد الإداري والحد من أخطاء الاحتساب',
        'ضمان السرية والخصوصية التامة لبيانات وجداول رواتب الموظفين'
      ],
      benefitsEn: [
        'Precise calculation of basic and overtime wages and insurance',
        'Saving administrative time and effort while eliminating calculation errors',
        'Ensuring complete confidentiality and privacy of employee payroll data'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1508385082359-f38ae991e8f2?auto=format&fit=crop&w=900&q=80',
      waTextAr: 'مرحباً، أود الاستفسار عن تفاصيل خدمة إعداد وإدارة الرواتب للموظفين.',
      waTextEn: 'Hello, I would like to inquire about employee Payroll services.'
    },
    {
      id: 'accounting_systems',
      icon: <Settings className="w-5 h-5" />,
      titleAr: 'الأنظمة المحاسبية',
      titleEn: 'Accounting Systems',
      descAr: 'تأسيس وهيكلة دليل الحسابات والدورة المستندية الرقمية لتناسب طبيعة وحجم نشاط شركتك لضمان تدفق البيانات بسلاسة.',
      descEn: 'Structuring the chart of accounts and digital document workflows tailored to your business scale for seamless data flow.',
      benefitsAr: [
        'تأسيس دورة مستندية ورقمية محكمة ومنظمة بالكامل',
        'بناء دليل حسابات مرن وقابل للتطوير مع نمو النشاط',
        'توفير تقارير وتحليلات فورية ودقيقة لمتخذي القرار'
      ],
      benefitsEn: [
        'Establishing a tight, organized manual and digital document cycle',
        'Structuring a flexible chart of accounts scalable with business growth',
        'Providing instant, accurate reports and analytics for decision makers'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80',
      waTextAr: 'مرحباً، أود الاستعانة بخبرتكم في تصميم وتأسيس نظام محاسبي لشركتنا.',
      waTextEn: 'Hello, I am interested in designing and establishing an Accounting System for our firm.'
    },
    {
      id: 'financial_consulting',
      icon: <HelpCircle className="w-5 h-5" />,
      titleAr: 'الاستشارات المالية',
      titleEn: 'Financial Consulting',
      descAr: 'تقديم تحليلات مالية متطورة، دراسات جدوى، ودعم اتخاذ القرارات الاستراتيجية لتعزيز ربحية أعمالكم واستقرارها.',
      descEn: 'Providing advanced financial analysis, feasibility studies, and strategic decision support to boost profitability and business stability.',
      benefitsAr: [
        'دراسات جدوى اقتصادية تفصيلية وموثوقة للمشاريع الجديدة',
        'تحليل دقيق للانحرافات والتكاليف لتعظيم الهوامش الربحية',
        'استشارات استراتيجية مدروسة للتوسع والنمو المستمر في السوق'
      ],
      benefitsEn: [
        'Detailed and reliable economic feasibility studies for new projects',
        'In-depth cost and variance analysis to maximize profit margins',
        'Well-thought-out strategic consulting for expansion and market growth'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=900&q=80',
      waTextAr: 'مرحباً، أريد حجز موعد لاستشارة مالية متخصصة لتحسين ربحية وكفاءة مشروعي.',
      waTextEn: 'Hello, I would like to book a professional Financial Consulting session to optimize my project.'
    }
  ];

  const activeService = SERVICES[activeServiceIdx] || SERVICES[0];
  const currentTab = solutionTabs.find((tab) => tab.id === activeSolutionTab) || solutionTabs[0];
  const activeStep = ACCOUNTING_STEPS[activeStepIdx] || ACCOUNTING_STEPS[0];
  const qualityPoints = t('home.quality_points', { returnObjects: true });

  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="flex flex-col overflow-x-clip">
      {/* 1. HERO SECTION — Dark Sovereign Navy & Metallic Gold */}
      <section className="relative pt-10 pb-16 lg:pt-16 lg:pb-20 overflow-hidden bg-[#0B1B3B] text-white">
        {/* Subtle Architectural Grid Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #DFB86B 1px, transparent 1px), linear-gradient(to bottom, #DFB86B 1px, transparent 1px)',
            backgroundSize: '72px 72px'
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] gold-gradient"
        />

        <div className="container mx-auto px-5 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Editorial Copy & Conversion Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'lg:col-span-7 flex flex-col justify-center space-y-7',
                isRtl ? 'text-right' : 'text-left'
              )}
            >
              {/* Brand Mark & Quiet Kicker */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/[0.06] border border-[#C69C4D]/40 p-1.5 flex items-center justify-center shrink-0">
                  <ResilientImage
                    src={LOGO_URL}
                    alt={t('home.center_name')}
                    loading="eager"
                    fallbackIcon={<Shield className="w-5 h-5" />}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <span className="block text-sm font-bold text-[#DFB86B] tracking-wide">
                    {t('home.center_name')}
                  </span>
                  <div className="gold-divider w-12" />
                </div>
              </div>

              <div className="space-y-5">
                <h1 className="text-[clamp(1.85rem,3.4vw,3.15rem)] font-black leading-[1.28] text-white tracking-tight">
                  {isRtl ? (
                    <>
                      مرحباً بكم في <span className="text-[#DFB86B]">منصتنا المحاسبية</span>، وجهتكم الموثوقة للمعرفة والخدمات المالية المتخصصة.
                    </>
                  ) : (
                    <>
                      Welcome to our <span className="text-[#DFB86B]">Accounting Platform</span>, your trusted destination for specialized financial knowledge.
                    </>
                  )}
                </h1>

                <p className="text-base sm:text-lg leading-[1.8] font-normal text-slate-300 max-w-2xl">
                  {isRtl
                    ? 'نسعى إلى تزويدكم بمحتوى عملي وأدوات حديثة تدعم نجاح أعمالكم واتخاذ قراراتكم بثقة.'
                    : 'We strive to provide you with practical content and modern tools that support your business success and help you make decisions with confidence.'}
                </p>
              </div>

              {/* Primary + Direct WhatsApp CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#services"
                  className="bg-[#C69C4D] hover:bg-[#DFB86B] text-[#0B1B3B] px-7 py-3.5 rounded-xl font-black text-sm transition-colors active:scale-[0.98] flex items-center gap-2.5 shadow-lg whitespace-nowrap shrink-0"
                >
                  <span>{t('common.discover_services')}</span>
                  <DirectionalArrow className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#1FA855] hover:bg-[#198E47] text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-colors active:scale-[0.98] flex items-center gap-2.5 shadow-lg whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{isRtl ? 'تواصل عبر واتساب' : 'Contact via WhatsApp'}</span>
                </a>
              </div>
            </motion.div>

            {/* Focal Editorial Visual combining existing financial photo & original logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex"
            >
              <div className="w-full rounded-2xl overflow-hidden border border-[#C69C4D]/35 bg-[#10244D] relative shadow-[0_28px_60px_-24px_rgba(0,0,0,0.6)] min-h-[280px] lg:min-h-[380px]">
                <ResilientImage
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80"
                  alt={t('home.hero_title')}
                  loading="eager"
                  fallbackIcon={<Calculator className="w-10 h-10" />}
                  className="w-full h-full object-cover absolute inset-0"
                />
                {/* Measured Contrast Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1B3B] via-[#0B1B3B]/60 to-[#0B1B3B]/25"
                />
                <div className={cn('relative z-10 h-full flex flex-col justify-between p-6 sm:p-8', isRtl ? 'text-right' : 'text-left')}>
                  <div className="flex justify-end">
                    <div className="bg-[#0B1B3B]/80 backdrop-blur-md border border-[#C69C4D]/35 rounded-xl p-2.5 w-24 h-16 flex items-center justify-center">
                      <ResilientImage
                        src={LOGO_URL}
                        alt={t('common.brand_logo')}
                        loading="eager"
                        fallbackIcon={<Shield className="w-5 h-5" />}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 pt-16">
                    <div className="gold-divider" />
                    <p className="text-base sm:text-lg font-extrabold text-white leading-snug">
                      {t('home.hero_title')}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#DFB86B]">
                      <span>{t('common.accuracy')}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t('common.transparency')}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t('common.professionalism')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Documented Key Metrics Strip (full-width row below hero split) */}
          <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="grid grid-cols-3 gap-6 sm:gap-12 flex-1 max-w-2xl">
              {[
                { val: '15+', label: t('home.years_exp') },
                { val: '200+', label: t('home.clients') },
                { val: '50+', label: t('home.edu_programs') }
              ].map((stat, idx) => (
                <div key={idx} className={cn('space-y-1', isRtl ? 'text-right' : 'text-left')}>
                  <div className="text-2xl sm:text-3xl font-black text-[#DFB86B] tabular-nums">{stat.val}</div>
                  <div className="text-xs sm:text-sm font-medium text-slate-300">{stat.label}</div>
                </div>
              ))}
            </div>

            <a
              href="#services"
              className="hidden sm:inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-[#DFB86B] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{isRtl ? 'استعرض الصفحة' : 'Scroll to explore'}</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE SERVICES — Crisp White / Dark Elevated */}
      <section id="services" className="py-20 lg:py-24 bg-white dark:bg-[#0D1B36] scroll-mt-16">
        <div className="container mx-auto px-5 sm:px-6">
          <div className={cn('flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12', isRtl ? 'text-right' : 'text-left')}>
            <div className="max-w-2xl space-y-3.5">
              <div className="gold-divider" />
              <h2 className="text-3xl md:text-4xl font-black text-[#0B1B3B] dark:text-white tracking-tight">
                {t('home.services_title')}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('home.services_desc')}
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#9F7A32] dark:text-[#DFB86B] hover:text-[#0B1B3B] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>{isRtl ? 'جميع تفاصيل الخدمات' : 'All service details'}</span>
              <DirectionalArrow className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Service Selector List */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {SERVICES.map((service, index) => {
                const isActive = index === activeServiceIdx;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveServiceIdx(index)}
                    className={cn(
                      'w-full flex items-center gap-4 p-5 rounded-2xl border transition-all duration-200 cursor-pointer',
                      isRtl ? 'text-right' : 'text-left',
                      isActive
                        ? 'bg-[#0B1B3B] text-white border-[#C69C4D]/60 shadow-[0_14px_30px_-14px_rgba(11,27,59,0.45)]'
                        : 'bg-[#F8F9FB] dark:bg-[#071126]/60 text-[#0B1B3B] dark:text-slate-100 border-[#E2E6EE] dark:border-[#1E2F52] hover:border-[#C69C4D]/50'
                    )}
                  >
                    <span
                      className={cn(
                        'text-sm font-black tabular-nums shrink-0',
                        isActive ? 'text-[#DFB86B]' : 'text-[#9F7A32] dark:text-[#C69C4D]'
                      )}
                    >
                      0{index + 1}.
                    </span>
                    <div
                      className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors',
                        isActive
                          ? 'bg-[#C69C4D] text-[#0B1B3B] border-transparent'
                          : 'bg-white dark:bg-[#0D1B36] text-[#0B1B3B] dark:text-[#DFB86B] border-[#E2E6EE] dark:border-[#1E2F52]'
                      )}
                    >
                      {service.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3
                        className={cn(
                          'font-extrabold text-base leading-snug truncate',
                          isActive ? 'text-white' : 'text-[#0B1B3B] dark:text-white'
                        )}
                      >
                        {t(service.title)}
                      </h3>
                    </div>
                    <DirectionalArrow
                      className={cn(
                        'w-4 h-4 shrink-0 transition-transform duration-200',
                        isActive
                          ? 'text-[#DFB86B] opacity-100'
                          : 'text-slate-400 opacity-50'
                      )}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Service Live Spotlight Panel */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    'bg-[#F8F9FB] dark:bg-[#071126] rounded-2xl border border-[#E2E6EE] dark:border-[#1E2F52] p-8 sm:p-10 space-y-7 relative overflow-hidden',
                    isRtl ? 'text-right' : 'text-left'
                  )}
                >
                  <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-[3px] gold-gradient" />

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/35 flex items-center justify-center shrink-0">
                      {activeService.icon}
                    </div>
                    <div className="space-y-1.5 min-w-0">
                      <span className="text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B] tabular-nums">
                        {isRtl ? `الخدمة 0${activeServiceIdx + 1}` : `Service 0${activeServiceIdx + 1}`}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-[#0B1B3B] dark:text-white leading-tight">
                        {t(activeService.title)}
                      </h3>
                    </div>
                  </div>

                  <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t(activeService.description)}
                  </p>

                  <div className="pt-4 border-t border-[#E2E6EE] dark:border-[#1E2F52] space-y-3.5">
                    <p className="text-xs font-bold text-[#0B1B3B] dark:text-slate-200">
                      {isRtl ? 'تشمل هذه الخدمة:' : 'What this service covers:'}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeService.features.map((featKey, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1B3B] dark:text-slate-200"
                        >
                          <CheckCircle2 className="w-4.5 h-4.5 text-[#9F7A32] dark:text-[#DFB86B] shrink-0" />
                          <span>{t(featKey)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <a
                      href="#contact"
                      className="bg-[#0B1B3B] hover:bg-[#132A54] dark:bg-[#C69C4D] dark:hover:bg-[#DFB86B] text-white dark:text-[#0B1B3B] border border-[#C69C4D]/35 dark:border-transparent px-7 py-3 rounded-xl font-bold text-sm transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <span>{t('common.order_service')}</span>
                      <DirectionalArrow className="w-4 h-4" />
                    </a>
                    <Link
                      to="/professional-services"
                      className="px-6 py-3 rounded-xl font-bold text-sm text-[#0B1B3B] dark:text-slate-200 border border-[#D7DCE6] dark:border-[#243963] hover:border-[#C69C4D] bg-white dark:bg-[#0D1B36] transition-colors whitespace-nowrap shrink-0"
                    >
                      {t('common.learn_more')}
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY ELIJAH? — Soft Gray / Midnight Navy */}
      <section
        id="why-elijah"
        className="py-20 lg:py-24 bg-[#F4F6FA] dark:bg-[#071126] border-y border-[#E2E6EE] dark:border-[#1E2F52] scroll-mt-16"
      >
        <div className="container mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Vision & Quality Statement */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={cn('lg:col-span-6 space-y-6', isRtl ? 'text-right' : 'text-left')}
            >
              <div className="gold-divider" />
              <h2 className="text-3xl md:text-4xl font-black text-[#0B1B3B] dark:text-white leading-tight">
                {t('common.vision_title')}
              </h2>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-[1.85]">
                {t('common.vision_text')}
              </p>

              <div className="pt-4 space-y-3.5 border-t border-[#D7DCE6] dark:border-[#1E2F52]">
                <h3 className="text-base font-extrabold text-[#0B1B3B] dark:text-[#DFB86B]">
                  {t('common.quality_commitment')}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t('common.quality_commitment_text')}
                </p>
                {Array.isArray(qualityPoints) && (
                  <ul className="space-y-2.5 pt-2">
                    {(qualityPoints as string[]).map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm font-semibold text-[#0B1B3B] dark:text-slate-200">
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#9F7A32] dark:text-[#DFB86B] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>

            {/* Real Core Pillars & Capabilities Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  icon: <TrendingUp className="w-5 h-5" />,
                  title: t('home.growth_consulting'),
                  desc: t('home.growth_desc')
                },
                {
                  icon: <Shield className="w-5 h-5" />,
                  title: t('home.internal_control'),
                  desc: t('home.internal_control_desc')
                },
                {
                  icon: <Eye className="w-5 h-5" />,
                  title: t('about.integrity'),
                  desc: t('about.integrity_desc')
                },
                {
                  icon: <Clock className="w-5 h-5" />,
                  title: t('about.commitment'),
                  desc: t('about.commitment_desc')
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className={cn(
                    'clean-card p-6 sm:p-7 space-y-3.5',
                    i % 2 === 1 && 'sm:translate-y-4',
                    isRtl ? 'text-right' : 'text-left'
                  )}
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/25 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0B1B3B] dark:text-white">{item.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}

              {/* Subtle Values Bar */}
              <div className="sm:col-span-2 mt-4 pt-5 border-t border-[#D7DCE6] dark:border-[#1E2F52] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#0B1B3B] dark:text-white">
                  <Award className="w-4.5 h-4.5 text-[#9F7A32] dark:text-[#DFB86B]" />
                  <span>{t('common.core_values')}:</span>
                  <span className="font-semibold text-slate-600 dark:text-slate-300">
                    {t('common.accuracy')} · {t('common.transparency')} · {t('common.professionalism')}
                  </span>
                </div>
                <Link
                  to="/about"
                  className="text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B] hover:underline whitespace-nowrap shrink-0"
                >
                  {t('about.title')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SPECIALIZED SOLUTIONS (Interactive Tabs — Deep Navy Band) */}
      <section id="solutions" className="py-20 lg:py-24 bg-[#0B1B3B] text-white relative scroll-mt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C69C4D]/60 to-transparent"
        />

        <div className="container mx-auto px-5 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className={cn('max-w-2xl space-y-3.5', isRtl ? 'text-right' : 'text-left')}>
              <div className="gold-divider" />
              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
                {t('common.explore_content')}
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                {t('common.explore_subtitle')}
              </p>
            </div>

            {/* Interactive Tab Segmented Control */}
            <div
              role="tablist"
              aria-label={isRtl ? 'تصنيفات الحلول المتخصصة' : 'Specialized solution categories'}
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white/[0.06] border border-white/15 rounded-xl w-fit"
            >
              {solutionTabs.map((tab) => {
                const isActive = tab.id === activeSolutionTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSolutionTab(tab.id)}
                    className={cn(
                      'px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                      isActive
                        ? 'bg-[#C69C4D] text-[#0B1B3B] shadow-sm'
                        : 'text-slate-200 hover:text-white hover:bg-white/[0.08]'
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {currentTab.items.map((item, idx) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'group flex flex-col justify-between p-7 rounded-2xl bg-[#10244D]/80 border border-white/10 hover:border-[#C69C4D]/60 hover:bg-[#132A54] transition-all duration-200',
                    isRtl ? 'text-right' : 'text-left'
                  )}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-[#C69C4D]/15 text-[#DFB86B] border border-[#C69C4D]/30 flex items-center justify-center">
                        {item.icon}
                      </div>
                      <span className="text-xs font-bold text-slate-400 tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-white group-hover:text-[#DFB86B] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#DFB86B]">
                    <span>{t('common.start_learning')}</span>
                    <DirectionalArrow
                      className={cn(
                        'w-4 h-4 transition-transform duration-200',
                        isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                      )}
                    />
                  </div>
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 5. VISUAL SHOWCASE OF EXISTING SERVICES & SITEMAP — Crisp White / Dark Elevated */}
      <section id="showcase" className="py-20 lg:py-24 bg-white dark:bg-[#0D1B36] scroll-mt-16">
        <div className="container mx-auto px-5 sm:px-6">
          <div className={cn('flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12', isRtl ? 'text-right' : 'text-left')}>
            <div className="max-w-2xl space-y-3.5">
              <div className="gold-divider" />
              <h2 className="text-3xl md:text-4xl font-black text-[#0B1B3B] dark:text-white leading-tight">
                {isRtl ? 'استعراض خدماتنا المهنية' : 'Professional Services Showcase'}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {isRtl
                  ? 'نقدم باقة من الخدمات المالية والمحاسبية المتكاملة المصممة خصيصاً لتلبية احتياجات أعمالكم ومطابقتها للمعايير والأنظمة.'
                  : 'We offer a complete suite of professional financial and accounting services tailored specifically to empower your business compliance and growth.'}
              </p>
            </div>
            <Link
              to="/professional-services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#9F7A32] dark:text-[#DFB86B] hover:text-[#0B1B3B] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t('nav.professional_services')}</span>
              <DirectionalArrow className="w-4 h-4" />
            </Link>
          </div>

          {/* Asymmetric Gallery Grid (varied visual scale, zero cookie-cutter clones) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {showcaseItems.map((item, idx) => {
              const title = isRtl ? item.titleAr : item.titleEn;
              const desc = isRtl ? item.descAr : item.descEn;
              const isFeatured = idx === 0;

              return (
                <motion.button
                  type="button"
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(idx * 0.05, 0.25) }}
                  onClick={() => setSelectedShowcase(item)}
                  className={cn(
                    'group relative rounded-2xl overflow-hidden border border-[#E2E6EE] dark:border-[#1E2F52] hover:border-[#C69C4D]/70 transition-all duration-300 cursor-pointer block',
                    isRtl ? 'text-right' : 'text-left',
                    isFeatured
                      ? 'md:col-span-2 lg:col-span-2 min-h-[290px] sm:min-h-[340px]'
                      : 'min-h-[250px] sm:min-h-[280px]'
                  )}
                >
                  <ResilientImage
                    src={item.imageUrl}
                    alt={title}
                    fallbackIcon={item.icon}
                    className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Measured Dark Contrast Scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#071126]/95 via-[#0B1B3B]/55 to-[#0B1B3B]/15 group-hover:via-[#0B1B3B]/65 transition-colors"
                  />
                  <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#0B1B3B]/85 text-[#DFB86B] border border-[#C69C4D]/40 flex items-center justify-center backdrop-blur-sm">
                        {item.icon}
                      </div>
                      <span className="w-9 h-9 rounded-lg bg-white/10 text-white group-hover:bg-[#C69C4D] group-hover:text-[#0B1B3B] transition-colors flex items-center justify-center backdrop-blur-sm">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="space-y-2 max-w-xl">
                      <h3 className={cn('font-black text-white leading-snug', isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl')}>
                        {title}
                      </h3>
                      <p className="text-sm text-slate-200 leading-relaxed line-clamp-2">
                        {desc}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DFB86B] pt-1">
                        <span>{isRtl ? 'عرض التفاصيل' : 'View details'}</span>
                        <DirectionalArrow className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Sitemap Strip (original asset preserved) */}
          <div id="sitemap" className="mt-16 pt-14 border-t border-[#E2E6EE] dark:border-[#1E2F52]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className={cn('lg:col-span-5 space-y-4', isRtl ? 'text-right' : 'text-left')}>
                <div className="flex items-center gap-2.5 text-[#9F7A32] dark:text-[#DFB86B] text-xs font-bold">
                  <Layout className="w-4 h-4" />
                  <span>{isRtl ? 'هيكل الموقع المتكامل' : 'Integrated Site Architecture'}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#0B1B3B] dark:text-white leading-tight">
                  {t('common.sitemap_title')}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t('common.sitemap_subtitle')}
                </p>
                <button
                  type="button"
                  onClick={() => setIsSitemapOpen(true)}
                  className="mt-2 bg-[#0B1B3B] hover:bg-[#132A54] dark:bg-[#C69C4D] dark:hover:bg-[#DFB86B] text-white dark:text-[#0B1B3B] px-6 py-3 rounded-xl font-bold text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{t('common.open_sitemap')}</span>
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setIsSitemapOpen(true)}
                  className="w-full block rounded-2xl overflow-hidden border border-[#E2E6EE] dark:border-[#1E2F52] bg-[#F8F9FB] dark:bg-[#071126] p-3 hover:border-[#C69C4D]/60 transition-colors cursor-pointer group"
                >
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-white dark:bg-[#0D1B36]">
                    <ResilientImage
                      src={SITEMAP_URL}
                      alt={t('common.sitemap_title')}
                      fallbackIcon={<Layout className="w-8 h-8" />}
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Existing Google Drive Dynamic Gallery (shown automatically if Drive images exist) */}
          <div className="mt-14">
            <DynamicGallery tag="general" />
          </div>
        </div>
      </section>

      {/* 6. CLIENT JOURNEY / METHODOLOGY TIMELINE — Soft Gray / Midnight Navy */}
      <section
        id="journey"
        className="py-20 lg:py-24 bg-[#F4F6FA] dark:bg-[#071126] border-y border-[#E2E6EE] dark:border-[#1E2F52] scroll-mt-16"
      >
        <div className="container mx-auto px-5 sm:px-6">
          <div className={cn('max-w-3xl mb-12 space-y-3.5', isRtl ? 'text-right' : 'text-left')}>
            <div className="gold-divider" />
            <h2 className="text-3xl md:text-4xl font-black text-[#0B1B3B] dark:text-white leading-tight">
              {t('accounting_cycle.title')}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {t('accounting_cycle.subtitle')}
            </p>
          </div>

          {/* Interactive Timeline Step Buttons */}
          <div className="relative mb-8">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 inset-x-10 h-[2px] bg-[#D7DCE6] dark:bg-[#1E2F52]"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 relative z-10">
              {ACCOUNTING_STEPS.map((step, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={cn(
                      'flex flex-col items-start gap-3 p-4 rounded-2xl border transition-all duration-200 cursor-pointer',
                      isRtl ? 'text-right' : 'text-left',
                      isActive
                        ? 'bg-[#0B1B3B] text-white border-[#C69C4D]/60 shadow-[0_12px_28px_-14px_rgba(11,27,59,0.45)]'
                        : 'bg-white dark:bg-[#0D1B36] text-[#0B1B3B] dark:text-slate-200 border-[#E2E6EE] dark:border-[#1E2F52] hover:border-[#C69C4D]/50'
                    )}
                  >
                    <span
                      className={cn(
                        'w-9 h-9 rounded-full flex items-center justify-center text-xs font-black tabular-nums border shrink-0',
                        isActive
                          ? 'bg-[#C69C4D] text-[#0B1B3B] border-transparent'
                          : 'bg-[#F8F9FB] dark:bg-[#132A54] text-[#9F7A32] dark:text-[#DFB86B] border-[#E2E6EE] dark:border-[#243963]'
                      )}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-bold text-sm leading-snug">{t(step.title)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Details Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className={cn(
                'bg-white dark:bg-[#0D1B36] rounded-2xl border border-[#E2E6EE] dark:border-[#1E2F52] p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center',
                isRtl ? 'text-right' : 'text-left'
              )}
            >
              <div className="lg:col-span-7 space-y-3">
                <span className="text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B] tabular-nums">
                  {t('common.stage')} 0{activeStepIdx + 1}
                </span>
                <h3 className="text-2xl font-black text-[#0B1B3B] dark:text-white">
                  {t(activeStep.title)}
                </h3>
                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t(activeStep.description)}
                </p>
              </div>
              <div className="lg:col-span-5 bg-[#F8F9FB] dark:bg-[#071126] rounded-xl border border-[#E2E6EE] dark:border-[#1E2F52] p-5 space-y-3">
                <span className="text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B] block">
                  {t('common.example_practical')}
                </span>
                <p className="text-sm font-semibold text-[#0B1B3B] dark:text-slate-200 leading-relaxed">
                  {t(activeStep.example)}
                </p>
                <Link
                  to="/accounting-cycle"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1B3B] dark:text-[#DFB86B] hover:text-[#9F7A32] transition-colors pt-1"
                >
                  <span>{t('portal.browse_path')}</span>
                  <DirectionalArrow className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 7. CONVERSION & DIRECT CONTACT — Sovereign Navy Band */}
      <section id="contact" className="py-20 lg:py-24 bg-[#0B1B3B] text-white relative scroll-mt-16">
        <div className="container mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Details & Instant WhatsApp */}
            <div className={cn('lg:col-span-6 space-y-8', isRtl ? 'text-right' : 'text-left')}>
              <div className="space-y-4">
                <div className="gold-divider" />
                <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
                  {t('contact.title')}
                </h2>
                <p className="text-base text-slate-300 leading-relaxed max-w-xl">
                  {t('contact.subtitle')}
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={`https://wa.me/${phoneNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#C69C4D]/60 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#C69C4D]/15 text-[#DFB86B] border border-[#C69C4D]/30 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs text-slate-400 font-semibold">{t('contact.whatsapp_label')}</span>
                    <span className="block text-base font-bold text-white tabular-nums">01208538580</span>
                  </div>
                </a>

                <a
                  href="mailto:robert.raafat.86@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#C69C4D]/60 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#C69C4D]/15 text-[#DFB86B] border border-[#C69C4D]/30 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs text-slate-400 font-semibold">{t('contact.email_label')}</span>
                    <span className="block text-sm sm:text-base font-bold text-white break-words">robert.raafat.86@gmail.com</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.05] border border-white/10">
                  <div className="w-11 h-11 rounded-xl bg-[#C69C4D]/15 text-[#DFB86B] border border-[#C69C4D]/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs text-slate-400 font-semibold">{t('contact.location_label')}</span>
                    <span className="block text-sm sm:text-base font-bold text-white">{t('contact.location_value')}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#1FA855] hover:bg-[#198E47] text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-colors shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{t('common.chat_with_us')}</span>
                </a>
              </div>
            </div>

            {/* Clean Validated Existing Contact Form */}
            <div className="lg:col-span-6">
              <div className={cn('bg-white dark:bg-[#0D1B36] rounded-2xl border border-[#C69C4D]/35 p-7 sm:p-9 shadow-2xl', isRtl ? 'text-right' : 'text-left')}>
                <div className="mb-6 pb-4 border-b border-[#E2E6EE] dark:border-[#1E2F52] space-y-1.5">
                  <h3 className="text-2xl font-black text-[#0B1B3B] dark:text-white">
                    {t('contact.send_us_message')}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {t('contact.form_desc')}
                  </p>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Showcase Detail Modal */}
      <AnimatePresence>
        {selectedShowcase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#071126]/85 backdrop-blur-sm"
            onClick={() => setSelectedShowcase(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              className={cn(
                'relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0D1B36] rounded-2xl border border-[#C69C4D]/40 shadow-2xl',
                isRtl ? 'text-right' : 'text-left'
              )}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                <ResilientImage
                  src={selectedShowcase.imageUrl}
                  alt={isRtl ? selectedShowcase.titleAr : selectedShowcase.titleEn}
                  fallbackIcon={selectedShowcase.icon}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1B3B] via-[#0B1B3B]/40 to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setSelectedShowcase(null)}
                  aria-label={isRtl ? 'إغلاق' : 'Close'}
                  className={cn(
                    'absolute top-4 p-2.5 rounded-xl bg-[#0B1B3B]/80 text-white hover:bg-[#C69C4D] hover:text-[#0B1B3B] transition-colors cursor-pointer',
                    isRtl ? 'left-4' : 'right-4'
                  )}
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-5 inset-x-6 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#C69C4D] text-[#0B1B3B] flex items-center justify-center shrink-0">
                    {selectedShowcase.icon}
                  </div>
                  <h3 className="text-2xl font-black text-white">
                    {isRtl ? selectedShowcase.titleAr : selectedShowcase.titleEn}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {isRtl ? selectedShowcase.descAr : selectedShowcase.descEn}
                </p>

                <div className="space-y-3 pt-2 border-t border-[#E2E6EE] dark:border-[#1E2F52]">
                  <p className="text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B]">
                    {isRtl ? 'المزايا والفوائد الرئيسية:' : 'Key Benefits & Features:'}
                  </p>
                  <ul className="space-y-2.5">
                    {(isRtl ? selectedShowcase.benefitsAr : selectedShowcase.benefitsEn).map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm font-semibold text-[#0B1B3B] dark:text-slate-200">
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#9F7A32] dark:text-[#DFB86B] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(
                      isRtl ? selectedShowcase.waTextAr : selectedShowcase.waTextEn
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#1FA855] hover:bg-[#198E47] text-white py-3.5 px-6 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{isRtl ? 'تواصل عبر واتساب' : 'Contact on WhatsApp'}</span>
                  </a>
                  <Link
                    to="/professional-services"
                    onClick={() => setSelectedShowcase(null)}
                    className="bg-[#0B1B3B] hover:bg-[#132A54] dark:bg-[#C69C4D] dark:hover:bg-[#DFB86B] text-white dark:text-[#0B1B3B] py-3.5 px-6 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <span>{isRtl ? 'اطلب الخدمة الآن' : 'Request Service'}</span>
                    <DirectionalArrow className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal for Sitemap Image */}
      <AnimatePresence>
        {isSitemapOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-[#071126]/95 backdrop-blur-md"
            onClick={() => setIsSitemapOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              className="relative max-w-7xl w-full max-h-full overflow-auto rounded-2xl bg-white dark:bg-[#0D1B36] border border-[#C69C4D]/35 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsSitemapOpen(false)}
                aria-label={isRtl ? 'إغلاق' : 'Close'}
                className="absolute top-4 right-4 z-10 p-3 bg-[#0B1B3B] text-white hover:bg-[#C69C4D] hover:text-[#0B1B3B] rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="p-6 md:p-8">
                <ResilientImage
                  src={SITEMAP_URL}
                  alt="مخطط الموقع الشامل والكامل لجميع الخدمات المالية والمحاسبية والدروس التعليمية لمركز إيليجا"
                  fallbackIcon={<Layout className="w-10 h-10" />}
                  className="w-full h-auto rounded-xl"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
