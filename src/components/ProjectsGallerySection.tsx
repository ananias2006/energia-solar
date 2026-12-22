import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Maximize2, MessageSquare } from 'lucide-react';
import { COMPANY, GALLERY_ITEMS, type GalleryItem } from '../data/content';
import { buildWhatsAppUrl } from '../utils/solarCalc';
import { RevealText } from './RevealText';

interface ProjectsGallerySectionProps {
  onOpenLightbox: (item: GalleryItem) => void;
}

export function ProjectsGallerySection({ onOpenLightbox }: ProjectsGallerySectionProps) {
  const trackWrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const wrapper = trackWrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) {
        ticking = false;
        return;
      }
      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      setProgress(raw);

      const maxTranslate = Math.max(0, track.scrollWidth - window.innerWidth + 48);
      track.style.transform = `translate3d(${-raw * maxTranslate}px, 0, 0)`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    `Olá! Vi as áreas de atuação e projetos no site da ${COMPANY.legalName} e gostaria de solicitar um orçamento.`
  );

  return (
    <div id="projetos" className="relative z-[15] bg-transparent text-white">
      <section className="relative overflow-x-clip bg-transparent">
        <div className="mx-auto max-w-[1240px] px-6 pt-24 pb-8 sm:pt-32 sm:pb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-t border-white/15 pt-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-sky-300 mb-4">
                Engenharia e Aplicações Técnicas
              </p>
              <h2 className="font-display text-[clamp(1.95rem,3.6vw,3.3rem)] font-bold tracking-tight text-white leading-[1.08] max-w-2xl text-balance">
                <RevealText text="ENERGIA SOLAR, EFICIÊNCIA E INFRAESTRUTURA PARA MOBILIDADE ELÉTRICA." />
              </h2>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-lg border border-white/20 bg-white/5 backdrop-blur-md px-5 py-3 text-xs font-semibold text-white transition-colors hover:border-sky-400 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <MessageSquare className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>Solicitar Orçamento no WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Panoramic Horizontal Scroll Track */}
      <div
        ref={trackWrapperRef}
        className="relative h-[340vh] md:h-[380vh] w-full"
        aria-label="Galeria panorâmica de projetos reais Hermes do Prado Nogueira"
      >
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-center">
          <div
            ref={trackRef}
            className="flex items-center gap-5 sm:gap-8 lg:gap-10 pl-4 sm:pl-8 lg:pl-16 pr-12 will-change-transform"
          >
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.id}
                className="group relative shrink-0 w-[90vw] sm:w-[78vw] lg:w-[68vw] h-[64dvh] sm:h-[70vh] lg:h-[74vh] bg-[#061229] rounded-2xl overflow-hidden border border-white/10"
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(item)}
                  aria-label={`Ampliar foto: ${item.title}`}
                  className="relative block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
                >
                  {item.fit === 'contain' ? (
                    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#061229]">
                      <img
                        src={item.imageUrl}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center scale-110 blur-2xl opacity-30"
                      />
                      <div className="relative z-[2] flex-1 min-h-0 w-full flex items-center justify-center p-4 sm:p-6 pt-5 sm:pt-7 pb-2">
                        <img
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="max-h-full max-w-full w-auto h-auto rounded-xl object-contain shadow-[0_18px_50px_rgba(0,0,0,0.55)] ring-1 ring-white/15 transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                      </div>
                      <figcaption className="relative z-10 shrink-0 flex items-end justify-between gap-4 sm:gap-6 px-6 sm:px-10 py-5 sm:py-6 bg-gradient-to-t from-[#040A16] via-[#040A16]/90 to-transparent">
                        <div className="max-w-xl">
                          <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300">
                            {item.index} · {item.category}
                          </span>
                          <p className="mt-1 font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight">
                            {item.title}
                          </p>
                          <p className="mt-1.5 text-xs sm:text-sm text-white/85 leading-relaxed line-clamp-2 sm:line-clamp-none">
                            {item.description}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm text-white transition-colors duration-200 group-hover:bg-[#0B5ED7]"
                        >
                          <Maximize2 className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </figcaption>
                    </div>
                  ) : (
                    <>
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="relative z-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#040A16]/92 via-[#040A16]/32 to-transparent"
                      />
                      <figcaption className="absolute inset-x-6 sm:inset-x-10 bottom-6 sm:bottom-8 z-10 flex items-end justify-between gap-4 sm:gap-6">
                        <div className="max-w-xl">
                          <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300">
                            {item.index} · {item.category}
                          </span>
                          <p className="mt-1.5 font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight">
                            {item.title}
                          </p>
                          <p className="mt-2 text-xs sm:text-sm text-white/85 leading-relaxed line-clamp-2 sm:line-clamp-none">
                            {item.description}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm text-white transition-colors duration-200 group-hover:bg-[#0B5ED7]"
                        >
                          <Maximize2 className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </figcaption>
                    </>
                  )}
                </button>
              </figure>
            ))}
          </div>

          <div className="mx-auto mt-5 w-full max-w-[1240px] px-6 sm:px-8">
            <div className="h-[2px] w-full bg-white/15 overflow-hidden rounded-full">
              <div
                className="h-full w-full origin-left bg-sky-400 will-change-transform"
                style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
