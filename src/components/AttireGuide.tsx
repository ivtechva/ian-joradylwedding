import { Check, Sparkles, AlertTriangle, XCircle } from 'lucide-react';
import BotanicalDivider from './BotanicalDivider';
import SectionPhotoBackdrop from './SectionPhotoBackdrop';
import { WEDDING_DETAILS } from '../data/weddingData';

export default function AttireGuide() {
  const { attire } = WEDDING_DETAILS;

  return (
    <section id="attire" className="relative overflow-hidden py-20 px-4 bg-section-cream">
      <SectionPhotoBackdrop
        src="/assets/aistudio/JECO0552_c1afd4ba.JPG"
        variant="cream"
        objectPosition="object-[50%_22%]"
        imageOpacityClass="opacity-65"
      />
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <h2 className="font-script text-5xl md:text-6xl text-primary mb-3 drop-shadow-[0_1px_10px_rgba(255,255,255,0.95)]">
          Attire Guide
        </h2>
        <p className="font-serif text-xl md:text-2xl text-primary font-medium tracking-wide mb-3 drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)]">
          {attire.title}
        </p>
        <BotanicalDivider className="w-40 mx-auto mb-10 opacity-75" />

        <div className="card-garden rounded-2xl p-6 sm:p-8 md:p-12 shadow-sm">
          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8 text-base md:text-lg">
            We kindly request our beloved guests to dress in{' '}
            <strong className="text-primary font-semibold">Formal / Semi-Formal</strong> attire in solid shades of sage green, and our{' '}
            <strong className="text-primary font-semibold">Godparents (Ninongs &amp; Ninangs)</strong> in{' '}
            <strong className="text-primary font-semibold">Formal / Elegant</strong> attire.
          </p>

          {/* Visual Attire Showcase: Godparents & Guests & Families */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10 text-center">
            {attire.groups.map((group) => (
              <div
                key={group.heading}
                className="bg-sage-light/30 rounded-2xl p-5 sm:p-6 border border-sage-light flex flex-col justify-between"
              >
                <div className="mb-4">
                  <p className="font-serif text-sm sm:text-base uppercase tracking-[0.22em] text-primary font-semibold">
                    {group.heading}
                  </p>
                  <p className="text-sm font-medium text-primary/85 mt-0.5">{group.sub}</p>
                  <p className="font-serif text-lg text-primary font-semibold mt-1">
                    {group.style}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {group.note}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {group.photos.map((photo) => (
                    <div
                      key={photo.src}
                      className="rounded-xl overflow-hidden bg-white/90 border border-sage-light/80 shadow-[var(--shadow-soft)] aspect-[160/253]"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Gentlemen & Ladies Dress Code Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 text-left">
            <div className="bg-white/80 rounded-xl p-6 border border-border shadow-[var(--shadow-soft)] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-serif font-bold text-sm">
                    G
                  </span>
                  <h4 className="font-serif text-xl text-primary font-semibold">
                    Gentlemen
                  </h4>
                </div>
                <ul className="text-muted-foreground text-sm space-y-2.5">
                  {attire.gentlemen.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        {item.strong && <strong className="text-primary font-semibold">{item.strong}</strong>}{' '}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white/80 rounded-xl p-6 border border-border shadow-[var(--shadow-soft)] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-serif font-bold text-sm">
                    L
                  </span>
                  <h4 className="font-serif text-xl text-primary font-semibold">
                    Ladies
                  </h4>
                </div>
                <ul className="text-muted-foreground text-sm space-y-2.5">
                  {attire.ladies.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        {item.strong && <strong className="text-primary font-semibold">{item.strong}</strong>}{' '}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Wedding Color Palette */}
          <div className="mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <h4 className="font-serif text-lg text-primary font-semibold">
                Wedding Color Palette
              </h4>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              We exclusively invite you to dress in our shades of sage green:
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
              {attire.palette.map((item) => (
                <div key={item.name} className="flex flex-col items-center gap-2">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full ${item.bgClass} shadow-md border-2 border-white ring-1 ring-border/50`}
                    aria-label={item.name}
                  />
                  <span className="text-xs sm:text-sm font-medium text-primary">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Dress Code Reminders & What to Avoid */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-5 sm:p-6 text-left">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" />
              <h4 className="font-serif text-lg text-amber-900 font-semibold">
                Dress Code Reminders &amp; What to Avoid
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-amber-900/85">
              {attire.reminders.map((rem, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2"
                >
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>{rem.label}</strong> {rem.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
