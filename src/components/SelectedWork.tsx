import { Play } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { Container } from './ui/Container';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

interface SelectedWorkProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  return (
    <section
      id="selected-work"
      className="bg-[#F3ECE0]/40 py-20 backdrop-blur-[1px] sm:py-28 lg:py-32"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title={
              <>
                Frames in{' '}
                <span className="font-serif-editorial font-normal italic">
                  motion.
                </span>
              </>
            }
            subtitle="A curated archive of uploaded reels and visual studies. Select any frame to watch in full."
          />
          <p className="text-xs font-medium tracking-[0.18em] text-[#4D4842] uppercase">
            {PROJECTS.length} Films
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => {
            const isLandscape = project.aspect === 'landscape';
            return (
              <article
                key={project.id}
                className={`group ${isLandscape ? 'md:col-span-2' : 'col-span-1'}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F26118]"
                  aria-label={`Play ${project.title} (${project.category})`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#D9C3A5]/40 ${
                      isLandscape ? 'aspect-[16/9]' : 'aspect-[4/5]'
                    }`}
                  >
                    <img
                      src={project.posterSrc}
                      alt={`${project.title} — ${project.category}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#111111]/15 transition-colors duration-300 group-hover:bg-[#111111]/35"
                    />

                    <div className="absolute right-4 bottom-4 flex h-11 w-11 items-center justify-center border border-[#F3ECE0]/60 bg-[#111111]/65 text-[#F3ECE0] backdrop-blur-sm transition-all duration-300 group-hover:border-[#F26118] group-hover:bg-[#F26118]">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </div>

                    <span className="absolute top-4 left-4 bg-[#111111]/70 px-2.5 py-1 text-[11px] font-medium tracking-[0.14em] text-[#F3ECE0] uppercase backdrop-blur-sm">
                      {project.duration}
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#111111]/12 pb-4">
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#111111] transition-colors duration-200 group-hover:text-[#F26118] sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-[#4D4842] uppercase">
                        {project.category} · {project.role}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-bold tracking-[0.14em] text-[#4D4842]">
                      {project.year}
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
