import React, { useState } from 'react';
import { cn } from '../lib/utils';

interface SectionImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export default function SectionImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className,
  priority = false,
}: SectionImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={cn('overflow-hidden rounded-2xl border border-[#E2E6EE] dark:border-[#1E2F52] bg-white dark:bg-[#0D1B36] shadow-[0_12px_32px_-12px_rgba(11,27,59,0.14)]', className)}>
      <div className={cn('relative w-full overflow-hidden bg-[#0B1B3B]', aspectClass)}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B1B3B] to-[#132A54]">
            <div className="w-12 h-0.5 bg-[#C69C4D] mb-3 rounded-full" />
            <span className="text-sm font-bold text-[#DFB86B] max-w-xs">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="px-4 py-3 text-xs font-medium text-slate-600 dark:text-slate-300 border-t border-[#E2E6EE] dark:border-[#1E2F52]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
