import { Container } from './ui/Container';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#F3ECE0]/12 bg-[#111111]/90 py-8 text-[#D9C3A5]/75 backdrop-blur-sm">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 text-xs tracking-[0.14em] uppercase sm:flex-row sm:items-center">
          <p>
            &copy; {year} Aryan Sawant — Filmmaker &amp; Visual Storyteller
          </p>
          <a
            href="#hero"
            className="transition-colors hover:text-[#F26118]"
          >
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  );
}
