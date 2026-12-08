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
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-[#F26118]">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl leading-[1.06] font-semibold tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4D4842] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
