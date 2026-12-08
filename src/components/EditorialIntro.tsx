import { Container } from './ui/Container';
import { Reveal } from './ui/Reveal';

export function EditorialIntro() {
  return (
    <section
      id="editorial-intro"
      className="border-b border-[#111111]/12 bg-[#F3ECE0]/45 py-20 backdrop-blur-[2px] sm:py-28 lg:py-32"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <p className="mb-5 text-xs font-bold tracking-[0.22em] text-[#F26118] uppercase sm:text-sm">
              Visual Philosophy
            </p>
            <h2 className="font-display text-4xl leading-[1.04] font-bold tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
              Made to make you{' '}
              <span className="font-serif-editorial font-semibold italic">
                feel something.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-base leading-relaxed font-medium text-[#4D4842] sm:text-lg">
              Filmmaking is more than capturing what happens in front of a lens.
              Through deliberate pacing, natural light, and honest sound, every cut
              is shaped to linger long after the screen fades.
            </p>
          </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
