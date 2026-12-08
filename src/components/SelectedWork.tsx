import { Play } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { Container } from './ui/Container';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

interface SelectedWorkProps {
  onSelectProject: (project: ProjectItem) => void;
}

const BENTO_PLACEMENT: Record<string, string> = {
  'project-1': 'md:col-span-2 lg:col-start-1 lg:col-span-2 lg:row-start-1',
  'project-2': 'lg:col-start-3 lg:row-start-1',
  'project-3': 'lg:col-start-1 lg:row-start-2',
  'project-4': 'lg:col-start-2 lg:row-start-2',
  'project-5': 'md:col-span-2 lg:col-start-1 lg:col-span-2 lg:row-start-3',
  'project-6': 'lg:col-start-3 lg:row-start-2 lg:row-span-2',
  'project-7': 'lg:col-start-1 lg:row-start-4',
  'project-8': 'lg:col-start-2 lg:row-start-4',
  'project-9': 'lg:col-start-3 lg:row-start-4',
};

export function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  return (
    <section
      id="selected-work"
      className="bg-[#F3ECE0]/40 py-20 backdrop-blur-[2px] sm:py-28 lg:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="My Work"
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

          <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => {
              const isLandscape = project.aspect === 'landscape';
              const isTallBento = project.id === 'project-6';
              const placementClass = BENTO_PLACEMENT[project.id] || 'col-span-1';

              return (
                <article
                  key={project.id}
                  className={`group flex flex-col ${placementClass}`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F26118]"
                    aria-label={`Play ${project.title} (${project.category})`}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#D9C3A5]/40 ${
                        isLandscape
                          ? 'aspect-[16/9]'
                          : isTallBento
                            ? 'aspect-[4/5] lg:flex-1 lg:aspect-auto'
                            : 'aspect-[4/5]'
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

                    <div className="mt-4 pb-2">
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#111111] transition-colors duration-200 group-hover:text-[#F26118] sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-[#4D4842] uppercase">
                        {project.category} · {project.role}
                      </p>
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
