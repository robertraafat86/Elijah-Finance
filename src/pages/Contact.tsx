import React from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { cn } from '../lib/utils';

export default function Contact() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  
  const phoneNumber = '201208538580';
  const appLogo = 'https://lh3.googleusercontent.com/d/1WlIcRYhnRU8PeT4VN615H0ZOBEMdOKcs';
  const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://ais-pre-ah2i5eyc7kw6ilruxwp6dd-51421988619.europe-west2.run.app';

  const getArabicMessage = () => {
    return `مرحباً بك في منظومة "إيليجا للخدمات المالية والمحاسبية" 📊\n\nأريد الاستفسار عن كفاءة الخدمات والحلول المحاسبية المتاحة.\n\n🔗 رابط المنظومة: ${siteUrl}\n🖼️ شعار المنظومة: ${appLogo}\n\n✨ نسعى دوماً لتقديم أفضل مستويات الدقة والشفافية المحاسبية الذكية!`;
  };

  const getEnglishMessage = () => {
    return `Hello "Elijah Financial & Accounting Services" 📊\n\nI would like to inquire about your professional financial and accounting services.\n\n🔗 System Link: ${siteUrl}\n🖼️ App Logo: ${appLogo}\n\n✨ Always dedicated to delivering the highest level of precision and smart accounting transparency!`;
  };

  const messageText = isRtl ? getArabicMessage() : getEnglishMessage();
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageText)}`;

  return (
    <div className={cn("flex flex-col", isRtl ? "text-right" : "text-left")}>
      {/* Header */}
      <section className="bg-[#0B1B3B] py-16 lg:py-20 text-white relative overflow-hidden">
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] gold-gradient" />
        <div className="container mx-auto px-6">
          <div className="max-w-3xl space-y-5">
            <div className="gold-divider" />
            <h1 className="text-[1.7rem] sm:text-[2rem] md:text-[2.45rem] font-extrabold leading-tight text-white">
              {t('contact.title')}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {t('contact.subtitle')}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F8F9FB] dark:bg-[#071126]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="space-y-3">
                <h2 className="text-2xl md:text-3xl font-black text-[#0B1B3B] dark:text-white tracking-tight">
                  {t('contact.direct_info')}
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base">
                  {t('contact.direct_desc')}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="clean-card flex items-center gap-5 group hover:border-[#C69C4D]/60 transition-colors">
                  <div className="w-12 h-12 shrink-0 bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/25 rounded-xl flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-[#0B1B3B] dark:text-white text-sm">{t('contact.whatsapp_label')}</h4>
                    <a 
                      href="https://wa.me/201208538580" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-slate-600 dark:text-slate-300 text-sm hover:text-[#9F7A32] dark:hover:text-[#DFB86B] transition-colors tabular-nums"
                    >
                      01208538580
                    </a>
                  </div>
                </div>

                <div className="clean-card flex items-center gap-5 group hover:border-[#C69C4D]/60 transition-colors">
                  <div className="w-12 h-12 shrink-0 bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/25 rounded-xl flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-[#0B1B3B] dark:text-white text-sm">{t('contact.email_label')}</h4>
                    <a 
                      href="mailto:robert.raafat.86@gmail.com" 
                      className="text-slate-600 dark:text-slate-300 text-sm hover:text-[#9F7A32] dark:hover:text-[#DFB86B] transition-colors break-words"
                    >
                      robert.raafat.86@gmail.com
                    </a>
                  </div>
                </div>

                <div className="clean-card flex items-center gap-5 group hover:border-[#C69C4D]/60 transition-colors">
                  <div className="w-12 h-12 shrink-0 bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/25 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-[#0B1B3B] dark:text-white text-sm">{t('contact.location_label')}</h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">{t('contact.location_value')}</p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-[#0B1B3B] border border-[#C69C4D]/35 rounded-2xl text-white space-y-5 text-center shadow-[0_20px_45px_-20px_rgba(11,27,59,0.45)]">
                <h3 className="text-xl font-extrabold">{t('contact.quick_chat_title')}</h3>
                <p className="text-slate-300 text-sm leading-relaxed max-w-md mx-auto">
                  {t('contact.quick_chat_desc')}
                </p>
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

            {/* Form */}
            <div className="clean-card p-8 md:p-11">
              <div className="mb-8 space-y-2 pb-5 border-b border-[#E2E6EE] dark:border-[#1E2F52]">
                <h3 className="text-2xl font-black text-[#0B1B3B] dark:text-white">
                  {t('contact.send_us_message')}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{t('contact.form_desc')}</p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 bg-[#E2E6EE] dark:bg-[#0D1B36] relative overflow-hidden border-t border-[#E2E6EE] dark:border-[#1E2F52]">
        <div className="absolute inset-0 flex items-center justify-center text-slate-500 font-bold">
          {t('contact.map_placeholder')}
        </div>
        <iframe 
          title={t('contact.location_label')}
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110502.60385045057!2d31.18842328671875!3d30.05948380000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583fa60b21beeb%3A0x79dfb29651159395!2sCairo%2C%20Cairo%20Governorate!5e0!3m2!1sen!2seg!4v1711654321000!5m2!1sen!2seg" 
          width="100%" 
          height="100%" 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="border-0 grayscale opacity-70 dark:opacity-50 relative z-10"
        />
      </section>
    </div>
  );
}
