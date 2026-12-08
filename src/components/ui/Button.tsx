import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'light-outline';

interface BaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#F26118] text-[#F3ECE0] border border-[#F26118] hover:bg-[#d95210] hover:border-[#d95210]',
  secondary:
    'bg-[#111111] text-[#F3ECE0] border border-[#111111] hover:bg-[#2a2826]',
  outline:
    'bg-transparent text-[#111111] border border-[#111111]/35 hover:border-[#111111] hover:bg-[#111111]/5',
  'light-outline':
    'bg-transparent text-[#F3ECE0] border border-[#F3ECE0]/45 hover:border-[#F3ECE0] hover:bg-[#F3ECE0]/10',
};

export function Button({
  variant = 'primary',
  children,
  className = '',
  ...props
}: ButtonAsButton | ButtonAsAnchor) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26118]';
  const combined = `${baseClasses} ${VARIANT_CLASSES[variant]} ${className}`;

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorProps } = props as ButtonAsAnchor;
    return (
      <a href={href} className={combined} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button className={combined} {...(props as ButtonAsButton)}>
      {children}
    </button>
  );
}
