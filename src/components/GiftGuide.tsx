import { Gift, Heart } from 'lucide-react';
import BotanicalDivider from './BotanicalDivider';
import SectionPhotoBackdrop from './SectionPhotoBackdrop';
import { GIFT_GUIDE, PRENUP_GALLERY } from '../data/weddingData';

interface GiftGuideProps {
  onOpenPhoto?: (index: number) => void;
}

export default function GiftGuide({ onOpenPhoto }: GiftGuideProps) {
  const accentPhoto = PRENUP_GALLERY[4];

  return (
    <section id="gifts" className="relative overflow-hidden py-20 px-4 bg-[#14231a]">
      <SectionPhotoBackdrop
        src="/assets/aistudio/JECO0342_ad679696.JPG"
        variant="forest-dark"
        objectPosition="object-[58%_28%]"
        imageOpacityClass="opacity-70"
      />
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <h2 className="font-script text-5xl md:text-6xl text-warm-white mb-4 drop-shadow-md">
          Gift Guide
        </h2>
        <BotanicalDivider invert />

        <div className="grid md:grid-cols-12 gap-8 items-center mt-6">
          <div className="md:col-span-8 card-garden rounded-2xl p-8 md:p-12">
            <div className="w-20 h-20 mx-auto mb-6 bg-sage-light/50 rounded-full flex items-center justify-center">
              <Gift className="w-10 h-10 text-primary" />
            </div>

            <p className="text-foreground font-serif text-xl mb-6 leading-relaxed">
              {GIFT_GUIDE.mainText}
            </p>

            <p className="text-muted-foreground leading-relaxed mb-8">
              {GIFT_GUIDE.subText}
            </p>

            <div className="bg-sage-light/30 rounded-xl p-6 mb-6">
              <p className="text-muted-foreground text-sm italic">
                {GIFT_GUIDE.quote}
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 text-primary">
              <Heart className="w-5 h-5 fill-current" />
              <span className="font-serif">{GIFT_GUIDE.closing}</span>
              <Heart className="w-5 h-5 fill-current" />
            </div>
          </div>

          {/* Dedicated Visible Polaroid Showcase Beside Gift Guide */}
          <div className="md:col-span-4 flex justify-center">
            <button
              type="button"
              onClick={() => onOpenPhoto?.(4)}
              className="group bg-warm-white p-3 pb-7 rounded-sm shadow-[var(--shadow-elevated)] border border-sage-light/80 w-56 sm:w-64 rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-300 cursor-pointer"
              aria-label={`View photo: ${accentPhoto.caption}`}
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-sage-light/30">
                <img
                  src={accentPhoto.src}
                  alt={accentPhoto.alt}
                  className="w-full h-full object-cover object-[50%_18%] group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="mt-2.5 text-center font-script text-xl text-primary/90">
                {accentPhoto.caption}
              </p>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
