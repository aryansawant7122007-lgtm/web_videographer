import { Container } from './ui/Container';
import { Reveal } from './ui/Reveal';

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F3ECE0]/40 py-24 backdrop-blur-[2px] sm:py-32 lg:py-40"
    >
      {/* Background Photo positioned on the right beside the text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full md:w-[65%] lg:w-[58%]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 18%, black 38%, black 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 18%, black 38%, black 100%)',
        }}
      >
        <img
          src="/dji.png"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-[50%_20%]"
        />
        <div className="absolute inset-0 bg-[#F3ECE0]/70 md:bg-transparent" />
      </div>

      <Container className="relative z-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-bold tracking-[0.22em] text-[#F26118] uppercase sm:text-sm">
              About Me
            </p>
            <h2 className="font-display pb-1.5 text-4xl leading-[1.12] font-bold tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
              Hey, I&apos;m{' '}
              <span className="font-serif-editorial font-semibold italic">
                Aryan.
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed font-semibold text-[#111111]/85 sm:text-lg">
              <p>
                I&apos;m a filmmaker and visual storyteller drawn to the quiet
                details that give a scene its weight—how light shifts across a room,
                how movement carries emotion, and how rhythm in the edit turns
                moments into memory.
              </p>
              <p>
                My work spans hands-on cinematography, on-location shoots,
                short-form visual storytelling, and post-production editing.
                Whether behind the camera or in the timeline, I focus on creating
                films that feel intentional, grounded, and emotionally resonant.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
