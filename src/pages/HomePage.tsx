import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROJECTS } from '../data/projects';
import { soundManager } from '../lib/audio';
import { PlayTriangleSvg } from '../components/icons/Icons';
import { SlidingUnderline } from '../components/ui/SlidingUnderline';
import { CenterChangeDetail, WebGLMagazine } from '../components/home/WebGLMagazine';
import { CenteredProjectStack } from '../components/home/CenteredProjectStack';
import { PushLoaderReveal } from '../components/home/PushLoaderReveal';

interface HomePageProps {
  introStartScene?: 1 | 3;
  onNavigate: (href: string, transitionLabel: string) => void;
  onOpenShowreel: () => void;
}

const ANDY_INTRO_KEY = 'andy:intro-played';

export const HomePage: React.FC<HomePageProps> = ({
  introStartScene = 1,
  onNavigate,
  onOpenShowreel
}) => {
  const [shouldPlayLoader] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      if (new URLSearchParams(window.location.search).get('skipIntro') === '1') return false;
    } catch {
      // ignore
    }
    return true;
  });

  const [introReady, setIntroReady] = useState(!shouldPlayLoader);
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440));

  const midMetaRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const lastBlurredIdx = useRef(0);

  useEffect(() => {
    document.title = 'Andy Hoang Hieu - Digital Product & UI/UX Designer';
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    try {
      sessionStorage.setItem(ANDY_INTRO_KEY, 'true');
    } catch {
      // ignore
    }
    setIntroReady(true);
  }, []);

  const handleCenterChange = useCallback((detail: CenterChangeDetail) => {
    setProgress(detail.projectProgress);
    setActiveIdx(detail.projectIndex);

    if (detail.projectIndex !== lastBlurredIdx.current) {
      lastBlurredIdx.current = detail.projectIndex;
      if (midMetaRef.current) {
        const metaCols = Array.from(midMetaRef.current.children) as HTMLElement[];
        gsap.killTweensOf(metaCols);
        gsap.to(metaCols, { filter: 'blur(8px)', duration: 0.2, ease: 'power2.out' });
        gsap.to(metaCols, { filter: 'blur(0px)', duration: 0.85, delay: 0.14, ease: 'power2.out' });
      }
      if (counterRef.current) {
        gsap.killTweensOf(counterRef.current);
        gsap.to(counterRef.current, { filter: 'blur(10px)', duration: 0.2, ease: 'power2.out' });
        gsap.to(counterRef.current, { filter: 'blur(0px)', duration: 0.85, delay: 0.14, ease: 'power2.out' });
      }
    }
  }, []);

  const handleOpenProject = useCallback(
    (slug: string, title: string) => {
      onNavigate(`/project/${slug}`, title);
    },
    [onNavigate]
  );

  const activeProject = PROJECTS[activeIdx] ?? PROJECTS[0];
  const isMobile = vw < 1100;
  const is1440 = vw >= 1100 && vw < 1800;
  const isXl = vw >= 2400;
  const paddedIndex = String(activeProject.index).padStart(2, '0');
  const paddedTotal = String(PROJECTS.length).padStart(2, '0');

  return (
    <main className="relative h-[100dvh] w-full overflow-hidden bg-[var(--bg-canvas)]">
      {/* First-visit / subpage-return PushLoaderReveal */}
      {shouldPlayLoader && (
        <PushLoaderReveal startScene={introStartScene} onComplete={handleLoaderComplete} />
      )}

      {/* 3D Three.js WebGL Magazine Showcase */}
      <WebGLMagazine
        introReady={introReady}
        playIntroSpin={shouldPlayLoader}
        onCenterChange={handleCenterChange}
        onSelectProject={handleOpenProject}
      />

      {/* Desktop Left Mid Metadata HUD (mix-blend-mode: difference) */}
      {!isMobile && (
        <div
          data-framer-name="mid"
          className="pointer-events-none fixed right-0 left-0 z-[5] grid"
          style={{
            top: 'calc(50% - 97px)',
            height: '194px',
            padding: '20px',
            mixBlendMode: 'difference',
            gridTemplateColumns: 'repeat(16, minmax(50px, 1fr))',
            gridTemplateRows: 'repeat(3, minmax(0, 1fr))',
            gap: is1440 ? '10px 20px' : '10px 28px'
          }}
        >
          <div
            ref={midMetaRef}
            className="contents"
          >
            {/* Cols 1-2: Team / Role + Author */}
            <div
              className="ui-preset flex items-start"
              style={{
                gridColumn: 'span 2',
                gap: isXl ? '63px' : '32px',
                filter: 'blur(0px)',
                willChange: 'filter',
                backfaceVisibility: 'hidden',
                transform: 'translateZ(0px)'
              }}
            >
              <div className="flex flex-col text-white/50">
                {activeProject.roleLabels.map((lbl, i) => (
                  <span key={i}>{lbl}</span>
                ))}
              </div>
              <div className="flex flex-col text-white" style={{ minWidth: '87px' }}>
                {activeProject.roleValues.map((val, i) => (
                  <span key={i} className="whitespace-nowrap">
                    {val}
                  </span>
                ))}
              </div>
            </div>

            {/* Cols 3-6: Launch + Recognition */}
            <div
              className="ui-preset flex flex-col"
              style={{
                gridColumn: is1440 ? 'span 3' : 'span 4',
                gap: '48px',
                filter: 'blur(0px)',
                willChange: 'filter',
                backfaceVisibility: 'hidden',
                transform: 'translateZ(0px)'
              }}
            >
              <div className="flex items-start">
                <span className="shrink-0 text-white/50" style={{ width: isXl ? '130px' : '90px' }}>
                  Launch
                </span>
                <span className="whitespace-nowrap text-white">{activeProject.launchFull}</span>
              </div>

              {activeProject.recognition.length > 0 && (
                <div className="flex items-start" style={{ paddingTop: isXl ? '30px' : is1440 ? '18px' : '24px' }}>
                  <span className="shrink-0 text-white/50" style={{ width: isXl ? '130px' : '90px' }}>
                    Recognition
                  </span>
                  <div className="flex flex-col text-white">
                    {activeProject.recognition.map((rec, i) => (
                      <span key={i}>{rec}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Bottom HUD: Scroll + Selected work + 01 / 20 counter */}
      <div
        data-framer-name="bottom"
        className={
          isMobile
            ? 'pointer-events-none fixed right-0 left-0 z-[5] flex items-center justify-start px-[20px]'
            : 'pointer-events-none fixed right-0 bottom-0 left-0 z-[5] grid'
        }
        style={
          isMobile
            ? { top: '60px', height: '140px', mixBlendMode: 'difference' }
            : {
                height: '194px',
                padding: '0 20px 20px 20px',
                mixBlendMode: 'difference',
                gridTemplateColumns: 'repeat(16, minmax(50px, 1fr))',
                gap: is1440 ? '10px 20px' : '10px 28px'
              }
        }
      >
        {!isMobile && (
          <div className="ui-preset self-end text-white/50" style={{ gridColumn: 'span 2' }}>
            Scroll
          </div>
        )}

        <div
          className="flex items-start"
          style={{
            gridColumn: isMobile ? undefined : 'span 4',
            alignSelf: isMobile ? 'center' : 'end',
            paddingBottom: isMobile ? '0px' : '12px',
            gap: isMobile ? '20px' : isXl ? '11px' : is1440 ? '14px' : '8px'
          }}
        >
          {!isMobile && (
            <span className="ui-preset shrink-0 text-right text-white/50">Selected work</span>
          )}

          {/* Giant zero-padded project counter */}
          <div
            ref={counterRef}
            className="select-none text-white tabular-nums"
            style={{
              fontFamily: isMobile ? 'var(--font-bolton)' : 'var(--font-sans-regular)',
              fontSize: isMobile ? '90px' : '180px',
              fontWeight: 400,
              letterSpacing: '-0.04em',
              lineHeight: '85%',
              width: isMobile ? '96px' : isXl ? '195px' : '183px',
              height: isMobile ? '78px' : '137px',
              filter: 'blur(0px)',
              willChange: 'filter',
              backfaceVisibility: 'hidden',
              transform: 'translateZ(0px)'
            }}
          >
            {paddedIndex}
          </div>

          <span
            className="ui-preset text-white"
            style={{ paddingLeft: isMobile ? '8px' : is1440 ? '24px' : '16px' }}
          >
            /{paddedTotal}
          </span>
        </div>
      </div>

      {/* Right Project Wheel + Active 3-Color Palette Swatches */}
      <CenteredProjectStack
        activeProjectIndex={activeIdx}
        projectProgress={progress}
        onOpenProject={handleOpenProject}
      />

      {/* Desktop Bottom-Right Showreel Trigger */}
      {!isMobile && (
        <button
          type="button"
          onClick={() => {
            soundManager.play('open', 200);
            onOpenShowreel();
          }}
          className="ui-preset fixed z-[9] inline-flex cursor-pointer items-center gap-[6px] border-0 bg-transparent p-0 text-black transition-colors hover:text-[#ff4948]"
          style={{
            bottom: is1440 ? '16px' : '20px',
            right: is1440 ? '16px' : '20px'
          }}
        >
          <SlidingUnderline mode="always" color="currentColor" gap={1} sound>
            &lsquo;25 showreel
          </SlidingUnderline>
          <PlayTriangleSvg size={10} />
        </button>
      )}
    </main>
  );
};
