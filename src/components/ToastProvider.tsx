import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType, durationMs?: number) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(1);
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = 'info', durationMs = 4200) => {
      const id = nextId.current++;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      window.setTimeout(() => {
        dismiss(id);
      }, durationMs);
    },
    [dismiss]
  );

  const iconFor = (type: ToastType) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-[#DFB86B] shrink-0" />;
      default:
        return <Info className="w-5 h-5 text-[#DFB86B] shrink-0" />;
    }
  };

  const borderFor = (type: ToastType) => {
    switch (type) {
      case 'success':
        return 'border-emerald-500/45';
      case 'error':
        return 'border-rose-500/45';
      case 'warning':
        return 'border-[#C69C4D]/60';
      default:
        return 'border-[#C69C4D]/45';
    }
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        className={cn(
          'fixed bottom-20 z-[120] flex flex-col gap-2.5 w-[calc(100vw-2rem)] max-w-sm pointer-events-none',
          isRtl ? 'left-4 sm:left-6' : 'right-4 sm:right-6'
        )}
        aria-live="polite"
        aria-atomic="true"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              role={toast.type === 'error' ? 'alert' : 'status'}
              className={cn(
                'pointer-events-auto flex items-start gap-3 px-4 py-3.5 rounded-xl bg-[#0B1B3B] text-white border shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5)]',
                borderFor(toast.type),
                isRtl ? 'text-right' : 'text-left'
              )}
            >
              <div className="mt-0.5">{iconFor(toast.type)}</div>
              <p className="text-xs sm:text-sm font-medium leading-relaxed text-slate-100 flex-1 min-w-0">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                className="p-1 -m-1 text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
                aria-label={isRtl ? 'إغلاق الإشعار' : 'Close notification'}
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return ctx;
}
