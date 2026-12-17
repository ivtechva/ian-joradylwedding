import BotanicalDivider from './BotanicalDivider';
import { ENTOURAGE_SECTIONS } from '../data/weddingData';

export default function OurEntourage() {
  return (
    <section id="entourage" className="py-20 px-4 bg-section-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">
            Our Entourage
          </h2>
          <BotanicalDivider className="w-40 mx-auto mb-4 opacity-70" />
          <p className="text-muted-foreground font-serif text-lg">
            The special people who will witness and bless our union
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(ENTOURAGE_SECTIONS).map(([title, names]) => (
            <div key={title} className="card-garden rounded-2xl p-6 text-center">
              <h3 className="font-serif text-lg text-primary mb-4 pb-2 border-b border-sage-light">
                {title}
              </h3>
              <ul className="space-y-2">
                {names.map((person, idx) => (
                  <li key={idx} className="text-foreground font-sans">
                    {person}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
