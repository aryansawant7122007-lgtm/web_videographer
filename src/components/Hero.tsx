import { Container } from './ui/Container';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex w-full flex-col justify-start overflow-hidden bg-transparent pt-24 pb-12 text-[#111111] md:min-h-screen md:justify-between md:pt-32 md:pb-24"
    >
      {/* Top-Left Headline Block (matching reference layout) */}
      <Container className="relative z-10">
        <div className="max-w-5xl">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#4D4842] uppercase sm:text-sm">
            Aryan Sawant — Filmmaker &amp; Visual Storyteller
          </p>
          <h1 className="font-display pb-2 text-5xl leading-[1.12] font-bold tracking-[-0.03em] text-[#111111] sm:text-7xl md:text-[5.25rem] lg:text-[6.25rem]">
            Every frame has
            <br />a{' '}
            <span className="font-serif-editorial font-semibold italic">
              feeling.
            </span>
          </h1>
        </div>
      </Container>

      {/* Bottom Row: Subcopy Left + Split CTA Right (matching reference layout) */}
      <Container className="relative z-10 mt-8 md:mt-auto md:pt-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-lg space-y-4">
            <p className="text-base leading-relaxed font-semibold text-[#111111]/95 sm:text-lg">
              Filmmaker &amp; visual storyteller crafting atmospheric shoots,
              cinematography, and edits built to linger.
            </p>

            <a
              href="#editorial-intro"
              aria-label="Scroll to introduction"
              className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[#4D4842] uppercase transition-colors hover:text-[#111111]"
            >
              <span className="relative block h-6 w-[1px] overflow-hidden bg-[#111111]/25">
                <span className="animate-scroll-line absolute inset-x-0 top-0 h-1/2 bg-[#F26118]" />
              </span>
              <span>Scroll</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#selected-work"
              className="rounded-sm bg-[#000000] px-6 py-4 text-xs font-bold tracking-[0.14em] text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26118]"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="rounded-sm bg-[#F26118] px-6 py-4 text-xs font-bold tracking-[0.14em] text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#d95210] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26118]"
            >
              BOOK A SHOOT
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
