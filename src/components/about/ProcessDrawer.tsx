import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { APPROACH_STEP, PROCESS_STEPS } from '../../data/about';
import { soundManager } from '../../lib/audio';
import { CloseXSvg } from '../icons/Icons';
import { SlidingUnderline } from '../ui/SlidingUnderline';

interface ProcessDrawerProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Draggable frosted-glass `APPROACH & PROCESS` drawer.
 */
export const ProcessDrawer: React.FC<ProcessDrawerProps> = ({ open, onClose }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440));

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Draggable when open (3px threshold, keeps -2deg tilt)
  useEffect(() => {
    const el = panelRef.current;
    if (!el || !open) return;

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
  }, [open]);

  // GSAP open/close animation
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const offY = typeof window !== 'undefined' ? window.innerHeight + 100 : 1000;

    gsap.killTweensOf(el);
    if (open) {
      gsap.to(el, {
        x: 0,
        y: 0,
        rotation: vw < 1200 ? 0 : -2,
        autoAlpha: 1,
        duration: 0.9,
        ease: 'power3.out',
        force3D: true
      });
    } else {
      gsap.to(el, {
        x: 0,
        y: offY,
        rotation: 0,
        autoAlpha: 0,
        duration: 1.15,
        ease: 'power3.out',
        force3D: true
      });
    }
  }, [open, vw]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.play('scroll', 200);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const isMobile = vw < 1200;
  const is1440 = vw >= 1200 && vw < 1800;
  const isXl = vw >= 2200;

  const headingSize = isMobile ? 30 : isXl ? 80 : is1440 ? 48 : 60;
  const innerWidth = isMobile ? undefined : isXl ? 697 : is1440 ? 524 : 571;
  const pad = isMobile ? '24px 24px 78px 24px' : is1440 ? '32px' : '40px';
  const leftGap = isXl ? 57 : is1440 ? 54 : 50;

  return (
    <div
      ref={panelRef}
      aria-label="process"
      data-framer-name="process"
      style={{
        position: 'fixed',
        left: isMobile ? '16px' : '90px',
        right: isMobile ? '16px' : undefined,
        top: isMobile ? '72px' : '95px',
        maxHeight: isMobile ? 'calc(100dvh - 100px)' : 'calc(100vh - 130px)',
        overflowY: 'auto',
        zIndex: 15,
        backgroundColor: 'rgba(201, 201, 201, 0.72)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        boxShadow: '1px 2px 4px 0px rgba(0, 0, 0, 0.35)',
        padding: pad,
        pointerEvents: open ? 'auto' : 'none',
        cursor: open ? 'grab' : 'default',
        opacity: 0,
        visibility: 'hidden',
        transformOrigin: '50% 50%'
      }}
    >
      {/* Close button */}
      <button
        type="button"
        onClick={() => {
          soundManager.play('scroll', 200);
          onClose();
        }}
        className="ui-preset absolute inline-flex cursor-pointer items-center gap-[8px] border-0 bg-transparent p-0 text-[#181818]"
        style={
          isMobile
            ? { right: '24px', bottom: '24px' }
            : { right: is1440 ? '32px' : '40px', top: is1440 ? '32px' : '40px' }
        }
      >
        <SlidingUnderline mode="hover-only" color="#181818" gap={1}>
          Close
        </SlidingUnderline>
        <CloseXSvg size={is1440 ? 12 : 13} />
      </button>

      <div
        className="flex flex-col"
        style={{
          width: innerWidth ? `${innerWidth}px` : '100%',
          gap: isMobile ? '32px' : '48px'
        }}
      >
        {/* Section 1: APPROACH */}
        <div className="flex flex-col gap-[16px]">
          <h2
            className="font-display m-0 uppercase"
            style={{
              fontSize: `${headingSize}px`,
              lineHeight: '100%',
              letterSpacing: '0.01em',
              color: 'rgb(24, 24, 24)'
            }}
          >
            APPROACH
          </h2>

          <div
            className={`ui-preset flex ${isMobile ? 'flex-col gap-[16px]' : 'flex-row items-start'}`}
            style={{ borderTop: '1px solid rgba(23, 23, 23, 0.5)', paddingTop: '8px', color: 'rgb(24, 24, 24)' }}
          >
            <div
              className="flex shrink-0 items-start"
              style={{ width: isMobile ? '100%' : isXl ? '46%' : '50%', gap: `${leftGap}px` }}
            >
              <span className="shrink-0" style={{ width: '32px' }}>
                {APPROACH_STEP.code}
              </span>
              <span>{APPROACH_STEP.title}</span>
            </div>
            <p className="m-0 flex-1">{APPROACH_STEP.body}</p>
          </div>
        </div>

        {/* Section 2: & PROCESS */}
        <div className="flex flex-col gap-[16px]">
          <div className="flex flex-col">
            <span
              className="font-display uppercase"
              style={{
                fontSize: `${headingSize}px`,
                lineHeight: '100%',
                letterSpacing: '0.01em',
                color: 'rgb(24, 24, 24)'
              }}
            >
              &amp;
            </span>
            <h2
              className="font-display m-0 uppercase"
              style={{
                fontSize: `${headingSize}px`,
                lineHeight: '100%',
                letterSpacing: '0.01em',
                color: 'rgb(24, 24, 24)'
              }}
            >
              PROCESS
            </h2>
          </div>

          <div className="flex flex-col gap-[12px]">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.code}
                className={`ui-preset flex ${isMobile ? 'flex-col gap-[14px]' : 'flex-row items-start'}`}
                style={{
                  borderTop: '1px solid rgba(23, 23, 23, 0.5)',
                  paddingTop: '8px',
                  color: 'rgb(24, 24, 24)'
                }}
              >
                <div
                  className="flex shrink-0 items-start"
                  style={{ width: isMobile ? '100%' : isXl ? '46%' : '50%', gap: `${leftGap}px` }}
                >
                  <span className="shrink-0" style={{ width: '32px' }}>
                    {step.code}
                  </span>
                  <span>{step.title}</span>
                </div>
                <p className="m-0 flex-1">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
