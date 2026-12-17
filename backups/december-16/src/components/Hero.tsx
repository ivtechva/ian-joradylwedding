import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingData';
import { generateGoogleCalendarUrl } from '../utils/calendar';
import { HeroButterfly } from './FairyButterfliesLayer';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date(WEDDING_DETAILS.date.targetIso).getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000)
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const calendarUrl = generateGoogleCalendarUrl();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Photo & Scrims */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/hero-backdrop.jpg"
          alt="Ian and Joradyl wedding backdrop"
          style={{
            objectPosition: '50% 54%',
            transform: 'scale(1.2)',
            transformOrigin: 'center 50%'
          }}
          className="w-full h-full object-cover transition-all duration-300 ease-out"
        />
        <div className="absolute inset-0 bg-black/25 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

        <div className="absolute top-10 left-6 md:left-14 pointer-events-none z-10 animate-butterfly-1 opacity-85">
          <HeroButterfly size={32} color="#c4decb" secondaryColor="#6f997b" />
        </div>
        <div className="absolute top-16 right-6 md:right-16 pointer-events-none z-10 animate-butterfly-2 opacity-85">
          <HeroButterfly size={26} color="#fef08a" secondaryColor="#9ec5aa" />
        </div>
      </div>

      {/* Bottom Translucent Forest Sage Glass Card */}
      <div className="relative z-10 w-full min-h-screen flex flex-col justify-end items-center pb-8 pt-24 px-4 pointer-events-none">
        <div className="pointer-events-auto text-center px-6 py-6 md:px-10 md:py-8 bg-[#14261c]/85 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl animate-fade-in-up max-w-3xl w-full mx-4">
          <p className="text-[#c4decb] font-serif text-xs md:text-sm tracking-[0.3em] uppercase mb-2">
            {WEDDING_DETAILS.couple.topline}
          </p>

          <h1 className="font-script text-5xl md:text-7xl text-warm-white mb-2 drop-shadow-md">
            {WEDDING_DETAILS.couple.combined}
          </h1>

          <p className="text-warm-white/90 font-serif text-base md:text-lg tracking-wide mb-3">
            {WEDDING_DETAILS.couple.subtitle} • {WEDDING_DETAILS.date.fullDateString}
          </p>

          <div className="flex justify-center gap-2.5 md:gap-5 mb-5">
            {[
              { value: timeLeft.days, label: 'Days' },
              { value: timeLeft.hours, label: 'Hours' },
              { value: timeLeft.minutes, label: 'Mins' },
              { value: timeLeft.seconds, label: 'Secs' }
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="bg-white/15 backdrop-blur-sm rounded-lg py-1.5 px-3 md:py-2 md:px-4 min-w-[50px] md:min-w-[65px] border border-white/25">
                  <span className="font-serif text-xl md:text-2xl text-warm-white font-semibold tabular-nums">
                    {item.value.toString().padStart(2, '0')}
                  </span>
                </div>
                <p className="text-white/70 text-[10px] md:text-xs mt-1 font-sans tracking-wider uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <a
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Add to Google Calendar"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-medium px-8 py-2.5 rounded-full transition-all duration-300 hover:shadow-[var(--shadow-elevated)] tracking-wide uppercase text-xs sm:text-sm cursor-pointer shadow-md hover:scale-105 active:scale-95"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Save the Date</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
