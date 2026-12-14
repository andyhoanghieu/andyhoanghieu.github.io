import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ASTRONAUT_ASSETS } from '../../data/site';
import { soundManager } from '../../lib/audio';

interface LogoCube3DProps {
  onNavigateHome: () => void;
}

/**
 * 3D rotating rectangular prism brand mark (`56 × 123 × 56px`, `perspective: 1200px`).
 * Rotates smoothly around Y on wheel scroll and snaps to nearest 90° increment after 140ms idle.
 */
export const LogoCube3D: React.FC<LogoCube3DProps> = ({ onNavigateHome }) => {
  const cubeRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const current = { value: 0 };
    const target = { value: 0 };
    let lastSnapped = 0;
    let snapTimeout: number | null = null;
    let snapTween: gsap.core.Tween | null = null;

    const onWheel = (e: WheelEvent) => {
      if (document.documentElement.getAttribute('data-parallax-lightbox-open') === 'true') return;
      if (snapTween) {
        snapTween.kill();
        snapTween = null;
      }
      let pixelY = e.deltaY;
      if (e.deltaMode === 1) pixelY *= 16;
      else if (e.deltaMode === 2) pixelY *= window.innerHeight;

      target.value += pixelY * 0.5;
      if (snapTimeout !== null) window.clearTimeout(snapTimeout);
      snapTimeout = window.setTimeout(() => {
        const deltaFromSnap = target.value - lastSnapped;
        let snapped = Math.round(target.value / 90) * 90;
        if (snapped === lastSnapped && Math.abs(deltaFromSnap) >= 15) {
          snapped = lastSnapped + Math.sign(deltaFromSnap) * 90;
        }
        lastSnapped = snapped;
        snapTween = gsap.to(target, {
          value: snapped,
          duration: 1,
          ease: 'power3.out'
        });
      }, 140);
    };

    const tick = () => {
      current.value += (target.value - current.value) * 0.12;
      if (cubeRef.current) {
        gsap.set(cubeRef.current, {
          rotationX: 0,
          rotationY: current.value,
          force3D: true
        });
      }
    };

    window.addEventListener('wheel', onWheel, { capture: true, passive: true });
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener('wheel', onWheel, true);
      gsap.ticker.remove(tick);
      if (snapTimeout !== null) window.clearTimeout(snapTimeout);
      if (snapTween) snapTween.kill();
    };
  }, []);

  const faces: Array<{ transform: string; kind: 'text' | 'mascot' }> = [
    { transform: 'translateZ(28px)', kind: 'text' },
    { transform: 'rotateY(180deg) translateZ(28px)', kind: 'text' },
    { transform: 'rotateY(90deg) translateZ(28px)', kind: 'mascot' },
    { transform: 'rotateY(-90deg) translateZ(28px)', kind: 'mascot' }
  ];

  return (
    <div
      className="nav-pointer-pass-through fixed top-0 left-0 z-[9] hidden min-[1200px]:block"
      style={{
        padding: '20px'
      }}
    >
      <button
        type="button"
        aria-label="Andy Hoang Hieu Home"
        data-nav-interactive="true"
        onClick={() => {
          soundManager.play('scroll', 80);
          onNavigateHome();
        }}
        onMouseEnter={() => {
          setHovered(true);
          soundManager.play('hover', 80);
        }}
        onMouseLeave={() => setHovered(false)}
        className="relative block cursor-pointer border-0 bg-transparent p-0 min-[2400px]:origin-top-left min-[2400px]:scale-[1.54]"
        style={{
          width: '56px',
          height: '123px',
          perspective: '1200px',
          perspectiveOrigin: 'center center',
          overflow: 'visible'
        }}
      >
        <div
          ref={cubeRef}
          style={{
            width: '56px',
            height: '123px',
            position: 'relative',
            transformStyle: 'preserve-3d',
            transformOrigin: 'center center'
          }}
        >
          {faces.map((face, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                inset: 0,
                width: '56px',
                height: '123px',
                transform: face.transform,
                backfaceVisibility: 'hidden',
                isolation: 'isolate'
              }}
            >
              {face.kind === 'text' ? (
                <div
                  className="relative h-full w-full select-none"
                  style={{
                    transform: 'translateZ(0.1px)',
                    color: hovered ? '#ff4949' : '#000000',
                    transition: 'color 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
                  }}
                >
                  <div
                    className="absolute top-1/2 left-1/2 flex flex-col justify-between"
                    style={{
                      width: '123px',
                      height: '56px',
                      transform: 'translate(-50%, -50%) rotate(-90deg)'
                    }}
                  >
                    <div
                      className="flex w-full items-start justify-between font-bold uppercase leading-[0.88] tracking-[0.02em]"
                      style={{
                        fontSize: '31px',
                        fontFamily: 'var(--font-sans-bold, var(--font-sans))'
                      }}
                    >
                      <span>ANDY</span>
                      <span style={{ fontSize: '13px', marginTop: '1px' }}>©</span>
                    </div>
                    <div
                      className="flex w-full flex-col leading-[1.15]"
                      style={{
                        fontSize: '9px',
                        fontFamily: 'var(--font-sans)'
                      }}
                    >
                      <span className="w-full text-right">copyright 2026</span>
                      <span className="w-full text-left">+84&nbsp;&nbsp;&nbsp;hanoi, vn</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className="flex h-full w-full flex-col overflow-visible bg-[#ECECEC] select-none"
                  style={{
                    transform: 'translateZ(0.1px)',
                    border: `1.5px solid ${hovered ? '#ff4949' : '#181818'}`,
                    transition: 'border-color 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
                  }}
                >
                  <div
                    className="relative z-20 flex h-[24px] w-full shrink-0 items-center justify-center bg-[#ECECEC] font-bold uppercase tracking-[0.04em]"
                    style={{
                      fontSize: '12px',
                      color: hovered ? '#ff4949' : '#181818',
                      borderBottom: `1.5px solid ${hovered ? '#ff4949' : '#181818'}`,
                      fontFamily: 'var(--font-sans-bold, var(--font-sans))'
                    }}
                  >
                    ANDY
                  </div>
                  <div
                    className="relative flex w-full flex-1 items-end justify-center overflow-hidden"
                    style={{ height: 'calc(100% - 24px)', minHeight: 0 }}
                  >
                    <img
                      src={ASTRONAUT_ASSETS.cubeIllustration}
                      alt="ANDY Astronaut"
                      draggable={false}
                      style={{
                        width: '100%',
                        height: '100%',
                        maxWidth: '100%',
                        maxHeight: '100%',
                        display: 'block',
                        objectFit: 'contain',
                        objectPosition: 'center bottom'
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
          {/* Top & Bottom transparent caps */}
          <div
            style={{
              position: 'absolute',
              width: '56px',
              height: '56px',
              top: '33.5px',
              left: 0,
              transform: 'rotateX(90deg) translateZ(61.5px)',
              backfaceVisibility: 'hidden'
            }}
          />
          <div
            style={{
              position: 'absolute',
              width: '56px',
              height: '56px',
              top: '33.5px',
              left: 0,
              transform: 'rotateX(-90deg) translateZ(61.5px)',
              backfaceVisibility: 'hidden'
            }}
          />
        </div>
      </button>
    </div>
  );
};
