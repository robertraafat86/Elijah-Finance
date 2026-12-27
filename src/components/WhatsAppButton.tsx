import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';

export default function WhatsAppButton() {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  
  const phoneNumber = '201208538580'; // Consistent Egyptian standard number
  const appLogo = 'https://lh3.googleusercontent.com/d/1WlIcRYhnRU8PeT4VN615H0ZOBEMdOKcs'; // Real Google Drive hosted app icon
  const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://ais-pre-ah2i5eyc7kw6ilruxwp6dd-51421988619.europe-west2.run.app';

  // Custom premium formatted WhatsApp message showing logo, site URL, and name
  const getArabicMessage = () => {
    return `مرحباً بك في منظومة "إيليجا للخدمات المالية والمحاسبية" 📊\n\nأريد الاستفسار عن كفاءة الخدمات والحلول المحاسبية المتاحة.\n\n🔗 رابط المنظومة: ${siteUrl}\n🖼️ شعار المنظومة: ${appLogo}\n\n✨ نسعى دوماً لتقديم أفضل مستويات الدقة والشفافية المحاسبية الذكية!`;
  };

  const getEnglishMessage = () => {
    return `Hello "Elijah Financial & Accounting Services" 📊\n\nI would like to inquire about your professional financial and accounting services.\n\n🔗 System Link: ${siteUrl}\n🖼️ App Logo: ${appLogo}\n\n✨ Always dedicated to delivering the highest level of precision and smart accounting transparency!`;
  };

  const messageText = isRtl ? getArabicMessage() : getEnglishMessage();
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageText)}`;

  const [hovered, setHovered] = useState(false);

  return (
    <div 
      className={cn(
        "fixed bottom-5 z-[999] flex items-center gap-3 transition-all duration-200 no-print",
        isRtl ? "left-5" : "right-5"
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Tooltip label */}
      <div
        className={cn(
          "bg-[#0B1B3B] text-white px-4 py-2 rounded-xl border border-[#C69C4D]/35 text-xs font-bold shadow-lg transition-all duration-200 scale-95 opacity-0 pointer-events-none whitespace-nowrap",
          hovered && "scale-100 opacity-100 pointer-events-auto",
          isRtl ? "order-2" : "order-1"
        )}
      >
        {isRtl ? "تواصل معنا مباشرة عبر واتساب" : "Chat with us live via WhatsApp"}
      </div>

      {/* Floating Interactive Trigger */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isRtl ? "تواصل معنا عبر واتساب" : "Contact us on WhatsApp"}
        className={cn(
          "w-13 h-13 bg-[#1FA855] hover:bg-[#198E47] text-white rounded-full shadow-[0_10px_28px_-6px_rgba(31,168,85,0.5)] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:scale-95 group relative ring-2 ring-white/80 dark:ring-[#0B1B3B] cursor-pointer",
          isRtl ? "order-1" : "order-2"
        )}
      >
        <MessageCircle className="w-6 h-6 transition-transform duration-200 group-hover:scale-105" />
      </a>
    </div>
  );
}

