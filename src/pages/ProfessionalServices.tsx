import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { 
  FileSpreadsheet, 
  ShieldCheck, 
  Receipt, 
  Users, 
  Settings, 
  HelpCircle,
  CheckCircle,
  MessageSquare,
  X,
  Send,
  Phone,
  Check
} from 'lucide-react';
import { cn } from '../lib/utils';

interface ServiceItem {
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

export default function ProfessionalServices() {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  
  // State for request service modal
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientNotes, setClientNotes] = useState('');

  const servicesData: ServiceItem[] = [
    {
      id: 'financial_statements',
      icon: <FileSpreadsheet className="w-5 h-5" />,
      titleAr: "إعداد القوائم المالية",
      titleEn: "Financial Statements",
      descAr: "إعداد وتجهيز الميزانيات العمومية، قوائم الدخل، التدفقات النقدية، والتغير في حقوق الملكية بدقة عالية وفقاً لمعايير المحاسبة.",
      descEn: "Preparing balance sheets, income statements, cash flows, and changes in equity with precision according to standards.",
      benefitsAr: [
        "دقة متناهية متوافقة تماماً مع معايير المحاسبة المعتمدة",
        "وضوح كامل للرؤية والمركز المالي الفعلي للشركة",
        "تسهيل الحصول على تمويلات بنكية أو جذب مستثمرين جدد"
      ],
      benefitsEn: [
        "Absolute accuracy fully compliant with accounting standards",
        "Complete clarity of the company's real financial status",
        "Facilitating bank funding acquisition and attracting investors"
      ],
      imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
      waTextAr: "مرحباً، أود الاستفسار عن خدمة إعداد القوائم المالية لشركتي.",
      waTextEn: "Hello, I would like to inquire about your Financial Statements service for my company."
    },
    {
      id: 'internal_audit',
      icon: <ShieldCheck className="w-5 h-5" />,
      titleAr: "المراجعة الداخلية",
      titleEn: "Internal Audit",
      descAr: "تقييم أنظمة الرقابة الداخلية وإدارة المخاطر للتأكد من كفاءة العمليات وحماية الأصول من التلاعب والأخطاء.",
      descEn: "Evaluating internal control systems and risk management to ensure operational efficiency and safeguard company assets.",
      benefitsAr: [
        "كشف نقاط الضعف التشغيلية في هيكل الرقابة ومعالجتها",
        "الحد بشكل جذري من مخاطر التلاعب والأخطاء البشرية",
        "تحسين بيئة الرقابة ونظم الضبط والربط الداخلي للمؤسسة"
      ],
      benefitsEn: [
        "Detecting and remediating operational weaknesses in control systems",
        "Drastically reducing risks of fraud and human errors",
        "Improving control environment and internal check systems"
      ],
      imageUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80",
      waTextAr: "مرحباً، أود طلب استشارة بخصوص خدمات المراجعة والتدقيق الداخلي.",
      waTextEn: "Hello, I would like to request an Internal Audit consultation."
    },
    {
      id: 'tax_services',
      icon: <Receipt className="w-5 h-5" />,
      titleAr: "الخدمات الضريبية",
      titleEn: "Tax Services",
      descAr: "تقديم وتجهيز كافة الإقرارات الضريبية، ضريبة كسب العمل والقيمة المضافة، وضمان الامتثال التام مع تجنب الغرامات.",
      descEn: "Preparing and filing all tax returns, payroll taxes, VAT, and ensuring total compliance while avoiding penalties.",
      benefitsAr: [
        "الامتثال الضريبي القانوني الكامل وتفادي الغرامات المالية",
        "تخطيط ضريبي ذكي وقانوني لتحسين التكاليف التشغيلية",
        "تمثيل مهني وحماية متكاملة أمام اللجان ومصلحة الضرائب"
      ],
      benefitsEn: [
        "Full legal tax compliance and penalty avoidance",
        "Smart legal tax planning to optimize operational costs",
        "Professional representation and protection before tax authorities"
      ],
      imageUrl: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
      waTextAr: "مرحباً، أود المساعدة في الخدمات الضريبية وإعداد الإقرارات لشركتنا.",
      waTextEn: "Hello, I would like help with Tax Services and preparing our returns."
    },
    {
      id: 'payroll',
      icon: <Users className="w-5 h-5" />,
      titleAr: "إعداد الرواتب",
      titleEn: "Payroll",
      descAr: "احتساب الأجور والرواتب الشهرية، الاستقطاعات، التأمينات الاجتماعية والضرائب المستقطعة بدقة وسرعة متناهية.",
      descEn: "Precise calculation of monthly wages, payroll taxes, social insurance, and deductions with absolute accuracy and speed.",
      benefitsAr: [
        "احتساب دقيق للأجور الأساسية والإضافية والتأمينات",
        "توفير الوقت والجهد الإداري والحد من أخطاء الاحتساب",
        "ضمان السرية والخصوصية التامة لبيانات وجداول رواتب الموظفين"
      ],
      benefitsEn: [
        "Precise calculation of basic and overtime wages and insurance",
        "Saving administrative time and effort while eliminating calculation errors",
        "Ensuring complete confidentiality and privacy of employee payroll data"
      ],
      imageUrl: "https://images.unsplash.com/photo-1508385082359-f38ae991e8f2?auto=format&fit=crop&w=600&q=80",
      waTextAr: "مرحباً، أود الاستفسار عن تفاصيل خدمة إعداد وإدارة الرواتب للموظفين.",
      waTextEn: "Hello, I would like to inquire about employee Payroll services."
    },
    {
      id: 'accounting_systems',
      icon: <Settings className="w-5 h-5" />,
      titleAr: "الأنظمة المحاسبية",
      titleEn: "Accounting Systems",
      descAr: "تأسيس وهيكلة دليل الحسابات والدورة المستندية الرقمية لتناسب طبيعة وحجم نشاط شركتك لضمان تدفق البيانات بسلاسة.",
      descEn: "Structuring the chart of accounts and digital document workflows tailored to your business scale for seamless data flow.",
      benefitsAr: [
        "تأسيس دورة مستندية ورقمية محكمة ومنظمة بالكامل",
        "بناء دليل حسابات مرن وقابل للتطوير مع نمو النشاط",
        "توفير تقارير وتحليلات فورية ودقيقة لمتخذي القرار"
      ],
      benefitsEn: [
        "Establishing a tight, organized manual and digital document cycle",
        "Structuring a flexible chart of accounts scalable with business growth",
        "Providing instant, accurate reports and analytics for decision makers"
      ],
      imageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80",
      waTextAr: "مرحباً، أود الاستعانة بخبرتكم في تصميم وتأسيس نظام محاسبي لشركتنا.",
      waTextEn: "Hello, I am interested in designing and establishing an Accounting System for our firm."
    },
    {
      id: 'financial_consulting',
      icon: <HelpCircle className="w-5 h-5" />,
      titleAr: "الاستشارات المالية",
      titleEn: "Financial Consulting",
      descAr: "تقديم تحليلات مالية متطورة، دراسات جدوى، ودعم اتخاذ القرارات الاستراتيجية لتعزيز ربحية أعمالكم واستقرارها.",
      descEn: "Providing advanced financial analysis, feasibility studies, and strategic decision support to boost profitability and business stability.",
      benefitsAr: [
        "دراسات جدوى اقتصادية تفصيلية وموثوقة للمشاريع الجديدة",
        "تحليل دقيق للانحرافات والتكاليف لتعظيم الهوامش الربحية",
        "استشارات استراتيجية مدروسة للتوسع والنمو المستمر في السوق"
      ],
      benefitsEn: [
        "Detailed and reliable economic feasibility studies for new projects",
        "In-depth cost and variance analysis to maximize profit margins",
        "Well-thought-out strategic consulting for expansion and market growth"
      ],
      imageUrl: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=600&q=80",
      waTextAr: "مرحباً، أريد حجز موعد لاستشارة مالية متخصصة لتحسين ربحية وكفاءة مشروعي.",
      waTextEn: "Hello, I would like to book a professional Financial Consulting session to optimize my project."
    }
  ];

