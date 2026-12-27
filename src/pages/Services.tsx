import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SERVICES } from '../constants';
import { CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Services() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <div className={cn("flex flex-col", isRtl ? "text-right" : "text-left")}>
      {/* Header */}
      <section className="bg-[#0B1B3B] py-16 lg:py-20 text-white relative overflow-hidden">
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] gold-gradient" />
        <div className="container mx-auto px-6">
          <div className="max-w-3xl space-y-5">
            <div className="gold-divider" />
            <h1 className="text-[1.7rem] sm:text-[2rem] md:text-[2.45rem] font-extrabold leading-tight text-white">
              خدماتنا المحاسبية
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              نقدم مجموعة متكاملة من الخدمات المحاسبية تشمل مسك الدفاتر، إعداد القوائم المالية، المراجعة الداخلية، والخدمات الضريبية، لمساعدتك في إدارة أعمالك بكفاءة.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding bg-[#F8F9FB] dark:bg-[#071126]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={cn(
                  "flex flex-col lg:flex-row gap-10 p-7 md:p-11 rounded-2xl bg-white dark:bg-[#0D1B36] border border-[#E2E6EE] dark:border-[#1E2F52] shadow-[0_4px_24px_-8px_rgba(11,27,59,0.08)] hover:border-[#C69C4D]/50 transition-colors",
                  index % 2 !== 0 && "lg:flex-row-reverse"
                )}
              >
                <div className={cn(
                  "lg:w-1/3 flex flex-col items-center lg:items-start text-center",
                  isRtl ? "lg:text-right" : "lg:text-left"
                )}>
                  <div className="w-16 h-16 bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/30 rounded-2xl flex items-center justify-center mb-6">
                    {service.icon}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black text-[#0B1B3B] dark:text-white mb-4">
                    {t(service.title)}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm md:text-base">
                    {t(service.description)}
                  </p>
                </div>

                <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-5">
                    <h3 className="text-lg font-extrabold text-[#0B1B3B] dark:text-white pb-2 border-b border-[#E2E6EE] dark:border-[#1E2F52]">
                      ماذا تشمل الخدمة؟
                    </h3>
                    <ul className="space-y-3.5">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-200 text-sm font-medium">
                          <CheckCircle2 className="w-5 h-5 text-[#9F7A32] dark:text-[#DFB86B] shrink-0 mt-0.5" />
                          <span>{t(feature)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-[#0B1B3B] border border-[#C69C4D]/30 p-8 rounded-2xl flex flex-col justify-center items-center text-center space-y-5 text-white">
                    <h4 className="text-lg font-extrabold">هل هذه الخدمة مناسبة لك؟</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      تواصل معنا الآن للحصول على استشارة مجانية وعرض سعر مخصص.
                    </p>
                    <Link
                      to="/contact"
                      className="bg-[#C69C4D] hover:bg-[#DFB86B] text-[#0B1B3B] px-7 py-3 rounded-xl font-black text-sm transition-colors flex items-center gap-2 shadow-sm"
                    >
                      <span>اطلب عرض سعر</span>
                      {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
