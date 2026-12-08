import { useEffect, useState } from 'react';
import { HERO_MEDIA } from '../data/portfolio';

export function BackgroundVideo() {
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
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F3ECE0]"
    >
      {showFallbackImage ? (
        <img
          src={HERO_MEDIA.posterSrc}
          alt=""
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
        >
          <source src={HERO_MEDIA.videoSrc} type="video/mp4" />
        </video>
      )}

      {/* Subtle warm editorial wash to keep dark typography crisp across all slides */}
      <div className="absolute inset-0 bg-[#F3ECE0]/28" />
    </div>
  );
}
