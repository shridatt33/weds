import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { WeddingPhoto } from '../data/photos';

interface LightboxProps {
  photos: WeddingPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  const isOpen = activeIndex !== null;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activePhoto && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-between bg-[#210f17]/94 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          {/* Top toolbar */}
          <div
            className="flex w-full max-w-6xl items-center justify-between text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-gold-champagne/40 bg-white/10 px-3 py-1 text-xs font-medium tracking-widest text-gold-pale">
                {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
              <span className="hidden font-serif text-base italic text-blush-100 sm:inline">
                {activePhoto.title}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:border-gold-champagne hover:bg-rose-silk/80"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main image stage */}
          <div
            className="relative flex w-full max-w-6xl flex-1 items-center justify-center overflow-hidden py-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
              aria-label="Previous photo"
              className="absolute left-1 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-gold-champagne/40 bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 sm:left-4 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-full flex-col items-center"
              >
                <img
                  src={activePhoto.full}
                  alt={activePhoto.title}
                  className="max-h-[68vh] w-auto max-w-[90vw] rounded-2xl border border-gold-champagne/40 object-contain shadow-2xl sm:max-h-[72vh]"
                />
                <figcaption className="mt-3 max-w-xl text-center">
                  <p className="font-serif text-xl font-medium text-gold-pale">
                    {activePhoto.title}
                  </p>
                  <p className="mt-0.5 font-serif text-sm italic text-blush-100/85 sm:text-base">
                    {activePhoto.caption}
                  </p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % photos.length)}
              aria-label="Next photo"
              className="absolute right-1 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-gold-champagne/40 bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 sm:right-4 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Bottom thumbnail strip */}
          <div
            className="flex w-full max-w-4xl items-center justify-start gap-2 overflow-x-auto pb-1 sm:justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {photos.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onNavigate(idx)}
                aria-label={`View photo ${p.title}`}
                className={`relative h-12 w-10 shrink-0 overflow-hidden rounded-lg border transition sm:h-14 sm:w-11 ${
                  idx === activeIndex
                    ? 'scale-105 border-gold-champagne ring-2 ring-gold-champagne/60'
                    : 'border-white/20 opacity-55 hover:opacity-90'
                }`}
              >
                <img
                  src={p.thumb}
                  alt={p.title}
                  className="h-full w-full object-cover object-top"
                />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
