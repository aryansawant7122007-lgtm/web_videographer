import { ABOUT_MEDIA } from '../data/portfolio';
import { Container } from './ui/Container';
import { Reveal } from './ui/Reveal';

export function About() {
  return (
    <section
      id="about"
      className="border-t border-[#111111]/12 bg-[#F3ECE0]/45 py-20 backdrop-blur-[2px] sm:py-28 lg:py-32"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#D9C3A5]">
              <img
                src={ABOUT_MEDIA.posterSrc}
                alt={ABOUT_MEDIA.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="mb-4 text-xs font-bold tracking-[0.22em] text-[#F26118] uppercase sm:text-sm">
              About Me
            </p>
            <h2 className="font-display text-4xl leading-[1.04] font-bold tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
              Hey, I&apos;m{' '}
              <span className="font-serif-editorial font-semibold italic">
                Aryan.
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed font-medium text-[#4D4842] sm:text-lg">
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
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
