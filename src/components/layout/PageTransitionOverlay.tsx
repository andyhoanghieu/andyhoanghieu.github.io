import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export interface TransitionState {
  phase: 'idle' | 'entering' | 'exiting';
  label: string;
}

interface PageTransitionOverlayProps {
  state: TransitionState;
  onExitComplete: () => void;
}

/**
 * Runtime curtain transition (`#080808` curtain + uppercase BT Glyphius title).
 */
export const PageTransitionOverlay: React.FC<PageTransitionOverlayProps> = ({ state, onExitComplete }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const panel = panelRef.current;
    const title = titleRef.current;
    if (!wrap || !panel || !title) return;

    gsap.killTweensOf([wrap, panel, title]);

    if (state.phase === 'idle') {
      gsap.set(wrap, { autoAlpha: 0, pointerEvents: 'none' });
      return;
    }

    if (state.phase === 'entering') {
      gsap.set(wrap, { autoAlpha: 1, pointerEvents: 'auto' });
      gsap.set(panel, { y: '100vh', scaleY: 1, transformOrigin: '50% 0%' });
      gsap.set(title, { opacity: 0, clipPath: 'inset(0% 0% 0% 0%)' });

      const tl = gsap.timeline();
      tl.to(panel, { y: '0vh', duration: 0.88, ease: 'power3.inOut' }, 0);
      tl.to(title, { opacity: 1, duration: 0.55, ease: 'power2.out' }, 0.28);
      return;
    }

    if (state.phase === 'exiting') {
      gsap.set(wrap, { autoAlpha: 1, pointerEvents: 'auto' });
      gsap.set(panel, { y: '0vh', scaleY: 1, transformOrigin: '50% 100%' });

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(wrap, { autoAlpha: 0, pointerEvents: 'none' });
          onExitComplete();
        }
      });
      tl.to(title, { opacity: 1, duration: 0.35, ease: 'none' }, 0);
      tl.to(panel, { scaleY: 0, duration: 1.0, ease: 'power3.inOut' }, 0.42);
      tl.to(title, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.0, ease: 'power3.inOut' }, 0.42);
    }
  }, [state, onExitComplete]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="fixed inset-0 flex items-center justify-center overflow-hidden"
      style={{ zIndex: 2147483640, opacity: 0, visibility: 'hidden', pointerEvents: 'none' }}
    >
      <div
        ref={panelRef}
        className="absolute inset-0"
        style={{ backgroundColor: 'rgb(8, 8, 8)', willChange: 'transform' }}
      />
      <div
        ref={titleRef}
        className="font-display relative z-10 max-w-[1200px] px-[24px] py-[0.25em] text-center uppercase text-white text-[32px] leading-[120%] tracking-[0.01em] min-[1200px]:text-[80px] min-[1200px]:leading-[120%] min-[1200px]:tracking-normal min-[2400px]:max-w-[1800px] min-[2400px]:text-[130px]"
        style={{ willChange: 'opacity, clip-path' }}
      >
        {state.label}
      </div>
    </div>
  );
};
