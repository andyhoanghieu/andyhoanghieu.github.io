import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROJECTS } from '../../data/projects';

interface CenteredProjectStackProps {
  activeProjectIndex: number;
  projectProgress: number;
  onOpenProject: (slug: string, title: string) => void;
}

/**
 * `CenteredProjectInfoStack` (right-side vertical project wheel on Desktop,
 * bottom centered blur-swapping card on Mobile, plus 3-tile active color palette swatches).
 */
export const CenteredProjectStack: React.FC<CenteredProjectStackProps> = ({
  activeProjectIndex,
  projectProgress,
  onOpenProject
}) => {
  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440));
  const [dragging, setDragging] = useState(false);
  const mobileCardRef = useRef<HTMLDivElement>(null);
  const prevIdxRef = useRef(activeProjectIndex);
  const dragRef = useRef<{ active: boolean; startY: number; lastY: number }>({
    active: false,
    startY: 0,
    lastY: 0
  });

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isMobile = vw < 1100;
  const is1440 = vw >= 1100 && vw < 1800;
  const isXl = vw >= 2400;

  // Mobile blur-swap animation when active project changes
  useEffect(() => {
    if (!isMobile || !mobileCardRef.current) return;
    if (prevIdxRef.current === activeProjectIndex) return;
    prevIdxRef.current = activeProjectIndex;

    const el = mobileCardRef.current;
    gsap.killTweensOf(el);
    gsap.to(el, { filter: 'blur(8px)', duration: 0.18, ease: 'power2.out' });
    gsap.to(el, { filter: 'blur(0px)', duration: 0.8, delay: 0.12, ease: 'power2.out' });
  }, [activeProjectIndex, isMobile]);

  const activeProject = PROJECTS[activeProjectIndex] ?? PROJECTS[0];
  const total = PROJECTS.length;

  // Compute signed circular offset relative to continuous projectProgress
  const slotPitch = isXl ? 250 : is1440 ? 175 : 210;
  const slots = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

  // Fractional offset from nearest integer index
  const baseIdx = Math.round(projectProgress);
  let frac = projectProgress - baseIdx;
  if (frac > total / 2) frac -= total;
  if (frac < -total / 2) frac += total;

  // PC drag handler on right column
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || e.button !== 0) return;
    dragRef.current = { active: true, startY: e.clientY, lastY: e.clientY };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastY = e.clientY;
    const delta = (dy / 110) * -1;
    window.dispatchEvent(new CustomEvent('webgl-magazine:external-scroll', { detail: { delta } }));
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const moved = Math.abs(e.clientY - dragRef.current.startY);
    dragRef.current.active = false;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    if (moved > 6) {
      window.dispatchEvent(new CustomEvent('webgl-magazine:external-scroll-end'));
    }
  };

  if (isMobile) {
    return (
      <>
        {/* Mobile active project info (bottom centered, difference blend) */}
        <div
          data-framer-name="info"
          className="pointer-events-none fixed inset-0 z-[5]"
          style={{ mixBlendMode: 'difference' }}
        >
          <div
            ref={mobileCardRef}
            onClick={() => onOpenProject(activeProject.slug, activeProject.title)}
            className="pointer-events-auto fixed left-1/2 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-[12px] text-center"
            style={{ bottom: 'calc(10% + 24px)', width: '300px' }}
          >
            <div className="flex flex-col items-center gap-[6px]">
              <span className="ui-preset" style={{ color: 'rgba(255, 255, 255, 0.52)' }}>
                {activeProject.category}
              </span>
              <h2
                className="font-display m-0 whitespace-nowrap uppercase text-white"
                style={{ fontSize: '20px', lineHeight: '1em', letterSpacing: '0.01em' }}
              >
                {activeProject.title}
              </h2>
            </div>
            <div className="h-[1px] w-[12px] border-t border-white/80" />
            <p className="ui-preset m-0 text-white" style={{ width: '300px' }}>
              {activeProject.summary}
            </p>
          </div>
        </div>

        {/* Mobile bottom center 3 color swatches */}
        <div
          data-swatch-wrap="true"
          className="pointer-events-none fixed bottom-[24px] left-1/2 z-[6] flex -translate-x-1/2 flex-row gap-[3px]"
        >
          {activeProject.colors.map((c, idx) => (
            <span
              key={idx}
              style={{
                width: '15px',
                height: '15px',
                backgroundColor: c,
                transition: 'background-color 520ms cubic-bezier(0.22, 0.61, 0.36, 1)'
              }}
            />
          ))}
        </div>
      </>
    );
  }

  return (
    <div data-framer-name="info" className="pointer-events-none fixed inset-0 z-[4] overflow-hidden">
      {/* Right 40% stack column */}
      <div
        data-framer-name="right"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="pointer-events-auto absolute top-0 right-0 bottom-0 overflow-hidden"
        style={{
          width: '40%',
          cursor: dragging ? 'grabbing' : 'grab',
          userSelect: 'none'
        }}
      >
        {/* Top 25% fade mask */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 z-[9]"
          style={{
            height: '25%',
            background: 'linear-gradient(0deg, rgba(236, 236, 236, 0) 0%, rgba(236, 236, 236, 0.77) 100%)'
          }}
        />
        {/* Bottom 25% fade mask */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 z-[9]"
          style={{
            height: '25%',
            background: 'linear-gradient(180deg, rgba(237, 237, 237, 0) 0.7267%, rgba(237, 237, 237, 0.77) 100%)'
          }}
        />

        {/* Vertical wheel of project cards */}
        <div className="relative h-full w-full">
          {slots.map((offset) => {
            const pIdx = (((baseIdx + offset) % total) + total) % total;
            const proj = PROJECTS[pIdx];
            const dist = offset - frac;
            const isCenter = Math.abs(dist) < 0.45;
            const translateY = dist * slotPitch;

            return (
              <div
                key={offset}
                onClick={() => {
                  if (Math.abs(dist) < 0.45) {
                    onOpenProject(proj.slug, proj.title);
                  } else {
                    window.dispatchEvent(
                      new CustomEvent('webgl-magazine:select-project', { detail: { projectIndex: pIdx } })
                    );
                  }
                }}
                className="absolute top-1/2 left-1/2 flex cursor-pointer flex-col items-center gap-[18px] text-center"
                style={{
                  transform: `translate3d(-50%, calc(-50% + ${translateY}px), 0)`,
                  opacity: isCenter ? 1 : Math.abs(dist) > 2.2 ? 0.14 : 0.24,
                  transition: 'opacity 320ms ease',
                  willChange: 'transform, opacity'
                }}
              >
                <div className="flex flex-col items-center gap-[8px]" style={{ width: '246px' }}>
                  <span className="ui-preset" style={{ color: 'rgba(31, 31, 31, 0.52)' }}>
                    {proj.category}
                  </span>
                  <h2
                    className="font-display m-0 whitespace-nowrap uppercase"
                    style={{
                      fontSize: isXl ? '30px' : is1440 ? '16px' : '24px',
                      lineHeight: '1em',
                      letterSpacing: '0.01em',
                      color: 'rgb(30, 30, 30)'
                    }}
                  >
                    {proj.title}
                  </h2>
                </div>

                <div className="h-[1px] w-[12px]" style={{ borderTop: '1px solid #1E1E1E' }} />

                <p
                  className="ui-preset m-0"
                  style={{
                    width: isXl ? '450px' : is1440 ? '250px' : '337px',
                    color: 'rgb(30, 30, 30)'
                  }}
                >
                  {proj.summary}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right-edge active 3-color palette swatches */}
      <div
        data-swatch-wrap="true"
        className="pointer-events-none fixed top-1/2 right-[20px] z-[9] flex -translate-y-1/2 flex-row gap-[3px]"
      >
        {activeProject.colors.map((c, idx) => (
          <span
            key={idx}
            style={{
              width: '15px',
              height: '15px',
              backgroundColor: c,
              transition: 'background-color 520ms cubic-bezier(0.22, 0.61, 0.36, 1)'
            }}
          />
        ))}
      </div>
    </div>
  );
};
