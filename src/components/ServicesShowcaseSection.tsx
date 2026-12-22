import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/content';
import { RevealText } from './RevealText';

interface ServicesShowcaseSectionProps {
  onConsultService: (formServiceValue: string) => void;
}

export function ServicesShowcaseSection({ onConsultService }: ServicesShowcaseSectionProps) {
  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [stageProgress, setStageProgress] = useState(0);
  const manualOverrideUntilRef = useRef(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const el = stageContainerRef.current;
        if (!el) {
          ticking = false;
          return;
        }
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        setStageProgress(progress);

        if (Date.now() > manualOverrideUntilRef.current) {
          const nextIdx = Math.min(
            SERVICES.length - 1,
            Math.floor(progress * SERVICES.length)
          );
          setActiveIndex(nextIdx);
        }
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleSelectService = (idx: number) => {
    setActiveIndex(idx);
    manualOverrideUntilRef.current = Date.now() + 900;

    const el = stageContainerRef.current;
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
      const targetY = top + (scrollable * (idx + 0.35)) / SERVICES.length;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const activeService = SERVICES[activeIndex] ?? SERVICES[0];
  const parallaxOffsetY = (stageProgress - 0.5) * 4;

  return (
    <div id="solucoes" className="relative z-[12] text-white">
      {/* Intro Heading matching reference rhythm */}
      <section className="relative overflow-x-clip bg-transparent text-white">
        <div className="mx-auto max-w-[1240px] px-6 pt-24 pb-12 sm:pt-32 sm:pb-16 text-center">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-sky-400 mb-5">
            Soluções Especializadas · Hermes do Prado Nogueira
          </p>
          <h2 className="font-display text-[clamp(2rem,5vw,4.5rem)] font-bold tracking-tight text-white leading-[1.04] uppercase text-balance">
            <RevealText text="SOLUÇÕES ELÉTRICAS PARA TODO" />
            <br />
            <span className="text-sky-300">
              <RevealText text="TIPO DE PROJETO." delayBase={180} />
            </span>
          </h2>
          <p className="mt-6 text-sm sm:text-base text-white/75 max-w-2xl mx-auto leading-relaxed">
            Da geração solar On-Grid e híbrida à infraestrutura completa para carregamento de veículos elétricos (SAVE), com destaque para eficiência energética e segurança técnica.
          </p>

          {/* Compact quick-overview cards row highlighting all 4 services (with Solar & EV emphasized) */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            {SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => handleSelectService(idx)}
                  className={`group flex flex-col justify-between rounded-xl border p-5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isSelected
                      ? 'bg-[#0B5ED7]/25 border-sky-400/70'
                      : service.featured
                      ? 'bg-[#07152D]/70 border-sky-400/28 hover:border-sky-400/60'
                      : 'bg-[#07152D]/50 border-white/12 hover:border-sky-400/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-300">
                      <span className="font-mono tabular-nums">{service.index}</span>
                      {service.featured ? <span>Destaque</span> : null}
                    </div>
                    <h3 className="mt-2.5 font-display text-base sm:text-lg font-bold text-white leading-snug">
                      {service.shortLabel}
                    </h3>
                    <p className="mt-2 text-xs text-white/75 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 group-hover:text-sky-200">
                    Ver detalhes
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-Screen Sticky Service Stage */}
      <div
        ref={stageContainerRef}
        className="relative h-[280vh] lg:h-[320vh] w-full"
        aria-label="Serviços Hermes do Prado Nogueira em tela cheia"
      >
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#040A16]">
          <div
            className="absolute inset-0 h-full w-full"
            style={{
              maskImage: 'linear-gradient(transparent 0%, black 12%, black 88%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(transparent 0%, black 12%, black 88%, transparent 100%)',
            }}
          >
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={service.id}
                  aria-hidden={!isActive}
                  className="absolute inset-0 h-full w-full transition-opacity duration-700 ease-out will-change-transform"
                  style={{
                    opacity: isActive ? 1 : 0,
                    zIndex: isActive ? 2 : 1,
                  }}
                >
                  <img
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center will-change-transform"
                    style={{
                      transform: `scale(1.08) translate3d(0px, ${parallaxOffsetY}%, 0px)`,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040A16]/94 via-[#040A16]/40 to-[#040A16]/48"
                  />
                </div>
              );
            })}
          </div>

          {/* Right-side service selector tabs */}
          <div className="absolute top-20 right-4 sm:top-28 sm:right-10 z-20 flex flex-col items-end gap-1.5 sm:gap-2">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => handleSelectService(idx)}
                  aria-pressed={isActive}
                  className={`flex items-center gap-2 sm:gap-3 py-1.5 text-[10px] sm:text-xs font-semibold tracking-[0.16em] uppercase transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded ${
                    isActive ? 'text-sky-300' : 'text-white/60 hover:text-white/95'
                  }`}
                >
                  <span className="whitespace-nowrap">
                    {service.index} · {service.shortLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-[2px] transition-all duration-300 ${
                      isActive ? 'w-6 sm:w-9 bg-sky-400' : 'w-2.5 sm:w-3.5 bg-white/30'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Bottom details + action CTA */}
          <div className="absolute inset-x-0 bottom-0 z-20 mx-auto max-w-[1240px] px-5 sm:px-8 pb-10 sm:pb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-10">
            <div className="max-w-2xl space-y-2.5 sm:space-y-4">
              <span className="block font-mono text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-sky-300 uppercase tabular-nums">
                {activeService.kicker}
              </span>
              <h3 className="font-display text-3xl sm:text-5xl xl:text-[3.4rem] font-bold tracking-tight text-white leading-[1.05]">
                {activeService.title}
              </h3>
              <p className="text-sm sm:text-lg text-white/90 leading-relaxed max-w-xl">
                {activeService.description}
              </p>
              <p className="text-xs sm:text-sm font-medium text-sky-200/90">
                {activeService.highlightNote}
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onConsultService(activeService.formServiceValue)}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#0B5ED7] px-6 py-3.5 sm:px-7 sm:py-4 text-xs sm:text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1A6FE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_12px_36px_rgba(11,94,215,0.45)]"
              >
                <span>Consultar projeto</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
