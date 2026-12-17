import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import BotanicalDivider from './BotanicalDivider';
import SectionPhotoBackdrop from './SectionPhotoBackdrop';
import { FAQ_ITEMS } from '../data/weddingData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative overflow-hidden py-20 px-4 bg-[#14231a]">
      <SectionPhotoBackdrop
        src="/assets/aistudio/JECO0552_c1afd4ba.JPG"
        variant="forest-dark"
        objectPosition="object-[50%_20%]"
        imageOpacityClass="opacity-65"
      />
      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-script text-5xl md:text-6xl text-warm-white mb-4 drop-shadow-md">
            Frequently Asked Questions
          </h2>
          <BotanicalDivider className="w-40 mx-auto opacity-85" invert />
        </div>

        <div className="card-garden rounded-2xl p-6 md:p-8">
          <div className="w-full">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="border-b border-sage-light last:border-b-0">
                  <button
                    onClick={() => toggleItem(idx)}
                    className="flex w-full flex-1 items-center justify-between py-4 font-serif text-left font-medium text-foreground hover:text-primary transition-all cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="text-sm text-muted-foreground pb-4 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
