import { Calendar, Clock } from 'lucide-react';
import SectionPhotoBackdrop from './SectionPhotoBackdrop';
import { WEDDING_DETAILS } from '../data/weddingData';
import { generateGoogleCalendarUrl } from '../utils/calendar';

export default function WeddingDetails() {
  const cards = [
    {
      icon: Calendar,
      title: 'Wedding Date',
      content: WEDDING_DETAILS.date.formatted,
      subtitle: WEDDING_DETAILS.date.dayOfWeek
    },
    {
      icon: Clock,
      title: 'Wedding Time',
      content: WEDDING_DETAILS.date.time,
      subtitle: WEDDING_DETAILS.date.arrivalTime
    }
  ];

  const calendarUrl = generateGoogleCalendarUrl();

  return (
    <section id="details" className="relative overflow-hidden py-20 px-4 bg-section-cream">
      <SectionPhotoBackdrop
        src="/assets/aistudio/JECO0497_1483648f.JPG"
        variant="radial-cream"
        objectPosition="object-[50%_42%]"
        imageOpacityClass="opacity-75"
      />
      <div className="relative max-w-4xl mx-auto text-center">
        <h2 className="font-script text-5xl md:text-6xl text-primary mb-2 drop-shadow-[0_1px_10px_rgba(255,255,255,0.95)]">
          Wedding Details
        </h2>

        <div className="my-6 md:my-8 flex justify-center">
          <svg
            viewBox="0 0 1536 1024"
            role="img"
            aria-label="Ian & Joradyl wedding monogram — February 6, 2027"
            className="monogram-blend w-full max-w-[340px] sm:max-w-[420px] md:max-w-[460px] h-auto select-none pointer-events-none"
          >
            <defs>
              <filter
                id="monogram-sage-blend"
                colorInterpolationFilters="sRGB"
                x="0%"
                y="0%"
                width="100%"
                height="100%"
              >
                <feComponentTransfer>
                  <feFuncR type="linear" slope={1.35} intercept={-0.09} />
                  <feFuncG type="linear" slope={1.79} intercept={-0.09} />
                  <feFuncB type="linear" slope={2.52} intercept={-0.11} />
                </feComponentTransfer>
              </filter>
            </defs>
            <image
              href="/assets/aistudio/image_7893830b.png"
              width="1536"
              height="1024"
              preserveAspectRatio="xMidYMid meet"
              filter="url(#monogram-sage-blend)"
            />
          </svg>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {cards.map((item) => (
            <div
              key={item.title}
              className="card-garden rounded-2xl p-8 transition-transform hover:-translate-y-1 duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-sage-light/50 rounded-full flex items-center justify-center">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl text-muted-foreground mb-2">
                {item.title}
              </h3>
              <p className="font-serif text-3xl text-foreground font-semibold mb-1">
                {item.content}
              </p>
              <p className="text-muted-foreground">{item.subtitle}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Add to Google Calendar"
            className="inline-flex items-center gap-2.5 bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-medium px-8 py-3 rounded-full transition-all duration-300 hover:shadow-[var(--shadow-elevated)] tracking-wide uppercase text-xs sm:text-sm cursor-pointer shadow-md hover:scale-105 active:scale-95"
          >
            <Calendar className="w-4 h-4 shrink-0" />
            <span>Add to Google Calendar</span>
          </a>
        </div>
      </div>
    </section>
  );
}
