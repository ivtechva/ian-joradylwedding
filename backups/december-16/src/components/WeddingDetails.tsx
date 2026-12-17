import { Calendar, Clock } from 'lucide-react';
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
    <section id="details" className="py-20 px-4 bg-section-cream">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-script text-5xl md:text-6xl text-primary mb-2">
          Wedding Details
        </h2>

        <div className="my-6 md:my-8 flex justify-center">
          <img
            src="/assets/aistudio/image_7893830b.png"
            alt="Ian & Joradyl wedding monogram — February 6, 2027"
            className="monogram-blend w-full max-w-[340px] sm:max-w-[420px] md:max-w-[460px] h-auto select-none pointer-events-none"
          />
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
