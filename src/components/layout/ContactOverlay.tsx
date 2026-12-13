import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ASTRONAUT_ASSETS, CONTACT_SECTIONS, CREDITS_SECTIONS } from '../../data/site';
import { soundManager } from '../../lib/audio';
import { CloseXSvg } from '../icons/Icons';
import { SlidingUnderline } from '../ui/SlidingUnderline';

interface ContactOverlayProps {
  open: boolean;
  onClose: () => void;
}

function useDraggableCard(ref: React.RefObject<HTMLDivElement | null>, enabled: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let baseX = 0;
    let baseY = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button')) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      baseX = Number(gsap.getProperty(el, 'x')) || 0;
      baseY = Number(gsap.getProperty(el, 'y')) || 0;
      el.style.cursor = 'grabbing';
      el.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) < 3) return;
      moved = true;
      gsap.set(el, { x: baseX + dx, y: baseY + dy });
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = 'grab';
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointercancel', onPointerUp);
    return () => {
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointercancel', onPointerUp);
    };
  }, [ref, enabled]);
}

export const ContactOverlay: React.FC<ContactOverlayProps> = ({ open, onClose }) => {
  const contactCardRef = useRef<HTMLDivElement>(null);
  const creditsCardRef = useRef<HTMLDivElement>(null);
  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440));

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useDraggableCard(contactCardRef, open);
  useDraggableCard(creditsCardRef, open);

  // Astronaut avatar replaces the original Rive loop character inside Credits card

  const hasMountedRef = useRef(false);

  const isXl = vw >= 2400;
  const isDesktopLarge = vw >= 1800 && vw < 2400;
  const isMobile = vw < 1100;

  const headingSize = isXl ? 38 : isDesktopLarge ? 30 : 23;
  const cardPad = isXl ? 48 : isDesktopLarge ? 40 : 32;
  const cardWidth = isXl ? 537 : isDesktopLarge ? 470 : isMobile ? 348 : 402;
  const cardRotate = isMobile ? 0 : isXl ? -2 : -1.5;
  const creditsRotate = isXl ? 4 : 3.5;

  // Animate Contact + Credits cards fanning out on open & collapsing down on close
  useEffect(() => {
    const cCard = contactCardRef.current;
    const crCard = creditsCardRef.current;
    const isPhone = vw <= 767;
    const offY = typeof window !== 'undefined' ? window.innerHeight + 220 : 1100;

    const contactTargetX = isMobile ? 0 : isXl ? -205 : isDesktopLarge ? -180 : -155;
    const contactTargetY = isMobile ? 0 : isXl ? -24 : -18;
    const creditsTargetX = isXl ? 255 : isDesktopLarge ? 225 : 195;
    const creditsTargetY = isXl ? 96 : isDesktopLarge ? 84 : 72;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      if (!open) {
        if (cCard) gsap.set(cCard, { x: 0, y: offY, yPercent: 0, rotation: 0, autoAlpha: 0 });
        if (crCard) gsap.set(crCard, { x: 0, y: offY, rotation: 0, autoAlpha: 0 });
        return;
      }
    }

    if (open) {
      if (cCard) {
        gsap.killTweensOf(cCard);
        gsap.fromTo(
          cCard,
          { x: 0, y: offY, yPercent: 0, rotation: 0, autoAlpha: 0 },
          {
            x: contactTargetX,
            y: contactTargetY,
            yPercent: isPhone ? -12 : 0,
            rotation: cardRotate,
            autoAlpha: 1,
            duration: 0.85,
            ease: 'power3.out'
          }
        );
      }
      if (crCard) {
        gsap.killTweensOf(crCard);
        gsap.fromTo(
          crCard,
          { x: 0, y: offY, rotation: 0, autoAlpha: 0 },
          {
            x: creditsTargetX,
            y: creditsTargetY,
            rotation: creditsRotate,
            autoAlpha: 1,
            duration: 0.92,
            delay: 0.08,
            ease: 'power3.out'
          }
        );
      }
    } else {
      if (cCard) {
        gsap.killTweensOf(cCard);
        gsap.to(cCard, {
          x: 0,
          y: offY,
          yPercent: 0,
          rotation: 0,
          autoAlpha: 0,
          duration: 0.75,
          ease: 'power3.in'
        });
      }
      if (crCard) {
        gsap.killTweensOf(crCard);
        gsap.to(crCard, {
          x: 0,
          y: offY,
          rotation: 0,
          autoAlpha: 0,
          duration: 0.82,
          ease: 'power3.in'
        });
      }
    }
  }, [open, vw, isXl, isDesktopLarge, isMobile, cardRotate, creditsRotate]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.play('scroll', 250);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleClose = () => {
    soundManager.play('scroll', 250);
    onClose();
  };

  return (
    <div
      aria-label="hideevent"
      className="pointer-events-none fixed inset-0 z-[20] flex items-center justify-center"
    >
      {/* Credits Card (Desktop/Tablet >= 1100px, tucked behind & offset below Contact) */}
      {!isMobile && (
        <div
          ref={creditsCardRef}
          aria-label="contact-credits"
          style={{
            position: 'absolute',
            width: isXl ? '360px' : isDesktopLarge ? '320px' : '278px',
            padding: `${cardPad}px`,
            backgroundColor: 'rgb(212, 212, 212)',
            boxShadow: '-2px 4px 4px 0px rgba(0, 0, 0, 0.23)',
            zIndex: 7,
            cursor: open ? 'grab' : 'default',
            pointerEvents: open ? 'auto' : 'none',
            opacity: 0,
            visibility: 'hidden'
          }}
        >
          <div className="flex flex-col gap-[24px]">
            <h3
              className="font-display m-0 uppercase"
              style={{
                fontSize: `${headingSize}px`,
                lineHeight: '100%',
                letterSpacing: '0.01em',
                color: 'rgb(24, 24, 24)'
              }}
            >
              CREDITS
            </h3>

            <div className="ui-preset grid grid-cols-2 gap-x-[20px] gap-y-[16px]">
              {CREDITS_SECTIONS.map((sec) => (
                <div key={sec.label} className="flex flex-col gap-[4px]">
                  <span style={{ color: 'rgba(0, 0, 0, 0.5)' }}>{sec.label}</span>
                  <div className="flex flex-col items-start gap-[2px]">
                    {sec.links.map((lk) => (
                      <a
                        key={lk.label}
                        href={lk.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-black no-underline"
                      >
                        <SlidingUnderline mode="hover-only" color="#000000" gap={1} sound>
                          {lk.label}
                        </SlidingUnderline>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-[8px] flex justify-center">
              <img
                src={ASTRONAUT_ASSETS.heroIllustration}
                alt="Andy Hoang Hieu - Astronaut Character"
                style={{
                  width: isDesktopLarge ? '150px' : isXl ? '140px' : '116px',
                  height: isDesktopLarge ? '150px' : isXl ? '140px' : '116px',
                  objectFit: 'contain'
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Primary Contact Card (`COME SAY HI`) */}
      <div
        ref={contactCardRef}
        aria-label="contact"
        style={{
          position: 'relative',
          width: `${cardWidth}px`,
          maxWidth: 'calc(100vw - 32px)',
          padding: isMobile ? '32px 32px 70px 32px' : `${cardPad}px`,
          backgroundColor: 'rgb(23, 23, 23)',
          backdropFilter: 'blur(17px)',
          WebkitBackdropFilter: 'blur(17px)',
          boxShadow: '-2px 4px 4px 0px rgba(0, 0, 0, 0.23)',
          zIndex: 9,
          cursor: open ? 'grab' : 'default',
          pointerEvents: open ? 'auto' : 'none',
          opacity: 0,
          visibility: 'hidden'
        }}
      >
        <div className="flex flex-col" style={{ gap: isXl ? '48px' : isDesktopLarge ? '40px' : '32px' }}>
          <h2
            className="font-display m-0 uppercase text-white"
            style={{
              fontSize: `${headingSize}px`,
              lineHeight: '100%',
              letterSpacing: '0.01em'
            }}
          >
            COME SAY HI
          </h2>

          {/* Row 1 */}
          <div className={`ui-preset flex ${isMobile ? 'flex-col gap-[24px]' : 'flex-row justify-between gap-[20px]'}`}>
            {CONTACT_SECTIONS.row1.map((sec) => (
              <div key={sec.label} className="flex flex-col gap-[6px]">
                <span className="text-white/50">{sec.label}</span>
                <div className="flex flex-col items-start gap-[2px]">
                  {sec.links.map((lk) => (
                    <a
                      key={lk.label}
                      href={lk.href}
                      target={lk.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={lk.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      className="text-white no-underline"
                    >
                      <SlidingUnderline mode="hover-only" color="#ffffff" gap={1} sound>
                        {lk.label}
                      </SlidingUnderline>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className={`ui-preset flex ${isMobile ? 'flex-col gap-[24px]' : 'flex-row justify-between gap-[20px]'}`}>
            {CONTACT_SECTIONS.row2.map((sec) => (
              <div key={sec.label} className="flex flex-col gap-[6px]">
                <span className="text-white/50">{sec.label}</span>
                <div className="flex flex-col items-start gap-[2px]">
                  {sec.links.map((lk) => (
                    <a
                      key={lk.label}
                      href={lk.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white no-underline"
                    >
                      <SlidingUnderline mode="hover-only" color="#ffffff" gap={1} sound>
                        {lk.label}
                      </SlidingUnderline>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Row 3 */}
          <div className="ui-preset flex flex-col gap-[6px]">
            {CONTACT_SECTIONS.row3.map((sec) => (
              <div key={sec.label} className="flex flex-col gap-[6px]">
                <span className="text-white/50">{sec.label}</span>
                <div className="flex flex-col items-start gap-[2px]">
                  {sec.links.map((lk) => (
                    <a
                      key={lk.label}
                      href={lk.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white no-underline"
                    >
                      <SlidingUnderline mode="hover-only" color="#ffffff" gap={1} sound>
                        {lk.label}
                      </SlidingUnderline>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom-right Close button */}
        <button
          type="button"
          onClick={handleClose}
          className="ui-preset absolute inline-flex cursor-pointer items-center gap-[8px] border-0 bg-transparent p-0 text-white"
          style={{
            right: isMobile ? '24px' : `${cardPad}px`,
            bottom: isMobile ? '24px' : `${cardPad}px`
          }}
        >
          <SlidingUnderline mode="hover-only" color="#ffffff" gap={1}>
            Close
          </SlidingUnderline>
          <CloseXSvg size={12} />
        </button>
      </div>
    </div>
  );
};
