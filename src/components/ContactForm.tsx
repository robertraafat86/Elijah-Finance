import React, { useState, useRef } from 'react';
import { Send, AlertCircle, MessageSquare, ExternalLink, RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SERVICES } from '../constants';
import { useToast } from './ToastProvider';

const WHATSAPP_NUMBER = '201208538580';

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  details: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  details?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  email: '',
  service: '',
  details: '',
};

export default function ContactForm() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const { showToast } = useToast();

  const [status, setStatus] = useState<'idle' | 'ready' | 'popup_blocked'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string>('');
  const [formData, setFormData] = useState<FormState>(INITIAL_FORM);
  const lastSubmitRef = useRef<number>(0);

  const resolveServiceLabel = (serviceValue: string): string => {
    if (!serviceValue) return '';
    if (serviceValue === 'other') return t('contact_form.other');
    const matched = SERVICES.find((s) => s.title === serviceValue || s.id === serviceValue);
    return matched ? t(matched.title) : serviceValue;
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = formData.name.trim();
    const cleanPhone = formData.phone.replace(/[\s()\-]/g, '');
    const trimmedEmail = formData.email.trim();
    const trimmedDetails = formData.details.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = isRtl
        ? 'يرجى إدخال اسمك الكامل (حرفان على الأقل).'
        : 'Please enter your full name (at least 2 characters).';
    }

    const phoneRegex = /^\+?[0-9]{10,15}$/;
    if (!phoneRegex.test(cleanPhone)) {
      nextErrors.phone = isRtl
        ? 'يرجى إدخال رقم هاتف صحيح (من 10 إلى 15 رقماً بدون رموز أو مسافات).'
        : 'Please enter a valid phone number (10 to 15 digits without spaces or symbols).';
    }

    if (trimmedEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmedEmail)) {
        nextErrors.email = isRtl
          ? 'يرجى إدخال بريد إلكتروني صحيح أو ترك الحقل فارغاً.'
          : 'Please enter a valid email address or leave this field empty.';
      }
    }

    if (!formData.service) {
      nextErrors.service = isRtl
        ? 'يرجى اختيار الخدمة المطلوبة.'
        : 'Please select the requested service.';
    }

    if (trimmedDetails.length < 5) {
      nextErrors.details = isRtl
        ? 'يرجى كتابة تفاصيل مختصرة عن طلبك (5 أحرف على الأقل).'
        : 'Please provide brief details about your request (at least 5 characters).';
    }

    return nextErrors;
  };

  const buildWhatsAppUrl = (): string => {
    const timestamp = new Date().toLocaleString(isRtl ? 'ar-EG' : 'en-GB', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
    const serviceLabel = resolveServiceLabel(formData.service);
    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedDetails = formData.details.trim();

    const lines = isRtl
      ? [
          'مرحباً إيليجا للخدمات المالية والمحاسبية، أرغب في التواصل بخصوص طلب جديد:',
          '',
          `الاسم: ${trimmedName}`,
          `رقم الهاتف: ${trimmedPhone}`,
          ...(trimmedEmail ? [`البريد الإلكتروني: ${trimmedEmail}`] : []),
          `الخدمة المطلوبة: ${serviceLabel}`,
          `تفاصيل الطلب: ${trimmedDetails}`,
          `تاريخ ووقت الطلب: ${timestamp}`,
        ]
      : [
          'Hello ELIJAH Financial & Accounting Services, I would like to submit a new inquiry:',
          '',
          `Client Name: ${trimmedName}`,
          `Phone Number: ${trimmedPhone}`,
          ...(trimmedEmail ? [`Email: ${trimmedEmail}`] : []),
          `Requested Service: ${serviceLabel}`,
          `Request Details: ${trimmedDetails}`,
          `Date & Time: ${timestamp}`,
        ];

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent rapid repeated submissions
    const now = Date.now();
    if (isSubmitting || now - lastSubmitRef.current < 1500) {
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      showToast(
        isRtl
          ? 'يرجى مراجعة الحقول المطلوبة قبل فتح واتساب.'
          : 'Please check the required fields before opening WhatsApp.',
        'warning'
      );
      return;
    }

    lastSubmitRef.current = now;
    setIsSubmitting(true);

    const whatsappUrl = buildWhatsAppUrl();
    setPreparedUrl(whatsappUrl);

    try {
      const openedWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (openedWindow) {
        setStatus('ready');
        showToast(
          isRtl
            ? 'تم فتح واتساب برسالة جاهزة — يرجى الضغط على «إرسال» داخل التطبيق لإكمال طلبك.'
            : 'WhatsApp opened with a draft message — press Send inside WhatsApp to complete your inquiry.',
          'info',
          6500
        );
      } else {
        setStatus('popup_blocked');
        showToast(
          isRtl
            ? 'تعذر فتح واتساب تلقائياً (ربما قام المتصفح بحظر النافذة). اضغط على زر «فتح واتساب الآن» بالأسفل.'
            : 'Could not open WhatsApp automatically (popup may be blocked). Click "Open WhatsApp Now" below.',
          'warning',
          7000
        );
      }
    } catch {
      setStatus('popup_blocked');
      showToast(
        isRtl
          ? 'تعذر فتح واتساب تلقائياً. يرجى استخدام زر الفتح المباشر بالأسفل.'
          : 'Could not open WhatsApp automatically. Please use the direct link button below.',
        'error',
        7000
      );
    } finally {
      window.setTimeout(() => setIsSubmitting(false), 1200);
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setPreparedUrl('');
    setErrors({});
    setFormData(INITIAL_FORM);
  };

  const inputBaseClass =
    'w-full px-4 py-3 rounded-xl border bg-[#F8F9FB] dark:bg-[#071126] text-[#0B1B3B] dark:text-white focus:ring-2 outline-none transition-all text-sm font-medium';

  if (status === 'ready' || status === 'popup_blocked') {
    const isBlocked = status === 'popup_blocked';
    return (
      <div className="py-6 space-y-5 text-center" aria-live="polite">
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto border ${
            isBlocked
              ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900'
              : 'bg-[#25D366]/10 text-[#128C7E] dark:text-[#25D366] border-[#25D366]/30'
          }`}
        >
          {isBlocked ? <AlertCircle className="w-8 h-8" /> : <MessageSquare className="w-8 h-8" />}
        </div>

        <div className="space-y-2 max-w-md mx-auto">
          <h3 className="text-xl font-black text-[#0B1B3B] dark:text-white">
            {isBlocked
              ? isRtl
                ? 'تعذر فتح واتساب تلقائياً'
                : 'Could Not Open WhatsApp Automatically'
              : isRtl
                ? 'رسالتك جاهزة للإرسال عبر واتساب'
                : 'Your Message Is Ready in WhatsApp'}
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            {isBlocked
              ? isRtl
                ? 'قام المتصفح بمنع فتح النافذة الجديدة تلقائياً. اضغط على الزر أدناه لفتح محادثة واتساب مباشرة برسالتك المجهّزة، ثم اضغط «إرسال» داخل التطبيق.'
                : 'Your browser blocked the new window. Click the button below to open WhatsApp with your prepared message, then press Send inside WhatsApp.'
              : isRtl
                ? 'لم يتم حفظ الطلب أو إرساله بعد. يرجى مراجعة الرسالة داخل محادثة واتساب والضغط على زر «إرسال» لإيصال طلبك إلى فريق إيليجا.'
                : 'Your inquiry has not been saved or sent yet. Please review the drafted message in WhatsApp and press Send to deliver it to our team.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={preparedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-[#0B1B3B] font-black text-sm transition-colors no-underline shadow-sm"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{isRtl ? 'فتح واتساب الآن' : 'Open WhatsApp Now'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#132A54] dark:hover:bg-[#1A366B] text-[#0B1B3B] dark:text-slate-100 font-bold text-sm transition-colors cursor-pointer"
          >
            <span>{isRtl ? 'تعديل البيانات' : 'Edit Details'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-[#9F7A32] dark:text-[#DFB86B] hover:underline font-bold text-sm cursor-pointer bg-transparent border-none"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isRtl ? 'طلب جديد' : 'New Inquiry'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-sm font-bold text-[#0B1B3B] dark:text-slate-200 block">
            {t('contact_form.fullname')} *
          </label>
          <input
            type="text"
            id="name"
            required
            aria-invalid={Boolean(errors.name)}
            className={`${inputBaseClass} ${
              errors.name
                ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                : 'border-[#E2E6EE] dark:border-[#1E2F52] focus:ring-[#C69C4D]/25 focus:border-[#C69C4D]'
            }`}
            placeholder={t('contact_form.name_placeholder')}
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
          />
          {errors.name && (
            <p className="text-xs text-red-600 dark:text-red-400 font-bold flex items-center gap-1.5" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="phone" className="text-sm font-bold text-[#0B1B3B] dark:text-slate-200 block">
              {t('contact_form.phone')} *
            </label>
            <input
              type="tel"
              id="phone"
              required
              aria-invalid={Boolean(errors.phone)}
              className={`${inputBaseClass} tabular-nums ${
                errors.phone
                  ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                  : 'border-[#E2E6EE] dark:border-[#1E2F52] focus:ring-[#C69C4D]/25 focus:border-[#C69C4D]'
              }`}
              placeholder={t('contact_form.phone_placeholder')}
              value={formData.phone}
              onChange={(e) => {
                setFormData({ ...formData, phone: e.target.value });
                if (errors.phone) setErrors({ ...errors, phone: undefined });
              }}
            />
            {errors.phone && (
              <p className="text-xs text-red-600 dark:text-red-400 font-bold flex items-center gap-1.5" role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="text-sm font-bold text-[#0B1B3B] dark:text-slate-200 block">
              {isRtl ? 'البريد الإلكتروني (اختياري)' : 'Email Address (Optional)'}
            </label>
            <input
              type="email"
              id="email"
              aria-invalid={Boolean(errors.email)}
              className={`${inputBaseClass} ${
                errors.email
                  ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                  : 'border-[#E2E6EE] dark:border-[#1E2F52] focus:ring-[#C69C4D]/25 focus:border-[#C69C4D]'
              }`}
              placeholder="name@company.com"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
            />
            {errors.email && (
              <p className="text-xs text-red-600 dark:text-red-400 font-bold flex items-center gap-1.5" role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="service" className="text-sm font-bold text-[#0B1B3B] dark:text-slate-200 block">
            {t('contact_form.required_service')} *
          </label>
          <select
            id="service"
            required
            aria-invalid={Boolean(errors.service)}
            className={`${inputBaseClass} ${
              errors.service
                ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                : 'border-[#E2E6EE] dark:border-[#1E2F52] focus:ring-[#C69C4D]/25 focus:border-[#C69C4D]'
            }`}
            value={formData.service}
            onChange={(e) => {
              setFormData({ ...formData, service: e.target.value });
              if (errors.service) setErrors({ ...errors, service: undefined });
            }}
          >
            <option value="">{t('contact_form.select_service')}</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {t(s.title)}
              </option>
            ))}
            <option value="other">{t('contact_form.other')}</option>
          </select>
          {errors.service && (
            <p className="text-xs text-red-600 dark:text-red-400 font-bold flex items-center gap-1.5" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.service}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="details" className="text-sm font-bold text-[#0B1B3B] dark:text-slate-200 block">
            {isRtl ? 'تفاصيل الطلب *' : 'Request Details *'}
          </label>
          <textarea
            id="details"
            rows={3}
            required
            aria-invalid={Boolean(errors.details)}
            className={`${inputBaseClass} resize-none ${
              errors.details
                ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                : 'border-[#E2E6EE] dark:border-[#1E2F52] focus:ring-[#C69C4D]/25 focus:border-[#C69C4D]'
            }`}
            placeholder={
              isRtl
                ? 'اكتب نبذة مختصرة عن نشاطك أو الخدمة التي تحتاجها...'
                : 'Briefly describe your business or the service you need...'
            }
            value={formData.details}
            onChange={(e) => {
              setFormData({ ...formData, details: e.target.value });
              if (errors.details) setErrors({ ...errors, details: undefined });
            }}
          />
          {errors.details && (
            <p className="text-xs text-red-600 dark:text-red-400 font-bold flex items-center gap-1.5" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.details}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#0B1B3B] hover:bg-[#132A54] text-white border border-[#C69C4D]/35 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5 transition-colors disabled:opacity-60 cursor-pointer shadow-sm"
        >
          <span>
            {isSubmitting
              ? isRtl
                ? 'جاري تجهيز الرسالة...'
                : 'Preparing WhatsApp message...'
              : isRtl
                ? 'تجهيز وإرسال الطلب عبر واتساب'
                : 'Prepare & Send via WhatsApp'}
          </span>
          <Send className={`w-4 h-4 text-[#DFB86B] ${isRtl ? 'rotate-180' : ''}`} />
        </button>

        <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center leading-relaxed">
          {isRtl
            ? 'لا يتم تخزين بياناتك في المتصفح. سيُفتح واتساب برسالة منظمة لتراجعها وتضغط على «إرسال» بنفسك.'
            : 'Your data is never stored in the browser. WhatsApp will open with your formatted message for you to review and press Send.'}
        </p>
      </form>
    </div>
  );
}
