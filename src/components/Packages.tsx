import { ArrowUpRight, Check } from 'lucide-react';
import { PACKAGES } from '../data/portfolio';
import { Button } from './ui/Button';
import { Container } from './ui/Container';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

interface PackagesProps {
  selectedPackage: string | null;
  onSelectPackage: (packageName: string) => void;
}

export function Packages({ selectedPackage, onSelectPackage }: PackagesProps) {
  return (
    <section
      id="packages"
      className="border-t border-[#111111]/12 bg-[#D9C3A5]/45 py-20 backdrop-blur-[2px] sm:py-28 lg:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
          eyebrow="Choose Your Frame"
          title={
            <>
              Flexible ways to{' '}
              <span className="font-serif-editorial font-normal italic">
                collaborate.
              </span>
            </>
          }
          subtitle="Three starting structures that can be tailored around your story, shoot scope, and deliverables."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => {
            const isSelected = selectedPackage === pkg.name;

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between border bg-[#F3ECE0]/88 p-7 backdrop-blur-sm transition-colors duration-300 sm:p-9 ${
                  isSelected
                    ? 'border-[#F26118]'
                    : 'border-[#111111]/15 hover:border-[#111111]/40'
                }`}
              >
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-[#F26118] uppercase">
                    {pkg.tagline}
                  </p>
                  <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
                    {pkg.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed font-medium text-[#4D4842] sm:text-base">
                    {pkg.description}
                  </p>

                  <div className="my-7 border-t border-[#111111]/12 pt-6">
                    <p className="mb-4 text-[11px] font-medium tracking-[0.18em] text-[#4D4842] uppercase">
                      Deliverables
                    </p>
                    <ul className="space-y-3">
                      {pkg.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-[#111111]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F26118]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  {pkg.priceNote && (
                    <p className="mb-5 text-xs tracking-[0.12em] text-[#4D4842] uppercase">
                      {pkg.priceNote}
                    </p>
                  )}
                  <Button
                    variant={isSelected ? 'primary' : 'secondary'}
                    className="w-full"
                    onClick={() => onSelectPackage(pkg.name)}
                  >
                    {isSelected ? 'Selected — Go to Contact' : `Inquire: ${pkg.name}`}
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
