import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { cn } from '../lib/utils';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className={cn(
        "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer",
        "bg-[#F4F6FA] dark:bg-[#132A54] border border-[#E2E6EE] dark:border-[#243963] text-[#0B1B3B] dark:text-[#DFB86B] hover:border-[#C69C4D] hover:bg-[#C69C4D]/10 active:scale-95",
        i18n.language === 'en' ? "flex-row-reverse" : "flex-row"
      )}
      title={i18n.language === 'ar' ? 'English' : 'العربية'}
      aria-label={i18n.language === 'ar' ? 'English' : 'العربية'}
    >
      <Globe className="w-3.5 h-3.5 text-[#9F7A32] dark:text-[#DFB86B]" />
      <span className="tracking-tight">
        {i18n.language === 'ar' ? 'EN' : 'AR'}
      </span>
    </button>
  );
}
