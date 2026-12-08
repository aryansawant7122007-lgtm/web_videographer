import { useEffect, useState } from 'react';
import { AlertCircle, Loader2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} video player`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/92 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close video player"
        className="fixed top-4 right-4 z-50 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F3ECE0]/25 bg-[#111111]/80 text-[#F3ECE0] transition-colors hover:border-[#F26118] hover:bg-[#F26118] sm:top-6 sm:right-6"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#000000] ${
          project.aspect === 'portrait'
            ? 'h-[85vh] max-w-[92vw] aspect-[9/16]'
            : 'w-full max-w-5xl aspect-video'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {isLoading && !hasError && (
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#111111]/45 text-[#F3ECE0]">
            <Loader2 className="h-7 w-7 animate-spin text-[#F26118]" />
          </div>
        )}

        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center text-[#F3ECE0]">
            <AlertCircle className="h-8 w-8 text-[#F26118]" />
            <p className="font-display text-base font-medium">
              Unable to play this video in the current browser.
            </p>
          </div>
        ) : (
          <video
            key={project.id}
            className="h-full w-full object-contain"
            controls
            autoPlay
            playsInline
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
  );
}
