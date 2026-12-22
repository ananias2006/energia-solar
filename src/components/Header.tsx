import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onSimulateClick: () => void;
}

const NAV_LINKS = [
  { href: '#economia', label: 'Economia' },
  { href: '#solucoes', label: 'Serviços' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#projetos', label: 'Projetos' },
] as const;

export function Header({ onSimulateClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b text-white ${
        scrolled
          ? 'bg-[#050C1A]/94 backdrop-blur-md border-white/12 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'bg-gradient-to-b from-[#040A16]/72 via-[#040A16]/30 to-transparent border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-3">
        <a
          href="#hero"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md whitespace-nowrap shrink-0"
          aria-label="Hermes Eletric - Início"
        >
          <BrandLogo />
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/85 hover:text-sky-300 transition-colors relative py-1 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-sky-400 hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-xs"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onSimulateClick}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0B5ED7] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#1A6FE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Simular Economia
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="md:hidden border-t border-white/10 bg-[#050C1A]/98 backdrop-blur-xl px-6 py-5">
          <nav className="flex flex-col gap-1" aria-label="Menu mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 text-base font-medium text-white/90 hover:text-sky-300 border-b border-white/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onSimulateClick();
              }}
              className="mt-4 w-full inline-flex items-center justify-center rounded-lg bg-[#0B5ED7] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#1A6FE8] transition-colors cursor-pointer"
            >
              Simular Economia
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
