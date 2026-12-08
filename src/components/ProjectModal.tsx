import { useEffect, useState } from 'react';
import { AlertCircle, ArrowUpRight, Loader2, MessageCircle, Play, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/contact';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onInquireProject: (projectTitle: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onSelectProject,
  onInquireProject,
}: ProjectModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsLoading(false);
    setHasError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const relatedProjects = project.relatedIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is ProjectItem => Boolean(p));

  const whatsappUrl = buildWhatsAppUrl({
    selectedProject: project.title,
    projectType: project.category,
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/85 p-4 backdrop-blur-sm sm:p-6 lg:p-10"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-[#111111]/15 bg-[#F3ECE0] text-[#111111]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#111111]/12 bg-[#F3ECE0]/95 px-5 py-4 backdrop-blur-sm sm:px-8">
          <div>
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#F26118] uppercase">
              {project.category} · {project.year}
            </p>
            <h2
              id="project-modal-title"
              className="font-display mt-0.5 text-xl font-semibold tracking-tight sm:text-2xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#111111]/20 text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#F3ECE0]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Video Player Area */}
        <div className="relative bg-[#111111]">
          <div
            className={`relative mx-auto flex items-center justify-center ${
              project.aspect === 'portrait'
                ? 'max-h-[70vh] aspect-[9/16]'
                : 'aspect-video w-full'
            }`}
          >
            {isLoading && !hasError && (
              <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#111111]/45 text-[#F3ECE0]">
                <Loader2 className="h-7 w-7 animate-spin text-[#F26118]" />
                <span className="text-xs tracking-[0.16em] uppercase">
                  Loading film
                </span>
              </div>
            )}

            {hasError ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center text-[#F3ECE0]">
                <AlertCircle className="h-8 w-8 text-[#F26118]" />
                <p className="font-display text-base font-medium">
                  Unable to play this video in the current browser.
                </p>
                <p className="max-w-md text-xs text-[#D9C3A5]">
                  Source: {project.originalFile}
                </p>
              </div>
            ) : (
              <video
                key={project.id}
                className="h-full w-full object-contain"
                controls
                playsInline
                preload="none"
                poster={project.posterSrc}
                onLoadedData={() => setIsLoading(false)}
                onCanPlay={() => setIsLoading(false)}
                onWaiting={() => setIsLoading(true)}
                onPlaying={() => setIsLoading(false)}
                onError={() => {
                  setIsLoading(false);
                  setHasError(true);
                }}
              >
                <source src={project.videoSrc} type="video/mp4" />
              </video>
            )}
          </div>
        </div>

        {/* Project Details */}
        <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-[#4D4842] uppercase">
              Project Notes
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#111111]">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onInquireProject(project.title)}
                className="inline-flex cursor-pointer items-center gap-2 bg-[#F26118] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#F3ECE0] uppercase transition-colors hover:bg-[#d95210]"
              >
                Inquire About {project.title}
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#111111]/30 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#111111] uppercase transition-colors hover:border-[#111111] hover:bg-[#111111]/5"
              >
                <MessageCircle className="h-4 w-4 text-[#F26118]" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-5 border-t border-[#111111]/12 pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <dt className="text-[11px] font-medium tracking-[0.16em] text-[#4D4842] uppercase">
                Category
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#111111]">
                {project.category}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium tracking-[0.16em] text-[#4D4842] uppercase">
                Year
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#111111]">
                {project.year}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[11px] font-medium tracking-[0.16em] text-[#4D4842] uppercase">
                Role
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#111111]">
                {project.role}
              </dd>
            </div>
          </dl>
        </div>

        {/* Related Frames */}
        {relatedProjects.length > 0 && (
          <div className="border-t border-[#111111]/12 bg-[#D9C3A5]/35 px-6 py-6 sm:px-8">
            <p className="mb-4 text-xs font-medium tracking-[0.18em] text-[#4D4842] uppercase">
              Related Frames
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {relatedProjects.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectProject(rel)}
                  className="group flex cursor-pointer items-center gap-4 border border-[#111111]/12 bg-[#F3ECE0] p-3 text-left transition-colors hover:border-[#F26118]"
                >
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden bg-[#111111]">
                    <img
                      src={rel.posterSrc}
                      alt={rel.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-[#111111]/25 text-[#F3ECE0]">
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </span>
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-[#111111] group-hover:text-[#F26118]">
                      {rel.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#4D4842]">
                      {rel.category} · {rel.duration}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