  const handleRequestServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone) return;

    // Simulate request recording
    setFormSubmitted(true);
    setTimeout(() => {
      // Auto close modal
      setSelectedService(null);
      setFormSubmitted(false);
      setClientName('');
      setClientPhone('');
      setClientNotes('');
    }, 3000);
  };

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6">
      {/* Header section */}
      <div className="mb-12 text-center max-w-3xl mx-auto space-y-4">
        <div className="flex items-center justify-center gap-3">
          <span className="gold-divider" />
          <span className="text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B] tracking-wide">
            {isRtl ? "خدماتنا المهنية المعتمدة" : "Our Certified Professional Services"}
          </span>
          <span className="gold-divider" />
        </div>
        
        <h1 className="text-[1.7rem] sm:text-[2rem] md:text-[2.45rem] font-extrabold text-[#0B1B3B] dark:text-white leading-tight">
          {isRtl ? (
            <>الخدمات المحاسبية <span className="gradient-text">المهنية المتخصصة</span></>
          ) : (
            <>Professional <span className="gradient-text">Accounting Services</span></>
          )}
        </h1>
        
        <p className="text-base md:text-[17px] leading-[1.7] text-slate-600 dark:text-slate-300 font-medium">
          {isRtl ? (
            "نقدم باقة من الخدمات المالية والمحاسبية المتكاملة المصممة خصيصاً لتلبية احتياجات أعمالكم ومطابقتها للمعايير والأنظمة."
          ) : (
            "We offer a complete suite of professional financial and accounting services tailored specifically to empower your business compliance and growth."
          )}
        </p>
      </div>

      {/* Grid of the 6 Professional Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {servicesData.map((service, index) => {
          const serviceTitle = isRtl ? service.titleAr : service.titleEn;
          const serviceDesc = isRtl ? service.descAr : service.descEn;
          const serviceBenefits = isRtl ? service.benefitsAr : service.benefitsEn;
          const waMessage = isRtl ? service.waTextAr : service.waTextEn;

          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="flex flex-col h-full bg-white dark:bg-[#0D1B36] rounded-2xl border border-[#E2E6EE] dark:border-[#1E2F52] shadow-[0_8px_30px_-16px_rgba(11,27,59,0.18)] hover:border-[#C69C4D]/60 hover:-translate-y-1 transition-all duration-300 overflow-hidden relative group"
            >
              {/* Card Image */}
              <div className="h-48 w-full overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3B]/80 via-[#0B1B3B]/20 to-transparent z-10" />
                <img 
                  src={service.imageUrl} 
                  alt={serviceTitle}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Icon Badge */}
                <div className={cn("absolute bottom-3.5 z-20", isRtl ? "right-4" : "left-4")}>
                  <div className="p-2.5 rounded-xl bg-[#0B1B3B] text-[#DFB86B] border border-[#C69C4D]/40 shadow-md">
                    {service.icon}
                  </div>
                </div>
              </div>
              
              {/* Service content */}
              <div className={cn("p-7 flex-1 flex flex-col justify-between space-y-5", isRtl ? "text-right" : "text-left")}>
                <div className="space-y-3.5">
                  <h3 className="text-xl font-extrabold text-[#0B1B3B] dark:text-white group-hover:text-[#9F7A32] dark:group-hover:text-[#DFB86B] transition-colors">
                    {serviceTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 font-medium">
                    {serviceDesc}
                  </p>

                  {/* Benefits bullet list */}
                  <div className="pt-2 space-y-2.5">
                    <p className="text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B]">
                      {isRtl ? "المزايا والفوائد الرئيسية:" : "Key Benefits & Features:"}
                    </p>
                    <ul className="space-y-2">
                      {serviceBenefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2 text-xs md:text-[13px] text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                          <Check className="w-4 h-4 text-[#9F7A32] dark:text-[#DFB86B] shrink-0 mt-0.5 stroke-[2.5]" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="px-7 pb-7 pt-4 flex flex-col gap-2.5 shrink-0 border-t border-[#E2E6EE] dark:border-[#1E2F52] bg-[#F8F9FB]/60 dark:bg-[#071126]/40">
                <button
                  onClick={() => setSelectedService(service)}
                  className="w-full bg-[#0B1B3B] hover:bg-[#132A54] text-white border border-[#C69C4D]/35 font-bold py-3 px-4 rounded-xl text-sm transition-colors active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4 text-[#DFB86B]" />
                  <span>{isRtl ? "اطلب الخدمة الآن" : "Request Service"}</span>
                </button>

                <a
                  href={`https://wa.me/201208538580?text=${encodeURIComponent(waMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#1FA855] hover:bg-[#198E47] text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer no-underline"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{isRtl ? "تواصل عبر واتساب" : "Contact on WhatsApp"}</span>
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Service Request Modal Overlay */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-[#071126]/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              className={cn(
                "relative w-full max-w-lg bg-white dark:bg-[#0D1B36] rounded-2xl border border-[#C69C4D]/35 shadow-2xl p-7 sm:p-8 overflow-hidden z-10",
                isRtl ? "text-right" : "text-left"
              )}
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] gold-gradient" />

              <button
                onClick={() => setSelectedService(null)}
                aria-label={isRtl ? "إغلاق" : "Close"}
                className={cn(
                  "absolute top-5 p-2 rounded-lg text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white hover:bg-[#F8F9FB] dark:hover:bg-[#132A54] transition-colors cursor-pointer",
                  isRtl ? "left-5" : "right-5"
                )}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-5">
                <div>
                  <span className="text-xs font-bold text-[#9F7A32] dark:text-[#DFB86B]">
                    {isRtl ? "طلب حجز الخدمة" : "Service Booking Request"}
                  </span>
                  <h3 className="text-2xl font-black text-[#0B1B3B] dark:text-white mt-1">
                    {isRtl ? selectedService.titleAr : selectedService.titleEn}
                  </h3>
                </div>

                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-10 text-center space-y-4"
                  >
                    <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900 rounded-full flex items-center justify-center mx-auto text-2xl font-black">
                      ✓
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xl font-bold text-[#0B1B3B] dark:text-white">
                        {isRtl ? "تم إرسال طلبكم بنجاح!" : "Request Sent Successfully!"}
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
                        {isRtl 
                          ? "شكراً لاهتمامكم. سنقوم بالرد والتواصل معكم في أقرب وقت لتنسيق تفاصيل الخدمة." 
                          : "Thank you for your interest. We will review your request and get back to you shortly."}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleRequestServiceSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#0B1B3B] dark:text-slate-200 block">
                        {isRtl ? "الاسم الكامل *" : "Full Name *"}
                      </label>
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder={isRtl ? "مثال: أستاذ روبير رأفت" : "e.g., Robert Raafat"}
                        className="w-full bg-[#F8F9FB] dark:bg-[#071126] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C69C4D] text-[#0B1B3B] dark:text-white transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#0B1B3B] dark:text-slate-200 block">
                        {isRtl ? "رقم الهاتف / الواتساب *" : "Phone / WhatsApp Number *"}
                      </label>
                      <input
                        type="tel"
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder={isRtl ? "مثال: 01208538580" : "e.g., +20 1208538580"}
                        className="w-full bg-[#F8F9FB] dark:bg-[#071126] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C69C4D] text-[#0B1B3B] dark:text-white transition-colors tabular-nums"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#0B1B3B] dark:text-slate-200 block">
                        {isRtl ? "ملاحظات أو تفاصيل إضافية" : "Additional details / Notes"}
                      </label>
                      <textarea
                        rows={3}
                        value={clientNotes}
                        onChange={(e) => setClientNotes(e.target.value)}
                        placeholder={isRtl ? "اكتب هنا أي تفاصيل أو متطلبات خاصة بشركتك..." : "Write any details or custom requirements here..."}
                        className="w-full bg-[#F8F9FB] dark:bg-[#071126] border border-[#E2E6EE] dark:border-[#1E2F52] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C69C4D] text-[#0B1B3B] dark:text-white transition-colors resize-none"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-3">
                      <button
                        type="submit"
                        className="flex-1 bg-[#0B1B3B] hover:bg-[#132A54] text-white border border-[#C69C4D]/35 font-bold py-3 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Send className={cn("w-4 h-4 text-[#DFB86B]", isRtl && "rotate-180")} />
                        <span>{isRtl ? "إرسال طلب الحجز" : "Send Request"}</span>
                      </button>

                      <a
                        href={`https://wa.me/201208538580?text=${encodeURIComponent(
                          isRtl 
                            ? `مرحباً، أود حجز خدمة "${selectedService.titleAr}" باسم: ${clientName || 'غير محدد'} وهاتف: ${clientPhone || 'غير محدد'}. ${clientNotes ? `ملاحظات: ${clientNotes}` : ''}`
                            : `Hello, I would like to book "${selectedService.titleEn}" service for: ${clientName || 'N/A'} and phone: ${clientPhone || 'N/A'}. ${clientNotes ? `Details: ${clientNotes}` : ''}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#1FA855] hover:bg-[#198E47] text-white font-bold py-3 px-5 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer no-underline"
                      >
                        <Phone className="w-4 h-4" />
                        <span>{isRtl ? "واتساب مباشر" : "Direct WhatsApp"}</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
