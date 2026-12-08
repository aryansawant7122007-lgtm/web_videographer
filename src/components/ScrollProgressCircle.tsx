import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollProgressCircle() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)));
      setProgress(pct);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={`Page scroll progress ${progress}%, click to scroll to top`}
      className="fixed bottom-4 left-4 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#111111]/12 bg-[#FAF6F0]/92 text-[#111111] shadow-sm backdrop-blur-md transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26118] sm:bottom-7 sm:left-7 sm:h-12 sm:w-12"
    >
      <svg className="h-full w-full -rotate-90" viewBox="0 0 52 52" aria-hidden="true">
        <circle
          cx="26"
          cy="26"
          r={radius}
          fill="none"
          stroke="rgba(17, 17, 17, 0.14)"
          strokeWidth="3"
        />
        <circle
          cx="26"
          cy="26"
          r={radius}
          fill="none"
          stroke="#F26118"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-[stroke-dashoffset] duration-150 ease-out"
        />
      </svg>
      <ArrowUp className="absolute h-3.5 w-3.5 text-[#111111] sm:h-4 sm:w-4" aria-hidden="true" />
    </button>
  );
}
