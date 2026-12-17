import { QRCodeSVG } from 'qrcode.react';
import BotanicalDivider from './BotanicalDivider';
import { RSVP_FORM_URL } from '../data/weddingData';

export default function RsvpSection() {
  return (
    <section className="py-20 px-4 bg-section-cream" id="rsvp">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">
          RSVP
        </h2>
        <BotanicalDivider className="w-40 mx-auto mb-8 opacity-70" />
        <p className="text-muted-foreground font-serif text-lg mb-10">
          Kindly let us know if you can join us — scan the code or tap the button below.
        </p>

        <div className="card-garden rounded-2xl p-8 md:p-12 inline-block">
          <div className="bg-warm-white p-5 rounded-xl inline-block shadow-[var(--shadow-soft)]">
            <QRCodeSVG
              value={RSVP_FORM_URL}
              size={200}
              level="M"
              bgColor="transparent"
              fgColor="hsl(148 38% 20%)"
            />
          </div>

          <p className="text-muted-foreground text-sm mt-6 mb-6">
            Scan with your phone camera
          </p>

          <a
            href={RSVP_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-primary-foreground font-sans tracking-wide px-8 py-3 rounded-full hover:opacity-90 transition-opacity"
          >
            Open RSVP Form
          </a>
        </div>
      </div>
    </section>
  );
}
