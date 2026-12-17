import BotanicalDivider from './BotanicalDivider';
import SectionPhotoBackdrop from './SectionPhotoBackdrop';
import { TIMELINE_EVENTS, PRENUP_GALLERY } from '../data/weddingData';

interface WeddingTimelineProps {
  onOpenPhoto?: (index: number) => void;
}

export default function WeddingTimeline({ onOpenPhoto }: WeddingTimelineProps) {
  const firstPolaroid = PRENUP_GALLERY[0];
  const secondPolaroid = PRENUP_GALLERY[1];

  return (
    <section id="timeline" className="relative overflow-hidden py-20 px-4 bg-section-sage">
      <SectionPhotoBackdrop
        src="/assets/aistudio/JECO0497_1483648f.JPG"
        variant="sage"
        objectPosition="object-[50%_50%]"
        imageOpacityClass="opacity-65"
      />
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-4 drop-shadow-[0_1px_10px_rgba(255,255,255,0.95)]">
            Wedding Timeline
          </h2>
          <BotanicalDivider className="w-40 mx-auto opacity-70" />
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Tilted Polaroid Couple Photos (Jake & Abi inspired arrangement) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none flex flex-row lg:flex-col items-center justify-center gap-4 lg:gap-0">
              <button
                type="button"
                onClick={() => onOpenPhoto?.(0)}
                className="group bg-warm-white p-2.5 pb-6 rounded-sm shadow-[var(--shadow-elevated)] border border-sage-light/70 w-44 sm:w-56 lg:w-64 -rotate-3 hover:rotate-0 hover:scale-[1.03] transition-all duration-300 lg:self-start cursor-pointer text-left"
                aria-label={`View photo: ${firstPolaroid.caption}`}
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-sage-light/30">
                  <img
                    src={firstPolaroid.src}
                    alt={firstPolaroid.alt}
                    className="w-full h-full object-cover object-[60%_28%] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="mt-2 text-center font-script text-lg text-primary/90">
                  {firstPolaroid.caption}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onOpenPhoto?.(1)}
                className="group bg-warm-white p-2.5 pb-6 rounded-sm shadow-[var(--shadow-elevated)] border border-sage-light/70 w-44 sm:w-56 lg:w-64 rotate-3 hover:rotate-0 hover:scale-[1.03] transition-all duration-300 lg:self-end lg:-mt-10 z-10 cursor-pointer text-left"
                aria-label={`View photo: ${secondPolaroid.caption}`}
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-sage-light/30">
                  <img
                    src={secondPolaroid.src}
                    alt={secondPolaroid.alt}
                    className="w-full h-full object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="mt-2 text-center font-script text-lg text-primary/90">
                  {secondPolaroid.caption}
                </p>
              </button>
            </div>
          </div>

          {/* Vertical Timeline */}
          <div className="lg:col-span-7 relative">
            <div className="absolute left-6 sm:left-8 top-2 bottom-2 w-0.5 bg-sage-light" />
            <div className="space-y-6">
              {TIMELINE_EVENTS.map((event) => (
                <div key={event.time} className="relative flex items-center gap-6">
                  <div className="absolute left-6 sm:left-8 w-4 h-4 bg-gold rounded-full border-4 border-warm-white shadow-[var(--shadow-soft)] -translate-x-1/2 z-10" />
                  <div className="ml-14 sm:ml-16 w-full card-garden rounded-2xl p-6 text-left transition-transform hover:-translate-y-0.5 duration-300">
                    <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-sans font-medium mb-2">
                      {event.time}
                    </span>
                    <h3 className="font-serif text-xl text-foreground mb-1">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
