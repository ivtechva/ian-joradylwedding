import { useState, useEffect, useCallback } from 'react';
import { MapPin, ChevronLeft, ChevronRight, ZoomIn, X } from 'lucide-react';
import SectionPhotoBackdrop from './SectionPhotoBackdrop';
import { VENUES, FLORS_GARDEN_GALLERY } from '../data/weddingData';

interface LightboxState {
  images: { src: string; alt: string }[];
  index: number;
  isReception: boolean;
}

export default function CeremonyReception() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [carouselIdx, setCarouselIdx] = useState(0);

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCarouselIdx((prev) => (prev - 1 + FLORS_GARDEN_GALLERY.length) % FLORS_GARDEN_GALLERY.length);
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCarouselIdx((prev) => (prev + 1) % FLORS_GARDEN_GALLERY.length);
  };

  const prevLightbox = useCallback((e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setLightbox((prev) => {
      if (!prev || prev.images.length <= 1) return prev;
      const nextIndex = (prev.index - 1 + prev.images.length) % prev.images.length;
      if (prev.isReception) setCarouselIdx(nextIndex);
      return { ...prev, index: nextIndex };
    });
  }, []);

  const nextLightbox = useCallback((e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setLightbox((prev) => {
      if (!prev || prev.images.length <= 1) return prev;
      const nextIndex = (prev.index + 1) % prev.images.length;
      if (prev.isReception) setCarouselIdx(nextIndex);
      return { ...prev, index: nextIndex };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      else if (e.key === 'ArrowLeft') prevLightbox();
      else if (e.key === 'ArrowRight') nextLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox, prevLightbox, nextLightbox]);

  const currentLightboxItem = lightbox ? lightbox.images[lightbox.index] : null;

  return (
    <section className="relative overflow-hidden py-20 px-4 bg-[#14231a]" id="venues">
      <SectionPhotoBackdrop
        src="/assets/aistudio/JECO0342_ad679696.JPG"
        variant="forest-dark"
        objectPosition="object-[58%_28%]"
        imageOpacityClass="opacity-75"
      />
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-script text-5xl md:text-6xl text-warm-white mb-4 drop-shadow-md">
            Ceremony & Reception
          </h2>
          <p className="text-warm-white/90 font-serif text-lg max-w-2xl mx-auto drop-shadow-sm">
            Join us as we celebrate our love in these beautiful venues
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {VENUES.map((venue) => (
            <div
              key={venue.type}
              className="card-garden rounded-2xl overflow-hidden transition-all hover:shadow-[var(--shadow-elevated)] duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                {venue.type === 'Reception' ? (
                  <div className="relative w-full h-full">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          images: FLORS_GARDEN_GALLERY,
                          index: carouselIdx,
                          isReception: true
                        })
                      }
                      className="group relative block w-full h-full overflow-hidden cursor-pointer"
                    >
                      <img
                        src={FLORS_GARDEN_GALLERY[carouselIdx].src}
                        alt={FLORS_GARDEN_GALLERY[carouselIdx].alt}
                        loading="lazy"
                        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center pointer-events-none">
                        <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous slide"
                      className="absolute left-2 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full border border-input bg-background/85 hover:bg-accent hover:text-accent-foreground flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next slide"
                      className="absolute right-2 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full border border-input bg-background/85 hover:bg-accent hover:text-accent-foreground flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <div
                    className="absolute inset-0 cursor-pointer group"
                    onClick={() =>
                      setLightbox({
                        images: [{ src: venue.image, alt: venue.name }],
                        index: 0,
                        isReception: false
                      })
                    }
                  >
                    <img
                      src={venue.image}
                      alt={venue.name}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                      <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                )}

                <div className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-sans tracking-wide">
                  {venue.type}
                </div>
              </div>

              <div className="p-6 md:p-8">
                <h3 className="font-serif text-2xl text-foreground mb-2">
                  {venue.name}
                </h3>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{venue.address}</span>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {venue.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Left/Right Gallery Navigation */}
      {lightbox && currentLightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-[95vw] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute right-3 top-3 z-50 rounded-full bg-black/60 p-2 text-white hover:bg-black/80 transition-colors cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            {lightbox.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevLightbox}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-50 h-11 w-11 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/25 flex items-center justify-center shadow-lg transition-all cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={nextLightbox}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-50 h-11 w-11 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/25 flex items-center justify-center shadow-lg transition-all cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <img
              src={currentLightboxItem.src}
              alt={currentLightboxItem.alt}
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />

            <div className="mt-3 text-center text-white/85 text-xs sm:text-sm font-sans flex items-center gap-2">
              <span>{currentLightboxItem.alt}</span>
              {lightbox.images.length > 1 && (
                <span className="text-white/60">
                  · {lightbox.index + 1} / {lightbox.images.length}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
