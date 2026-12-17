import { MapPin, Car, Bus, ExternalLink, Clock, AlertCircle } from 'lucide-react';
import BotanicalDivider from './BotanicalDivider';
import SectionPhotoBackdrop from './SectionPhotoBackdrop';
import { VENUES } from '../data/weddingData';

export default function HowToGetThere() {
  const venueCards = [
    {
      name: 'The Transfiguration of Christ Parish',
      type: 'Ceremony Venue',
      address: VENUES[0].address,
      mapUrl: VENUES[0].googleMapsUrl,
      driving: VENUES[0].privateVehicle,
      commute: VENUES[0].commute
    },
    {
      name: VENUES[1].name,
      type: 'Reception Venue',
      address: VENUES[1].address,
      mapUrl: VENUES[1].googleMapsUrl,
      driving: VENUES[1].privateVehicle,
      commute: VENUES[1].commute
    }
  ];

  const tips = [
    {
      icon: MapPin,
      text: 'Search for "Transfiguration of Christ Parish" and "Flor\'s Garden Antipolo" on Waze or Google Maps.'
    },
    {
      icon: Clock,
      text: 'Please allow 2 hours for travel from Metro Manila.'
    },
    {
      icon: AlertCircle,
      text: 'We recommend bringing insect repellent for the garden reception.'
    }
  ];

  return (
    <section id="location" className="relative overflow-hidden py-20 px-4 bg-section-cream">
      <SectionPhotoBackdrop
        src="/assets/aistudio/JECO0497_1483648f.JPG"
        variant="cream"
        objectPosition="object-[50%_45%]"
        imageOpacityClass="opacity-60"
      />
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-4 drop-shadow-[0_1px_10px_rgba(255,255,255,0.95)]">
            How to Get There
          </h2>
          <BotanicalDivider className="w-40 mx-auto mb-4 opacity-80" />
          <p className="text-foreground/85 font-serif text-lg drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)]">
            📍 Event Location Guide
          </p>
        </div>

        <div className="space-y-8">
          {venueCards.map((venue) => (
            <div key={venue.name} className="card-garden rounded-2xl p-6 md:p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-sage-light/50 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <span className="text-sm text-primary font-sans font-medium uppercase tracking-wide">
                    {venue.type}
                  </span>
                  <h3 className="font-serif text-xl text-foreground">{venue.name}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{venue.address}</p>
                </div>
              </div>

              <div className="ml-0 md:ml-16 space-y-5">
                <div className="bg-sage-light/20 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Car className="w-5 h-5 text-primary" />
                    <h4 className="font-serif text-foreground font-semibold">
                      🚗 Private Vehicle & Parking
                    </h4>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <span className="font-medium text-foreground">Routes:</span>{' '}
                      {venue.driving.routes}
                    </li>
                    <li>
                      <span className="font-medium text-foreground">Parking:</span>{' '}
                      {venue.driving.parking}
                    </li>
                    <li className="bg-gold/10 rounded-lg p-3 border border-gold/20">
                      <span className="font-medium text-foreground">📌 Note:</span>{' '}
                      {venue.driving.note}
                    </li>
                  </ul>
                </div>

                <div className="bg-sage-light/20 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Bus className="w-5 h-5 text-primary" />
                    <h4 className="font-serif text-foreground font-semibold">
                      🚌 Commute
                    </h4>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <span className="font-medium text-foreground">Drop-off:</span>{' '}
                      {venue.commute.dropoff}
                    </li>
                    <li>
                      <span className="font-medium text-foreground">Last Leg:</span>{' '}
                      {venue.commute.lastLeg}
                    </li>
                  </ul>
                </div>

                <a
                  href={venue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-medium px-5 py-2 rounded-full transition-all duration-300 text-sm tracking-wide"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}

          <div className="card-garden rounded-2xl p-6 md:p-8">
            <h3 className="font-serif text-xl text-foreground mb-5 text-center">
              💡 Quick Tips for Guests
            </h3>
            <div className="space-y-4">
              {tips.map((tip, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 bg-sage-light/20 rounded-lg p-4"
                >
                  <tip.icon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground text-sm">{tip.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
