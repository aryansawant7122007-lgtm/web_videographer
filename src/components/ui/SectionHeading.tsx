import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#F26118] sm:text-sm">
        {eyebrow}
      </p>
      <h2 className="font-display pb-1.5 text-4xl leading-[1.12] font-bold tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed font-medium text-[#4D4842] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
