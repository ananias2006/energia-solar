import { useEffect, useRef, useState } from 'react';
import { VALUE_DIFFERENTIATORS } from '../data/content';
import { RevealText } from './RevealText';

const TICKS = Array.from({ length: 48 }, (_, i) => i);

export function DifferentiatorsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="diferenciais"
      ref={sectionRef}
      className="relative overflow-x-clip min-h-[100svh] bg-[#F8FAFC] text-[#0A1120] py-28 sm:py-36 px-6"
      style={{ zIndex: 13 }}
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-start">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0B5ED7] mb-5">
              Na Hermes do Prado Nogueira você encontra
            </p>
            <h2 className="font-display text-[clamp(2.35rem,4.4vw,4rem)] font-bold tracking-tight text-[#0A1120] leading-[1.02] uppercase">
              <RevealText text="HISTÓRIAS" />
              <br />
              <span className="text-[#0B5ED7]">
                <RevealText text="DE VALOR." delayBase={180} />
              </span>
            </h2>
            <p className="mt-6 text-sm sm:text-base text-[#334155] leading-relaxed max-w-sm">
              Tecnologia, eficiência energética e engenharia responsável em cada instalação solar, estudo de demanda e estação SAVE.
            </p>

            {/* Rotating Radial Tick Emblem in Corporate Blue */}
            <div className="mt-10 flex items-center gap-4">
              <div
                aria-hidden="true"
                className="inline-flex items-center justify-center"
                style={{
                  opacity: revealed ? 1 : 0,
                  transform: revealed ? 'rotate(0deg) scale(1)' : 'rotate(-60deg) scale(0.8)',
                  transition: 'transform 900ms cubic-bezier(0.16, 1, 0.3, 1), opacity 550ms ease',
                }}
              >
                <div className="relative h-[84px] w-[84px] flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full hermes-emblem-spin">
                    {TICKS.map((tick) => {
                      const angle = tick * 7.5;
                      const isMajor = tick % 4 === 0;
                      return (
                        <line
                          key={tick}
                          x1="50"
                          y1="5"
                          x2="50"
                          y2={isMajor ? '13' : '10'}
                          stroke="#0B5ED7"
                          strokeWidth={isMajor ? '1.8' : '1.1'}
                          strokeLinecap="round"
                          opacity={isMajor ? 0.95 : 0.42}
                          transform={`rotate(${angle} 50 50)`}
                        />
                      );
                    })}
                  </svg>
                  <span className="font-mono text-xs font-bold tracking-tight text-[#0B5ED7] tabular-nums">
                    95%
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0A1120]">
                  Economia Real
                </span>
                <span className="text-xs text-[#475569] mt-0.5">
                  Eficiência energética e segurança
                </span>
              </div>
            </div>
          </div>

          {/* Right Alternating Numbered List */}
          <div className="lg:col-span-7 border-t border-slate-900/14">
            {VALUE_DIFFERENTIATORS.map((item, idx) => {
              const isEven = idx % 2 === 1;
              return (
                <article
                  key={item.index}
                  className={`border-b border-slate-900/14 py-7 flex items-baseline justify-between gap-6 transition-all duration-500 hover:border-[#0B5ED7] ${
                    isEven ? 'md:pl-12' : 'md:pr-8'
                  }`}
                  style={{
                    opacity: revealed ? 1 : 0,
                    transform: revealed
                      ? 'translate3d(0, 0, 0)'
                      : `translate3d(${isEven ? 18 : -18}px, 0, 0)`,
                    transitionDelay: `${Math.min(480, idx * 45)}ms`,
                  }}
                >
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0A1120]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#334155] leading-relaxed max-w-lg">
                      {item.description}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#0B5ED7] shrink-0 tabular-nums">
                    {item.index}
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
