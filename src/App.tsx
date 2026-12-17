import { useState } from 'react';
import FairyButterfliesLayer from './components/FairyButterfliesLayer';
import MusicPlayer from './components/MusicPlayer';
import EnvelopeIntro from './components/EnvelopeIntro';
import Hero from './components/Hero';
import WeddingDetails from './components/WeddingDetails';
import CeremonyReception from './components/CeremonyReception';
import AttireGuide from './components/AttireGuide';
import WeddingTimeline from './components/WeddingTimeline';
import OurEntourage from './components/OurEntourage';
import GiftGuide from './components/GiftGuide';
import HowToGetThere from './components/HowToGetThere';
import FaqSection from './components/FaqSection';
import RsvpSection from './components/RsvpSection';
import SeeYouThereBanner from './components/SeeYouThereBanner';
import Footer from './components/Footer';
import PrenupLightbox from './components/PrenupLightbox';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-background relative">
      <FairyButterfliesLayer />
      <MusicPlayer autoPlayTrigger={opened} />
      {!opened && <EnvelopeIntro onOpen={() => setOpened(true)} />}

      <Hero />
      <WeddingDetails />
      <CeremonyReception />
      <AttireGuide />
      <WeddingTimeline onOpenPhoto={setLightboxIndex} />
      <OurEntourage onOpenPhoto={setLightboxIndex} />
      <GiftGuide onOpenPhoto={setLightboxIndex} />
      <HowToGetThere />
      <FaqSection />
      <RsvpSection />
      <SeeYouThereBanner onOpenGallery={setLightboxIndex} />
      <Footer />

      <PrenupLightbox
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </main>
  );
}
