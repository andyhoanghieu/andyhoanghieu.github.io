import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { RiveHotspotCard } from '../../data/about';
import { soundManager } from '../../lib/audio';
import { CloseXSvg } from '../icons/Icons';
import { SlidingUnderline } from '../ui/SlidingUnderline';

interface RiveInfoPanelProps {
  card: RiveHotspotCard | null;
  onClose: () => void;
}

/**
 * `RiveInfoPanel`:
 * Draggable white `#FFF` editorial card that rises from bottom with alternating ±4deg tilt.
 */
export const RiveInfoPanel: React.FC<RiveInfoPanelProps> = ({ card, onClose }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [displayed, setDisplayed] = useState<RiveHotspotCard | null>(card);
  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440));
  const tiltSignRef = useRef(1);
  const openStateRef = useRef(false);

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Draggable card interaction (3px threshold)
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !displayed) return;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let baseX = 0;
    let baseY = 0;

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if ((e.target as HTMLElement | null)?.closest('button, a')) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      baseX = Number(gsap.getProperty(el, 'x')) || 0;
      baseY = Number(gsap.getProperty(el, 'y')) || 0;
      el.style.cursor = 'grabbing';
      el.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) < 3) return;
      moved = true;
      gsap.set(el, { x: baseX + dx, y: baseY + dy });
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = 'grab';
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
    };
  }, [displayed]);

  // GSAP open / switch / close choreography
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    if (card) {
      document.documentElement.dataset.riveInfoPanelActive = 'true';
      tiltSignRef.current *= -1;
      const tilt = tiltSignRef.current * 4;

      if (openStateRef.current && displayed && displayed.trigger !== card.trigger) {
        gsap.killTweensOf(el);
        gsap.to(el, {
          y: '110vh',
          rotation: 0,
          duration: 0.46,
          ease: 'power2.in',
          onComplete: () => {
            setDisplayed(card);
            gsap.set(el, { x: 0, y: '110vh', autoAlpha: 1, display: 'block' });
            gsap.to(el, {
              y: 0,
              rotation: tilt,
              duration: 0.74,
              ease: 'power3.out'
            });
          }
        });
      } else {
        setDisplayed(card);
        openStateRef.current = true;
        gsap.killTweensOf(el);
        gsap.set(el, { display: 'block', x: 0, y: '110vh', rotation: 0, autoAlpha: 1 });
        gsap.to(el, {
          y: 0,
          rotation: tilt,
          duration: 0.94,
          ease: 'power3.out'
        });
      }
    } else if (openStateRef.current) {
      delete document.documentElement.dataset.riveInfoPanelActive;
      openStateRef.current = false;
      gsap.killTweensOf(el);
      gsap.to(el, {
        y: '110vh',
        rotation: 0,
        autoAlpha: 0,
        duration: 0.52,
        ease: 'power2.in',
        onComplete: () => {
          gsap.set(el, { display: 'none' });
          setDisplayed(null);
        }
      });
    }
  }, [card]);

  useEffect(() => {
    if (!card) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.play('scroll', 150);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [card, onClose]);

  const isMobile = vw < 1200;
  const is1440 = vw >= 1200 && vw < 1800;
  const isXl = vw >= 2200;

  return (
    <div
      ref={wrapRef}
      style={{
        display: 'none',
        position: 'fixed',
        zIndex: 14,
        left: isMobile ? '32px' : isXl ? '400px' : is1440 ? '176px' : '135px',
        right: isMobile ? '32px' : undefined,
        top: isMobile ? '96px' : '50%',
        transform: isMobile ? undefined : 'translateY(-50%)',
        width: isMobile ? undefined : isXl ? '500px' : is1440 ? '400px' : '403px',
        backgroundColor: '#FFFFFF',
        boxShadow: '-2px 4px 4px 0 rgba(0, 0, 0, 0.23)',
        cursor: 'grab',
        willChange: 'transform, opacity'
      }}
    >
      {displayed && (
        <div className="flex flex-col" style={{ padding: '16px', gap: '28px' }}>
          <img
            src={displayed.image}
            alt={displayed.title}
            draggable={false}
            style={{
              width: '100%',
              aspectRatio: '4 / 3',
              objectFit: 'cover',
              display: 'block'
            }}
          />

          <div className="flex flex-col" style={{ padding: '0 16px', gap: '24px' }}>
            <h3
              className="font-display m-0 uppercase"
              style={{
                color: 'rgb(24, 24, 24)',
                letterSpacing: '0.01em',
                fontSize: isMobile ? '23px' : isXl ? '38px' : '30px',
                lineHeight: is1440 ? '1.1em' : '1em'
              }}
            >
              {displayed.title}
            </h3>

            <p
              className="ui-preset m-0 whitespace-pre-line"
              style={{
                color: 'rgb(24, 24, 24)',
                lineHeight: '137%'
              }}
            >
              {displayed.body}
            </p>
          </div>

          <div className="flex justify-end" style={{ padding: '0 16px 16px 16px' }}>
            <button
              type="button"
              data-rive-info-panel-close="true"
              onClick={() => {
                soundManager.play('scroll', 150);
                onClose();
              }}
              className="ui-preset inline-flex cursor-pointer items-center border-0 bg-transparent p-0 text-black"
              style={{ gap: vw <= 1512 ? '4px' : '8px' }}
            >
              <SlidingUnderline mode="hover-only" color="#000000" gap={1}>
                Close
              </SlidingUnderline>
              <CloseXSvg size={11} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
