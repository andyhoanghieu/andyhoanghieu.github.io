import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { soundManager } from '../../lib/audio';

interface SlidingUnderlineProps {
  children: React.ReactNode;
  mode?: 'always' | 'hover-only';
  color?: string;
  gap?: number;
  className?: string;
  sound?: boolean;
}

/**
 * Dual-bar sliding underline (`withAnimatedEmailTextLines` / `withAnimatedTextLinesHoverOnly`).
 */
export const SlidingUnderline: React.FC<SlidingUnderlineProps> = ({
  children,
  mode = 'always',
  color = 'currentColor',
  gap = 1,
  className = '',
  sound = false
}) => {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const barARef = useRef<HTMLSpanElement>(null);
  const barBRef = useRef<HTMLSpanElement>(null);
  const activeBarRef = useRef<0 | 1>(0);

  useEffect(() => {
    const a = barARef.current;
    const b = barBRef.current;
    if (!a || !b) return;
    if (mode === 'always') {
      gsap.set(a, { xPercent: 0 });
      gsap.set(b, { xPercent: -120 });
      activeBarRef.current = 0;
    } else {
      gsap.set(a, { xPercent: -120 });
      gsap.set(b, { xPercent: -120 });
    }
  }, [mode]);

  const handleEnter = () => {
    if (sound) soundManager.play('hover', 80);
    const a = barARef.current;
    const b = barBRef.current;
    if (!a || !b) return;

    if (mode === 'always') {
      const outBar = activeBarRef.current === 0 ? a : b;
      const inBar = activeBarRef.current === 0 ? b : a;
      activeBarRef.current = activeBarRef.current === 0 ? 1 : 0;
      gsap.killTweensOf([a, b]);
      gsap.fromTo(outBar, { xPercent: 0 }, { xPercent: 120, duration: 0.7, ease: 'power3.out' });
      gsap.fromTo(inBar, { xPercent: -120 }, { xPercent: 0, duration: 0.7, delay: 0.08, ease: 'power3.out' });
    } else {
      gsap.killTweensOf(a);
      gsap.fromTo(a, { xPercent: -120 }, { xPercent: 0, duration: 0.7, ease: 'power3.out' });
    }
  };

  const handleLeave = () => {
    const a = barARef.current;
    const b = barBRef.current;
    if (!a || !b) return;

    if (mode === 'always') {
      const outBar = activeBarRef.current === 0 ? a : b;
      const inBar = activeBarRef.current === 0 ? b : a;
      activeBarRef.current = activeBarRef.current === 0 ? 1 : 0;
      gsap.killTweensOf([a, b]);
      gsap.fromTo(outBar, { xPercent: 0 }, { xPercent: 120, duration: 0.7, ease: 'power3.out' });
      gsap.fromTo(inBar, { xPercent: -120 }, { xPercent: 0, duration: 0.7, delay: 0.08, ease: 'power3.out' });
    } else {
      gsap.killTweensOf(a);
      gsap.to(a, {
        xPercent: 120,
        duration: 0.7,
        ease: 'power2.out',
        onComplete: () => {
          gsap.set(a, { xPercent: -120 });
        }
      });
    }
  };

  return (
    <span
      ref={wrapRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`relative inline-block ${className}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 block overflow-hidden"
        style={{ height: '1px', bottom: `${-gap}px` }}
      >
        <span
          ref={barARef}
          className="absolute block"
          style={{
            inset: '0 -2px',
            backgroundColor: color,
            willChange: 'transform'
          }}
        />
        <span
          ref={barBRef}
          className="absolute block"
          style={{
            inset: '0 -2px',
            backgroundColor: color,
            willChange: 'transform'
          }}
        />
      </span>
    </span>
  );
};
