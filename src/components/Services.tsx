import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolio';
import { Button } from './ui/Button';
import { Container } from './ui/Container';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

interface ServicesProps {
  onInquireService: (serviceTitle: string) => void;
}

export function Services({ onInquireService }: ServicesProps) {
  const [openId, setOpenId] = useState<string | null>(SERVICES[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      className="bg-[#F3ECE0]/40 py-20 backdrop-blur-[2px] sm:py-28 lg:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
          eyebrow="What I Can Create"
          title={
            <>
              Crafted from concept to{' '}
              <span className="font-serif-editorial font-normal italic">
                final cut.
              </span>
            </>
          }
          subtitle="Select any discipline below to explore how we can shape your story."
        />

        <ul className="mt-14 divide-y divide-[#111111]/15 border-y border-[#111111]/15">
          {SERVICES.map((service: ServiceItem) => {
            const isOpen = openId === service.id;

            return (
              <li key={service.id} className="group list-none">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${service.id}`}
                  onClick={() => toggle(service.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition-colors hover:text-[#F26118] sm:py-8"
                >
                  <div className="flex items-start gap-4 sm:gap-6">
                    <span
                      aria-hidden="true"
                      className="mt-3.5 h-2 w-2 shrink-0 rounded-full bg-[#111111] transition-colors duration-200 group-hover:bg-[#F26118] sm:mt-4"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#111111] transition-colors group-hover:text-[#F26118] sm:text-3xl lg:text-4xl">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 max-w-xl text-sm font-medium text-[#4D4842] sm:text-base">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="hidden h-14 w-24 overflow-hidden bg-[#111111]/10 sm:block">
                      <img
                        src={service.posterSrc}
                        alt={`${service.title} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#111111]/25 text-[#111111] transition-colors group-hover:border-[#F26118] group-hover:text-[#F26118]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`service-panel-${service.id}`}
                    className="grid grid-cols-1 gap-8 pt-2 pb-10 lg:grid-cols-12 lg:items-center"
                  >
                    <div className="lg:col-span-5">
                      <div
                        className={`overflow-hidden bg-[#111111] ${
                          service.aspect === 'portrait'
                            ? 'mx-auto max-w-xs aspect-[9/16] max-h-[380px]'
                            : 'aspect-video w-full'
                        }`}
                      >
                        <video
                          className="h-full w-full object-cover"
                          controls
                          playsInline
                          preload="none"
                          poster={service.posterSrc}
                        >
                          <source src={service.videoSrc} type="video/mp4" />
                        </video>
                      </div>
                    </div>

                    <div className="lg:col-span-7 lg:pl-6">
                      <p className="text-xs font-medium tracking-[0.18em] text-[#4D4842] uppercase">
                        Scope &amp; Approach
                      </p>
                      <ul className="mt-4 space-y-3">
                        {service.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-3 text-base text-[#111111]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#F26118]"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8">
                        <Button
                          variant="secondary"
                          onClick={() => onInquireService(service.title)}
                        >
                          {service.inquiryLabel}
                          <ArrowUpRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        </Reveal>
      </Container>
    </section>
  );
}
