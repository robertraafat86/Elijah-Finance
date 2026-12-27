import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LOGO_URL } from '../constants';
import { cn } from '../lib/utils';

export default function Footer() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <footer className="bg-[#0B1B3B] text-slate-300 py-20 mt-auto no-print relative overflow-hidden">
      {/* Top Metallic Gold Accent Rule */}
      <div className="absolute top-0 left-0 right-0 h-[2px] gold-gradient" />

      <div className="container mx-auto px-6 relative z-10">
        {/* WhatsApp Consultation Call-To-Action Banner */}
        <div className="mb-16 bg-[#10244D]/80 border border-[#C69C4D]/30 rounded-2xl p-7 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.4)]">
          <div className={cn("flex-1 space-y-3", isRtl ? "text-center lg:text-right" : "text-center lg:text-left")}>
            <p className="text-xs font-bold text-[#DFB86B] tracking-wide">
              {isRtl ? "طلب الاستشارات المحاسبية والمالية" : "Accounting & Financial Consultations"}
            </p>
            <p className="text-base md:text-lg leading-relaxed text-white font-semibold max-w-3xl">
              {isRtl ? (
                "لطلب الاستشارات المحاسبية والمالية، تواصل معنا عبر واتساب، ويسعدنا تقديم الدعم والحلول المهنية التي تناسب احتياجات أعمالكم."
              ) : (
                "To request accounting and financial consultations, contact us via WhatsApp, and we are pleased to provide professional support and solutions tailored to your business needs."
              )}
            </p>
          </div>

          <a
            href={`https://wa.me/201208538580?text=${encodeURIComponent(isRtl ? "مرحباً بك في منظومة \"إيليجا للخدمات المالية والمحاسبية\" 📊\n\nأريد الاستفسار عن كفاءة الخدمات والحلول المحاسبية المتاحة." : "Hello \"Elijah Financial & Accounting Services\" 📊\n\nI would like to inquire about your professional financial and accounting services.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-[#1FA855] hover:bg-[#198E47] text-white px-7 py-3.5 rounded-xl font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-2.5 shadow-lg group text-center w-full sm:w-auto whitespace-nowrap"
          >
            <span className="text-sm">{isRtl ? "تواصل الآن عبر واتساب" : "Contact us on WhatsApp"}</span>
            {isRtl ? (
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform shrink-0" />
            ) : (
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
            )}
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          <div className="col-span-1 lg:col-span-2 space-y-6">
            <div className="inline-flex items-center p-3 rounded-xl bg-white/[0.06] border border-[#C69C4D]/25">
              <img 
                src={LOGO_URL} 
                alt={isRtl ? "شعار منظومة إيليجا للخدمات المالية والمحاسبية" : "Elijah Financial & Accounting Services Logo"} 
                className="h-12 w-auto object-contain" 
                loading="lazy" 
                referrerPolicy="no-referrer" 
              />
            </div>
            <p className="text-sm md:text-base leading-relaxed max-w-md text-slate-300 font-medium">
              {t('home.hero_subtitle')}
            </p>
          </div>

          <div className="space-y-5">
            <h4 className="text-[#DFB86B] font-bold text-base pb-2 border-b border-white/10">
              {t('common.contact_info', 'معلومات التواصل')}
            </h4>
            <div className="space-y-3.5 text-sm font-medium text-slate-200">
              <p className="flex flex-col gap-1">
                <span className="text-white font-bold text-sm">محاسب / روبير رأفت</span>
                <span className="text-slate-300 tabular-nums">{t('footer.whatsapp')}</span>
              </p>
              <p className="text-slate-300 break-words">{t('footer.email')}</p>
              <p className="text-slate-300">{t('footer.address')}</p>
            </div>
          </div>

          <div className="space-y-5">
            <h4 className="text-[#DFB86B] font-bold text-base pb-2 border-b border-white/10">
              {t('common.quick_links', 'روابط سريعة')}
            </h4>
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-300">
              <Link to="/" className="hover:text-[#DFB86B] transition-colors w-fit">{t('nav.home')}</Link>
              <Link to="/about" className="hover:text-[#DFB86B] transition-colors w-fit">{t('nav.about')}</Link>
              <Link to="/accounting-portal" className="hover:text-[#DFB86B] transition-colors w-fit">{t('nav.portal')}</Link>
              <Link to="/contact" className="hover:text-[#DFB86B] transition-colors w-fit">{t('nav.contact')}</Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-5">
          <div className={cn(isRtl ? "text-center md:text-right" : "text-center md:text-left")}>
            <p className="text-slate-300 text-xs font-medium mb-1">{t('footer.designed_by')}</p>
            <p className="text-white font-bold text-sm">{t('footer.author')}</p>
          </div>
          <div className={cn("space-y-1", isRtl ? "text-center md:text-left" : "text-center md:text-right")}>
            <p className="text-slate-200 text-xs font-semibold tracking-wide" dir="ltr">
              © ELIJAH Financial, Accounting & Digital Solutions. All Rights Reserved.
            </p>
            <p className="text-slate-300/80 text-[11px] font-medium tabular-nums">
              {t('footer.all_rights_reserved')} • {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
