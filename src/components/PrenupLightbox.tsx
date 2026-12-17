import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { PRENUP_GALLERY } from '../data/weddingData';

interface PrenupLightboxProps {
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export default function PrenupLightbox({
  activeIndex,
  onClose,
  onChangeIndex
}: PrenupLightboxProps) {
  const total = PRENUP_GALLERY.length;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + total) % total);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, total, onClose, onChangeIndex]);

  if (activeIndex === null) return null;

  const currentPhoto = PRENUP_GALLERY[activeIndex];
  const prevPhoto = () => onChangeIndex((activeIndex - 1 + total) % total);
  const nextPhoto = () => onChangeIndex((activeIndex + 1) % total);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Engagement photoshoot gallery viewer"
    >
      <div
        className="relative max-w-5xl w-full flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={prevPhoto}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/25 flex items-center justify-center transition-colors shadow-lg cursor-pointer"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <img
          src={currentPhoto.src}
          alt={currentPhoto.alt}
          className="max-h-[84vh] max-w-full w-auto mx-auto rounded-lg object-contain shadow-2xl select-none"
        />

        <button
          onClick={nextPhoto}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/25 flex items-center justify-center transition-colors shadow-lg cursor-pointer"
          aria-label="Next photo"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center transition-colors shadow-lg cursor-pointer"
          aria-label="Close photo"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 px-4 py-1.5 rounded-full bg-black/60 text-white text-xs font-sans tracking-wide border border-white/15 whitespace-nowrap">
          <span>{currentPhoto.caption}</span>
          <span className="opacity-50">•</span>
          <span>
            {activeIndex + 1} / {total}
          </span>
        </div>
      </div>
    </div>
  );
}
