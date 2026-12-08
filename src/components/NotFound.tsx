import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Button } from './ui/Button';
import { Container } from './ui/Container';

interface NotFoundProps {
  onGoHome: () => void;
}

export function NotFound({ onGoHome }: NotFoundProps) {
  return (
    <main className="flex min-h-screen items-center bg-[#F3ECE0] py-24 text-[#111111]">
      <Container>
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-medium tracking-[0.22em] text-[#F26118] uppercase">
            404 — Frame Not Found
          </p>
          <h1 className="font-display text-4xl leading-[1.04] font-semibold tracking-tight sm:text-6xl">
            This scene isn&apos;t in the{' '}
            <span className="font-serif-editorial font-normal italic">
              final cut.
            </span>
          </h1>
          <p className="mt-6 text-base leading-relaxed text-[#4D4842] sm:text-lg">
            The page you&apos;re looking for doesn&apos;t exist or may have been moved.
            Head back to the portfolio to explore selected work or start a project.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button variant="primary" onClick={onGoHome}>
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
            <Button
              variant="outline"
              href="/#selected-work"
              onClick={(e) => {
                e.preventDefault();
                onGoHome();
                requestAnimationFrame(() => {
                  document
                    .getElementById('selected-work')
                    ?.scrollIntoView({ behavior: 'smooth' });
                });
              }}
            >
              View Selected Work
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}
