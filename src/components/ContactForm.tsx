import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SERVICES } from '../constants';

export default function ContactForm() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneError(null);

    // Validate phone number: 10 to 15 digits, allowing leading +
    const cleanPhone = formData.phone.replace(/[\s()\-]/g, '');
    const phoneRegex = /^\+?[0-9]{10,15}$/;
    
    if (!phoneRegex.test(cleanPhone)) {
      setPhoneError(
        isRtl 
          ? 'يرجى إدخال رقم هاتف صحيح (من 10 إلى 15 رقماً بدون رموز أو مسافات)' 
          : 'Please enter a valid phone number (10 to 15 digits without spaces or symbols)'
      );
      return;
    }

    setStatus('loading');

    try {
      // Simulate backend processing for a static build
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus('success');
      setFormData({ name: '', phone: '', service: '' });
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="w-full">
      {status === 'success' ? (
        <div className="text-center py-12 space-y-4" aria-live="polite">
          <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-200 dark:border-emerald-900">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h3 className="text-2xl font-black text-[#0B1B3B] dark:text-white">{t('contact_form.success_title')}</h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm">{t('contact_form.success_desc')}</p>
          <button 
            onClick={() => setStatus('idle')}
            className="text-[#9F7A32] dark:text-[#DFB86B] font-bold hover:underline transition-all cursor-pointer"
          >
            {t('contact_form.send_another')}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-bold text-[#0B1B3B] dark:text-slate-200 block">
              {t('contact_form.fullname')}
            </label>
            <input
              type="text"
              id="name"
              required
              className="w-full px-4 py-3 rounded-xl border border-[#E2E6EE] dark:border-[#1E2F52] bg-[#F8F9FB] dark:bg-[#071126] text-[#0B1B3B] dark:text-white focus:ring-2 focus:ring-[#C69C4D]/25 focus:border-[#C69C4D] outline-none transition-all text-sm font-medium"
              placeholder={t('contact_form.name_placeholder')}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-bold text-[#0B1B3B] dark:text-slate-200 block">
              {t('contact_form.phone')}
            </label>
            <input
              type="tel"
              id="phone"
              required
              aria-invalid={!!phoneError}
              aria-describedby={phoneError ? "phone-error" : undefined}
              className={`w-full px-4 py-3 rounded-xl border bg-[#F8F9FB] dark:bg-[#071126] text-[#0B1B3B] dark:text-white ${
                phoneError 
                  ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' 
                  : 'border-[#E2E6EE] dark:border-[#1E2F52] focus:ring-[#C69C4D]/25 focus:border-[#C69C4D]'
              } focus:ring-2 outline-none transition-all text-sm font-medium tabular-nums`}
              placeholder={t('contact_form.phone_placeholder')}
              value={formData.phone}
              onChange={(e) => {
                setFormData({ ...formData, phone: e.target.value });
                if (phoneError) setPhoneError(null);
              }}
            />
            {phoneError && (
              <p id="phone-error" className="text-xs text-red-600 dark:text-red-400 font-bold flex items-center gap-1.5 mt-1" role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{phoneError}</span>
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="service" className="text-sm font-bold text-[#0B1B3B] dark:text-slate-200 block">
              {t('contact_form.required_service')}
            </label>
            <select
              id="service"
              required
              className="w-full px-4 py-3 rounded-xl border border-[#E2E6EE] dark:border-[#1E2F52] bg-[#F8F9FB] dark:bg-[#071126] text-[#0B1B3B] dark:text-white focus:ring-2 focus:ring-[#C69C4D]/25 focus:border-[#C69C4D] outline-none transition-all text-sm font-medium"
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            >
              <option value="">{t('contact_form.select_service')}</option>
              {SERVICES.map((s) => (
                <option key={s.id} value={s.title}>{t(s.title)}</option>
              ))}
              <option value="other">{t('contact_form.other')}</option>
            </select>
          </div>

          {status === 'error' && (
            <div className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm bg-red-50 dark:bg-red-950/30 p-3 rounded-xl border border-red-200 dark:border-red-900" role="alert" aria-live="assertive">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{t('contact_form.error_msg')}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-[#0B1B3B] hover:bg-[#132A54] text-white border border-[#C69C4D]/35 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5 transition-colors disabled:opacity-70 cursor-pointer shadow-sm"
          >
            {status === 'loading' ? t('contact_form.sending') : (
              <>
                <span>{t('contact_form.submit')}</span>
                <Send className={`w-4 h-4 text-[#DFB86B] ${isRtl ? 'rotate-180' : ''}`} />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
