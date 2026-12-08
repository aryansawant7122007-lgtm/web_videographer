import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/portfolio';
import { Container } from './ui/Container';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-t border-[#111111]/12 bg-[#F3ECE0]/45 py-20 backdrop-blur-[2px] sm:py-28 lg:py-32"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="FAQ"
                title={
                  <>
                    A few{' '}
                    <span className="font-serif-editorial font-normal italic">
                      answers.
                    </span>
                  </>
                }
                subtitle="Everything you might want to know before starting a conversation."
              />
            </div>

            <div className="divide-y divide-[#111111]/15 border-y border-[#111111]/15 lg:col-span-7">
              {FAQS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${item.id}`}
                      onClick={() => toggle(item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition-colors hover:text-[#F26118]"
                    >
                      <span className="font-display text-lg font-bold tracking-tight text-[#111111] sm:text-xl">
                        {item.question}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center text-[#111111] transition-transform duration-300">
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    <div
                      id={`faq-answer-${item.id}`}
                      role="region"
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-6 pr-8 text-sm leading-relaxed font-medium text-[#4D4842] sm:text-base">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
