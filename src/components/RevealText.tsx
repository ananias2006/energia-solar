import { useEffect, useRef, useState } from 'react';

interface RevealTextProps {
  text: string;
  className?: string;
  delayBase?: number;
  immediate?: boolean;
}

export function RevealText({
  text,
  className = '',
  delayBase = 0,
  immediate = false,
}: RevealTextProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(' ');
  let charCounter = 0;

  return (
    <span ref={ref} aria-label={text} className={className}>
      {words.map((word, wIdx) => {
        const letters = Array.from(word);
        return (
          <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
            {letters.map((char, cIdx) => {
              const delay = Math.min(720, delayBase + charCounter * 16);
              charCounter += 1;
              return (
                <span
                  key={`${char}-${cIdx}`}
                  aria-hidden="true"
                  className="inline-block will-change-transform"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible
                      ? 'translate3d(0, 0, 0) rotate(0deg)'
                      : 'translate3d(0, 0.45em, 0) rotate(3deg)',
                    transitionProperty: 'opacity, transform',
                    transitionDuration: '620ms',
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    transitionDelay: `${delay}ms`,
                  }}
                >
                  {char}
                </span>
              );
            })}
            {wIdx < words.length - 1 ? <span>&nbsp;</span> : null}
          </span>
        );
      })}
    </span>
  );
}
