import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA } from '../data/portfolio';
import { Container } from './ui/Container';

export function Hero() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const showFallbackImage = prefersReducedMotion || videoFailed;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#F3ECE0] pt-28 pb-10 text-[#111111] sm:pt-32 sm:pb-12"
    >
      {/* Background Video or Fallback Image with Warm Editorial Wash */}
      <div className="absolute inset-0 z-0">
        {showFallbackImage ? (
          <img
            src={HERO_MEDIA.posterSrc}
            alt="Aryan Sawant cinematic showreel still"
            className="h-full w-full object-cover"
          />
        ) : (
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={HERO_MEDIA.posterSrc}
            onError={() => setVideoFailed(true)}
            aria-hidden="true"
          >
            <source src={HERO_MEDIA.videoSrc} type="video/mp4" />
          </video>
        )}

        {/* Warm cream/sand editorial overlay matching reference readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#F3ECE0]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#F3ECE0]/90 via-[#F3ECE0]/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#F3ECE0]/88 via-[#F3ECE0]/40 to-transparent"
        />
      </div>

      {/* Top-Left Headline Block (matching reference layout) */}
      <Container className="relative z-10">
        <div className="max-w-4xl">
          <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#4D4842] uppercase">
            Aryan Sawant — Filmmaker &amp; Visual Storyteller
          </p>
          <h1 className="font-display text-5xl leading-[1.02] font-medium tracking-[-0.03em] text-[#111111] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            Every frame has
            <br />a{' '}
            <span className="font-serif-editorial font-normal italic">
              feeling.
            </span>
          </h1>
        </div>
      </Container>

      {/* Bottom Row: Subcopy Left + Split CTA Right (matching reference layout) */}
      <Container className="relative z-10 mt-auto pt-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-md space-y-4">
            <p className="text-sm leading-relaxed font-normal text-[#111111]/90 sm:text-base">
              Filmmaker &amp; visual storyteller crafting atmospheric shoots,
              cinematography, and edits built to linger.
            </p>

            <a
              href="#editorial-intro"
              aria-label="Scroll to introduction"
              className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.2em] text-[#4D4842] uppercase transition-colors hover:text-[#111111]"
            >
              <span className="relative block h-6 w-[1px] overflow-hidden bg-[#111111]/25">
                <span className="animate-scroll-line absolute inset-x-0 top-0 h-1/2 bg-[#F26118]" />
              </span>
              <span>Scroll</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Reference split button: Dark rectangle + Accent orange arrow box */}
            <a
              href="#selected-work"
              className="group inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26118]"
            >
              <span className="rounded-sm bg-[#111111] px-6 py-4 text-xs font-semibold tracking-[0.14em] text-[#F3ECE0] uppercase transition-colors duration-200 group-hover:bg-[#2a2826]">
                View My Work
              </span>
              <span className="flex h-[48px] w-[48px] items-center justify-center rounded-sm bg-[#F26118] text-[#F3ECE0] transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            <a
              href="#contact"
              className="rounded-sm border border-[#111111]/30 bg-[#F3ECE0]/70 px-5 py-4 text-xs font-semibold tracking-[0.14em] text-[#111111] uppercase backdrop-blur-sm transition-colors duration-200 hover:border-[#111111] hover:bg-[#F3ECE0]"
            >
              Let&apos;s Work Together
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
