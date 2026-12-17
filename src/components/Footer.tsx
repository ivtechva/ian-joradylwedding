import { Heart } from 'lucide-react';
import BotanicalDivider from './BotanicalDivider';
import { WEDDING_DETAILS } from '../data/weddingData';

export default function Footer() {
  return (
    <footer className="py-16 px-4 bg-primary text-primary-foreground relative overflow-hidden">
      <img
        src="/assets/aistudio/JECO0342_ad679696.JPG"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-[58%_35%] opacity-15 mix-blend-luminosity"
      />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,white_1px,transparent_1px)] bg-[length:30px_30px]" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="font-script text-5xl md:text-6xl mb-4">
          {WEDDING_DETAILS.couple.combined}
        </h2>
        <BotanicalDivider className="w-32 mx-auto mb-6 opacity-50" invert />

        <p className="font-serif text-xl mb-2">{WEDDING_DETAILS.date.formatted}</p>
        <p className="text-primary-foreground/80 mb-8">
          {WEDDING_DETAILS.date.dayOfWeek} • {WEDDING_DETAILS.date.time}
        </p>

        <p className="text-primary-foreground/90 max-w-md mx-auto leading-relaxed mb-8">
          Thank you for being part of our special day. Your love, support, and presence mean the world to us.
        </p>

        <div className="flex items-center justify-center gap-2 text-primary-foreground/70" aria-label="Made with love">
          <span className="text-sm">Made with</span>
          <Heart className="w-4 h-4 fill-current text-gold" />
          <span className="text-sm">for our wedding guests</span>
        </div>

        <p className="mt-6 text-primary-foreground/50 text-sm">
          {WEDDING_DETAILS.couple.hashtag}
        </p>
      </div>
    </footer>
  );
}
