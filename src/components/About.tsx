import { Container } from './ui/Container';
import { Reveal } from './ui/Reveal';

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 sm:py-32 lg:py-40"
    >
      {/* Background Photo */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <img
          src="/dji.png"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F3ECE0]/94 via-[#F3ECE0]/78 to-[#F3ECE0]/25" />
      </div>

      <Container className="relative z-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-bold tracking-[0.22em] text-[#F26118] uppercase sm:text-sm">
              About Me
            </p>
            <h2 className="font-display text-4xl leading-[1.04] font-bold tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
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
