import { Gift, Heart } from 'lucide-react';
import BotanicalDivider from './BotanicalDivider';
import { GIFT_GUIDE } from '../data/weddingData';

export default function GiftGuide() {
  return (
    <section id="gifts" className="py-20 px-4 bg-section-sage">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">
          Gift Guide
        </h2>
        <BotanicalDivider />

        <div className="card-garden rounded-2xl p-8 md:p-12">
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
      </div>
    </section>
  );
}
