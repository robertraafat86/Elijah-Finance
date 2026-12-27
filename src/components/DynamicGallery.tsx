import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ZoomIn, X, ImageIcon, Loader2 } from 'lucide-react';
import { fetchDriveImages, DriveFile } from '../services/driveService';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';

interface DynamicGalleryProps {
  tag: string | string[];
  className?: string;
}

export default function DynamicGallery({ tag, className }: DynamicGalleryProps) {
  const [images, setImages] = useState<DriveFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [zoomedImage, setZoomedImage] = useState<{ src: string; alt: string } | null>(null);
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const tagKey = useMemo(() => (Array.isArray(tag) ? tag.join('|') : tag), [tag]);

  useEffect(() => {
    let active = true;
    async function loadImages() {
      setLoading(true);
      const matched = await fetchDriveImages(tag);
      if (active) {
        setImages(matched);
        setLoading(false);
      }
    }
    loadImages();
    return () => {
      active = false;
    };
  }, [tagKey]);

  useEffect(() => {
    if (!zoomedImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedImage(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomedImage]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-10 bg-[#F8F9FB] dark:bg-[#071126] rounded-2xl border border-dashed border-[#D7DCE6] dark:border-[#243963]">
        <Loader2 className="w-7 h-7 text-[#C69C4D] animate-spin mb-3" />
        <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">
          {isRtl ? 'جاري تحميل الصور...' : 'Loading illustrations...'}
        </p>
      </div>
    );
  }

  if (images.length === 0) {
    return null;
  }

  const isGeneral = tagKey === 'general';

  return (
    <div className={cn("space-y-6", className)}>
      {isGeneral && (
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-[#0B1B3B] dark:bg-[#132A54] rounded-xl text-[#DFB86B] border border-[#C69C4D]/25">
            <ImageIcon className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-extrabold text-[#0B1B3B] dark:text-white">
            {isRtl ? 'معرض الصور والحلول المتخصصة' : 'Specialized Visual Gallery'}
          </h3>
        </div>
      )}

      <div
        className={cn(
          "grid gap-5",
          images.length === 1
            ? "grid-cols-1 max-w-2xl mx-auto"
            : images.length === 2
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        )}
      >
        {images.map((img) => {
          const title = isRtl ? img.titleAr : img.titleEn;
          const isFailed = Boolean(failedIds[img.id]);

          return (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative bg-white dark:bg-[#0D1B36] p-3 rounded-2xl border border-[#E2E6EE] dark:border-[#1E2F52] hover:border-[#C69C4D]/60 transition-all duration-200 cursor-pointer shadow-sm"
              onClick={() => {
                if (!isFailed) setZoomedImage({ src: img.localUrl, alt: title });
              }}
            >
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#0B1B3B]">
                {!isFailed ? (
                  <>
                    <img
                      src={img.localUrl}
                      alt={title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setFailedIds((prev) => ({ ...prev, [img.id]: true }))}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#0B1B3B]/0 group-hover:bg-[#0B1B3B]/35 transition-colors flex items-center justify-center">
                      <ZoomIn className="w-7 h-7 text-[#DFB86B] opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#0B1B3B] to-[#132A54]">
                    <ImageIcon className="w-7 h-7 text-[#DFB86B]/70 mb-2" />
                    <span className="text-xs font-bold text-[#DFB86B]">{title}</span>
                  </div>
                )}
              </div>
              <div className={cn("mt-3 px-1", isRtl ? "text-right" : "text-left")}>
                <p className="text-xs font-bold text-[#0B1B3B] dark:text-slate-200 leading-snug line-clamp-2">
                  {title}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center p-4 md:p-10 cursor-zoom-out gap-4"
            onClick={() => setZoomedImage(null)}
          >
            <button
              type="button"
              className="absolute top-5 right-5 text-white bg-white/10 hover:bg-[#C69C4D] hover:text-[#0B1B3B] p-2.5 rounded-full transition-colors z-10 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                setZoomedImage(null);
              }}
              aria-label={isRtl ? 'إغلاق الصورة' : 'Close image'}
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={zoomedImage.src}
              alt={zoomedImage.alt}
              className="max-w-full max-h-[80vh] object-contain shadow-2xl rounded-xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="text-sm font-semibold text-slate-200 text-center max-w-xl">
              {zoomedImage.alt}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
