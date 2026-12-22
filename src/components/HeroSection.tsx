import { useEffect, useRef, useState } from 'react';
import { COMPANY, HERO_PILLARS } from '../data/content';
import { RevealText } from './RevealText';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const targetTimeRef = useRef(0);
  const durationRef = useRef(0);
  const scrollProgressRef = useRef(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;

    let rafId = 0;
    let isSeeking = false;
    let pendingSeek = false;
    let disposed = false;

    const getScrollProgress = () => {
      const el = sectionRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      return Math.min(1, Math.max(0, -rect.top / totalScrollable));
    };

    const seekToTarget = () => {
      if (disposed || !video) return;
      const duration = durationRef.current || video.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;

      const clampedTarget = Math.min(Math.max(0, targetTimeRef.current), Math.max(0, duration - 0.04));
      if (video.seeking) {
        pendingSeek = true;
        return;
      }

      const delta = Math.abs(video.currentTime - clampedTarget);
      if (delta < 0.02) {
        return;
      }

      isSeeking = true;
      try {
        video.currentTime = clampedTarget;
      } catch {
        isSeeking = false;
      }
    };

    const tick = () => {
      if (disposed) return;
      const progress = scrollProgressRef.current;
      const duration = durationRef.current || video.duration;

      if (Number.isFinite(duration) && duration > 0) {
        const desiredTime = progress * Math.max(0, duration - 0.04);
        // Smooth exponential damping for silky scroll scrubbing
        const diff = desiredTime - targetTimeRef.current;
        if (Math.abs(diff) < 0.008) {
          targetTimeRef.current = desiredTime;
        } else {
          targetTimeRef.current += diff * 0.24;
        }

        if (!isSeeking && video.readyState >= 2) {
          seekToTarget();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration;
        const initialProgress = getScrollProgress();
        scrollProgressRef.current = initialProgress;
        targetTimeRef.current = initialProgress * Math.max(0, video.duration - 0.04);
        seekToTarget();
      }
    };

    const handleSeeked = () => {
      isSeeking = false;
      if (pendingSeek) {
        pendingSeek = false;
        seekToTarget();
      }
    };

    const updateProgress = () => {
      const next = getScrollProgress();
      scrollProgressRef.current = next;
      setScrollProgress(next);
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('loadeddata', handleLoadedMetadata);
    video.addEventListener('seeked', handleSeeked);
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    // Prime media decoder cleanly (unlocks frame scrubbing on Safari/mobile) and pause so scroll owns playback
    const primePlayback = video.play();
    if (primePlayback && typeof primePlayback.then === 'function') {
      primePlayback
        .then(() => {
          if (disposed) return;
          video.pause();
          handleLoadedMetadata();
        })
        .catch(() => {
          video.pause();
          handleLoadedMetadata();
        });
    } else {
      video.pause();
    }

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    updateProgress();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('loadeddata', handleLoadedMetadata);
      video.removeEventListener('seeked', handleSeeked);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Scroll choreography matching the reference sticky hero:
  // 0.00 - 0.14: Clean full-screen cinematic video with subtle "Role para explorar" cue
  // 0.14 - 0.56: Scrim deepens, headline, subtitle & CTAs emerge as video scrubs with scroll
  // 0.44 - 0.86: 4 numbered service pillars anchor the lower frame
  // 0.86 - 1.00: Smooth gentle fade out into #economia
  const scrimOpacity = Math.min(1, Math.max(0, (scrollProgress - 0.08) * 2.2));
  const explorePromptOpacity = Math.max(0, 1 - scrollProgress * 7);

  const headlineIn = Math.min(1, Math.max(0, (scrollProgress - 0.12) / 0.22));
  const headlineOut = scrollProgress > 0.78 ? Math.max(0, 1 - (scrollProgress - 0.78) / 0.18) : 1;
  const headlineOpacity = headlineIn * headlineOut;
  const headlineTranslate = (1 - headlineIn) * 32 - (scrollProgress > 0.78 ? (scrollProgress - 0.78) * 40 : 0);

  const pillarsIn = Math.min(1, Math.max(0, (scrollProgress - 0.34) / 0.22));
  const pillarsOut = scrollProgress > 0.8 ? Math.max(0, 1 - (scrollProgress - 0.8) / 0.16) : 1;
  const pillarsOpacity = pillarsIn * pillarsOut;

  const videoFadeOut = scrollProgress > 0.88 ? Math.max(0.08, 1 - (scrollProgress - 0.88) / 0.12) : 1;
  const videoScale = 1 + scrollProgress * 0.06;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[280vh] sm:h-[330vh] w-full bg-transparent"
      aria-label="Apresentação Hermes do Prado Nogueira"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#040A16]">
        {/* Exact frame-0 poster fallback so there is zero flash before video decode */}
        <img
          src={COMPANY.heroPosterUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 z-0 h-full w-full object-cover object-center will-change-transform"
          style={{
            opacity: videoFadeOut,
            transform: `scale(${videoScale})`,
          }}
        />

        {/* Scroll-scrubbed video provided by user */}
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          poster={COMPANY.heroPosterUrl}
          aria-hidden="true"
          className="relative z-[1] block h-full w-full object-cover object-center contrast-[1.06] saturate-[1.08] brightness-[1.02] will-change-transform"
          style={{
            opacity: videoFadeOut,
            transform: `scale(${videoScale})`,
          }}
        >
          <source src={COMPANY.heroVideoUrl} type="video/mp4" />
          <source src={COMPANY.heroVideoFallbackUrl} type="video/mp4" />
        </video>

        {/* Subtle blue radial vignette matching the reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, transparent 56%, rgba(4, 10, 22, 0.44) 100%)',
          }}
        />

        {/* Dynamic contrast scrim fading in as user scrolls */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-[#040A16]/94 via-[#040A16]/52 to-[#040A16]/32 transition-opacity duration-150"
          style={{ opacity: scrimOpacity }}
        />

        {/* Scroll hint placed cleanly at bottom-center on opening screen (like reference) */}
        <div
          className="pointer-events-none absolute bottom-8 left-5 sm:bottom-9 sm:left-1/2 sm:-translate-x-1/2 z-20 flex flex-row sm:flex-col items-center gap-2.5 sm:gap-2 text-white/95 transition-opacity duration-200"
          style={{ opacity: explorePromptOpacity }}
          aria-hidden="true"
        >
          <span className="text-[11px] font-semibold tracking-[0.22em] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] whitespace-nowrap">
            Role para explorar
          </span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/60 bg-[#040A16]/35 backdrop-blur-xs p-1">
            <span className="h-1.5 w-1 rounded-full bg-sky-400 animate-bounce" />
          </span>
        </div>

        {/* Main headline overlay — emerges cleanly as user scrolls through the video */}
        <div
          className={`absolute inset-0 z-20 flex items-end sm:items-center px-5 sm:px-12 lg:px-20 pb-28 sm:pb-24 ${
            headlineOpacity > 0.25 ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
          style={{
            opacity: headlineOpacity,
            transform: `translate3d(0px, ${headlineTranslate}px, 0px)`,
          }}
        >
          <div className="mx-auto w-full max-w-[1200px]">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-sky-300 mb-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              Hermes do Prado Nogueira · Prestação de Serviços
            </p>
            <h1 className="font-display text-[clamp(2rem,4.9vw,4.35rem)] font-extrabold tracking-[-0.025em] text-white leading-[1.03] max-w-4xl drop-shadow-[0_8px_32px_rgba(0,0,0,0.72)] text-balance">
              <RevealText text="ENERGIA INTELIGENTE" immediate delayBase={40} />
              <br />
              <span className="text-sky-300">
                <RevealText text="PARA O SEU PROJETO." immediate delayBase={220} />
              </span>
            </h1>
            <p className="mt-4 sm:mt-5 max-w-2xl text-sm sm:text-base text-white/90 font-medium leading-relaxed drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
              Sistemas de energia solar On-Grid e híbridos, gerenciamento de energia elétrica, estudos de demanda com laudos técnicos e infraestrutura SAVE para veículos elétricos.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href="#economia"
                className="inline-flex items-center justify-center rounded-lg bg-[#0B5ED7] px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#1A6FE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 shadow-[0_12px_32px_rgba(11,94,215,0.45)] whitespace-nowrap"
              >
                Simular Economia
              </a>
              <a
                href="#solucoes"
                className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-[#040A16]/50 backdrop-blur-md px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap"
              >
                Conhecer Serviços
              </a>
            </div>
          </div>
        </div>

        {/* 4 numbered service pillars anchored at bottom of hero stage */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-5 sm:px-12 lg:px-20 pb-7 sm:pb-10"
          style={{ opacity: pillarsOpacity }}
        >
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-5 border-t border-white/25 pt-5 lg:pr-28">
              {HERO_PILLARS.map((pillar) => (
                <div key={pillar.index} className="flex flex-col gap-1">
                  <span className="font-mono text-xs font-medium text-sky-300 tabular-nums drop-shadow">
                    {pillar.index}
                  </span>
                  <p className="font-display text-sm lg:text-[15px] font-bold text-white tracking-tight leading-snug drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                    {pillar.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vertical scroll progress indicator on right edge */}
        <div
          className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 z-20 hidden sm:flex flex-col items-center"
          aria-hidden="true"
          style={{ opacity: Math.min(1, scrollProgress * 8) }}
        >
          <div className="h-24 w-[2px] bg-white/25 rounded-full overflow-hidden">
            <div
              className="w-full bg-sky-400 rounded-full origin-top"
              style={{ height: '100%', transform: `scaleY(${Math.max(0.06, scrollProgress)})` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
