import { useEffect, useState } from 'react';
import { Aperture, Menu, X } from 'lucide-react';
import { Container } from './ui/Container';

const NAV_LINKS = [
  { label: 'Work', href: '#selected-work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Packages', href: '#packages' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#111111]/10 bg-[#F3ECE0]/92 text-[#111111] backdrop-blur-md'
          : 'bg-transparent text-[#111111]'
      }`}
    >
      <Container>
        <nav
          aria-label="Primary navigation"
          className="flex h-20 items-center justify-between gap-4"
        >
          <a
            href="#hero"
            onClick={handleLinkClick}
            className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-base font-semibold tracking-tight text-[#111111] transition-opacity hover:opacity-75"
          >
            <Aperture className="h-5 w-5 text-[#111111]" strokeWidth={1.75} />
            <span className="font-display">Aryan Sawant</span>
          </a>

          {/* Reference-style floating pill nav bar */}
          <div className="hidden items-center gap-1 rounded-md border border-[#111111]/10 bg-[#FAF6F0]/92 p-1.5 backdrop-blur-md md:flex">
            <ul className="flex items-center gap-0.5 px-1 lg:gap-1 lg:px-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="whitespace-nowrap rounded-sm px-2 py-2 text-[11px] font-medium tracking-[0.12em] text-[#111111] uppercase transition-colors duration-200 hover:bg-[#111111]/5 hover:text-[#F26118] lg:px-3 lg:tracking-[0.14em]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="whitespace-nowrap rounded-sm bg-[#F26118] px-3.5 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#F3ECE0] uppercase transition-colors duration-200 hover:bg-[#d95210] lg:px-4 lg:tracking-[0.14em]"
            >
              Let&apos;s Work Together
            </a>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#FAF6F0]/85 text-[#111111] backdrop-blur-sm md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </Container>

      {mobileOpen && (
        <div className="border-t border-[#111111]/10 bg-[#F3ECE0] text-[#111111] md:hidden">
          <Container className="py-6">
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    className="block py-2 text-sm font-medium tracking-[0.14em] uppercase transition-colors hover:text-[#F26118]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="inline-flex w-full items-center justify-center rounded-sm bg-[#F26118] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#F3ECE0] uppercase"
                >
                  Let&apos;s Work Together
                </a>
              </li>
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}
