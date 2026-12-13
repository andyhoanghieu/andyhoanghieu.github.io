import React, { useEffect, useState } from 'react';
import {
  ABOUT_AWARDS,
  ABOUT_BIO_BOTTOM_DESKTOP,
  ABOUT_BIO_BOTTOM_MOBILE,
  ABOUT_BIO_TOP_DESKTOP,
  ABOUT_BIO_TOP_MOBILE,
  ABOUT_CAPABILITIES,
  ABOUT_PUBLICATIONS,
  ABOUT_TRUSTED_BY,
  RIVE_HOTSPOT_CARDS,
  RiveHotspotCard
} from '../data/about';
import { soundManager } from '../lib/audio';
import { SlidingUnderline } from '../components/ui/SlidingUnderline';
import { RiveAboutAvatar } from '../components/about/RiveAboutAvatar';
import { RiveInfoPanel } from '../components/about/RiveInfoPanel';
import { ProcessDrawer } from '../components/about/ProcessDrawer';

interface AboutPageProps {
  contactOpen: boolean;
}

export const AboutPage: React.FC<AboutPageProps> = ({ contactOpen }) => {
  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440));
  const [activeCard, setActiveCard] = useState<RiveHotspotCard | null>(null);
  const [processOpen, setProcessOpen] = useState(false);

  useEffect(() => {
    document.title = 'About - Andy Hoang Hieu';
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleRiveTrigger = (trigger: string) => {
    const card = RIVE_HOTSPOT_CARDS[trigger];
    if (card) {
      setProcessOpen(false);
      setActiveCard(card);
    }
  };

  const isMobile = vw < 1200;
  const is1440 = vw >= 1200 && vw < 1800;
  const isXl = vw >= 2200;

  const h2Size = isMobile ? 20 : isXl ? 38 : is1440 ? 23 : 30;
  const ghostNumSize = isMobile ? 280 : isXl ? 450 : is1440 ? 300 : 380;
  const gridGap = is1440 ? '10px 20px' : '10px 28px';

  if (isMobile) {
    return (
      <main className="relative min-h-screen w-full overflow-x-hidden bg-[var(--bg-canvas)]">
        {/* Top Mobile Red Bio + Giant 19 / Rive / 96 */}
        <section
          data-framer-name="Mid"
          className="relative z-[6] flex flex-col items-center"
          style={{ padding: '70px 20px 20px 20px', gap: '4px' }}
        >
          <div className="flex w-full flex-col gap-[16px] pb-[12px]">
            <h2
              className="font-display m-0 uppercase"
              style={{
                fontSize: '18.5px',
                lineHeight: '124%',
                letterSpacing: '0.01em',
                color: '#ff4949'
              }}
            >
              {ABOUT_BIO_TOP_MOBILE.map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i < ABOUT_BIO_TOP_MOBILE.length - 1 && <br />}
                </React.Fragment>
              ))}
            </h2>

            <span
              className="font-display uppercase"
              style={{
                fontSize: '18.5px',
                lineHeight: '124%',
                letterSpacing: '0.01em',
                color: '#ff4949'
              }}
            >
              AND
            </span>

            <h2
              className="font-display m-0 uppercase"
              style={{
                fontSize: '18.5px',
                lineHeight: '124%',
                letterSpacing: '0.01em',
                color: '#ff4949'
              }}
            >
              {ABOUT_BIO_BOTTOM_MOBILE}
            </h2>
          </div>

          {/* 19 */}
          <div
            className="select-none leading-none text-white"
            style={{
              fontFamily: 'var(--font-sans-bold)',
              fontWeight: 700,
              fontSize: '240px',
              letterSpacing: '-0.04em',
              lineHeight: '100%'
            }}
          >
            19
          </div>

          {/* Mobile Rive Avatar */}
          <div className="relative flex items-center justify-center overflow-visible" style={{ width: '264px', height: '336px' }}>
            <div style={{ width: '264px', height: '406px', transform: 'scale(1.4)' }}>
              <RiveAboutAvatar
                mobile
                contactOpen={contactOpen}
                onTriggerCard={handleRiveTrigger}
              />
            </div>
          </div>

          {/* 96 (observed for mobile Rive `minview`) */}
          <div
            aria-label="inview"
            className="select-none leading-none text-white"
            style={{
              fontFamily: 'var(--font-sans-bold)',
              fontWeight: 700,
              fontSize: '240px',
              letterSpacing: '-0.04em',
              lineHeight: '100%'
            }}
          >
            97
          </div>
        </section>

        {/* Bottom Metadata Blocks (Mobile order: Trusted by -> Awards -> Capabilities -> Talks) */}
        <section
          data-framer-name="BOTOM"
          className="ui-preset flex flex-col"
          style={{ padding: '16px 20px 64px 20px', gap: '38px' }}
        >
          {/* Trusted by */}
          <div className="flex flex-col gap-[8px]">
            <span style={{ color: 'rgb(128, 128, 128)' }}>Trusted by</span>
            <div className="flex flex-col text-black">
              {ABOUT_TRUSTED_BY.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>

          {/* Focus & Scope */}
          <div className="flex flex-col gap-[8px]">
            <span style={{ color: 'rgb(128, 128, 128)' }}>Focus &amp; Scope</span>
            <div className="flex flex-col text-black">
              {ABOUT_AWARDS.map((a) => (
                <span key={a}>{a}</span>
              ))}
            </div>
          </div>

          {/* Capabilities + Process & Approach */}
          <div className="flex flex-col gap-[24px]">
            <div className="flex flex-col gap-[8px]">
              <span style={{ color: 'rgb(128, 128, 128)' }}>Capabilities</span>
              <div className="flex flex-col gap-[12px] text-black">
                {ABOUT_CAPABILITIES.map((grp, gi) => (
                  <div key={gi} className="flex flex-col">
                    {grp.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => {
                  soundManager.play('open', 150);
                  setActiveCard(null);
                  setProcessOpen(true);
                }}
                className="ui-preset cursor-pointer border-0 bg-transparent p-0 text-black"
              >
                <SlidingUnderline mode="always" color="#000000" gap={1} sound>
                  Process &amp; Approach
                </SlidingUnderline>
              </button>
            </div>
          </div>

          {/* Design Notes */}
          <div className="flex flex-col gap-[8px]">
            <span style={{ color: 'rgb(128, 128, 128)' }}>Design Notes</span>
            <div className="flex flex-col items-start gap-[2px] text-black">
              {ABOUT_PUBLICATIONS.map((pub) =>
                pub.href ? (
                  <a
                    key={pub.label}
                    href={pub.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black no-underline"
                  >
                    <SlidingUnderline mode="always" color="#000000" gap={1} sound>
                      {pub.label}
                    </SlidingUnderline>
                  </a>
                ) : (
                  <span key={pub.label}>{pub.label}</span>
                )
              )}
            </div>
          </div>
        </section>

        <RiveInfoPanel card={activeCard} onClose={() => setActiveCard(null)} />
        <ProcessDrawer open={processOpen} onClose={() => setProcessOpen(false)} />
      </main>
    );
  }

  /* Desktop >= 1200px: Full-viewport 100vh 3-band 16-column poster */
  return (
    <main className="relative h-[100vh] w-full overflow-hidden bg-[var(--bg-canvas)]">
      <div className="relative z-[3] flex h-full w-full flex-col justify-between">
        {/* Band 1: top */}
        <section
          data-framer-name="top"
          className="grid w-full shrink-0"
          style={{
            gridTemplateColumns: 'repeat(16, minmax(50px, 1fr))',
            gap: gridGap,
            padding: '20px 20px 0 20px'
          }}
        >
          <div style={{ gridColumn: 'span 10' }} />
          <div style={{ gridColumn: 'span 5' }}>
            <h2
              className="font-display m-0 uppercase"
              style={{
                fontSize: `${h2Size}px`,
                lineHeight: '128%',
                letterSpacing: '0.01em',
                color: '#ff4949',
                width: isXl ? '667px' : is1440 ? '396px' : '531px',
                maxWidth: '100%'
              }}
            >
              {ABOUT_BIO_TOP_DESKTOP.map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i < ABOUT_BIO_TOP_DESKTOP.length - 1 && <br />}
                </React.Fragment>
              ))}
            </h2>
          </div>
          <div style={{ gridColumn: 'span 1' }} />
        </section>

        {/* Band 2: Mid (19 | Rive Interactive Head | And + 96) */}
        <section
          data-framer-name="Mid"
          className="relative z-[1] grid min-h-0 w-full flex-1 items-center overflow-visible"
          style={{
            gridTemplateColumns: 'repeat(16, minmax(50px, 1fr))',
            gap: gridGap,
            padding: '0 20px',
            marginTop: '-48px'
          }}
        >
          {/* Cols 1-5: Giant white "19" */}
          <div style={{ gridColumn: 'span 5' }} className="pointer-events-none select-none self-center">
            <span
              className="block leading-none text-white"
              style={{
                fontFamily: 'var(--font-sans-bold)',
                fontWeight: 700,
                fontSize: `${ghostNumSize}px`,
                letterSpacing: '-0.04em',
                lineHeight: '90%'
              }}
            >
              19
            </span>
          </div>

          {/* Cols 6-10: Interactive Rive Avatar */}
          <div
            style={{ gridColumn: 'span 5' }}
            className="relative z-[4] flex items-center justify-center self-center justify-self-center overflow-visible"
          >
            <div
              style={{
                height: isXl ? '560px' : is1440 ? '410px' : '480px',
                aspectRatio: '1.6365168539325843 / 1',
                maxWidth: 'none',
                transform: 'scale(1.22)',
                pointerEvents: 'auto'
              }}
            >
              <RiveAboutAvatar
                mobile={false}
                contactOpen={contactOpen}
                onTriggerCard={handleRiveTrigger}
              />
            </div>
          </div>

          {/* Cols 11-15: Giant white "97" + Red "AND" connector (left-aligned with col 11!) */}
          <div
            style={{ gridColumn: 'span 5' }}
            className="pointer-events-none relative flex w-full items-center justify-end self-center select-none"
          >
            <span
              className="font-display absolute left-0 z-[2] -translate-y-1/2 uppercase"
              style={{
                top: '50%',
                fontSize: `${h2Size}px`,
                lineHeight: '128%',
                letterSpacing: '0.01em',
                color: '#ff4949'
              }}
            >
              AND
            </span>
            <span
              className="block leading-none text-white"
              style={{
                fontFamily: 'var(--font-sans-bold)',
                fontWeight: 700,
                fontSize: `${ghostNumSize}px`,
                letterSpacing: '-0.04em',
                lineHeight: '95%'
              }}
            >
              97
            </span>
          </div>

          <div style={{ gridColumn: 'span 1' }} />
        </section>

        {/* Band 3: BOTOM (5 top-aligned columns fitting cleanly inside 100vh) */}
        <section
          data-framer-name="BOTOM"
          className="ui-preset relative z-[6] grid w-full shrink-0 items-start"
          style={{
            gridTemplateColumns: 'repeat(16, minmax(50px, 1fr))',
            gap: gridGap,
            padding: '0 20px 18px 20px'
          }}
        >
          {/* Cols 1-3: Focus & Scope */}
          <div style={{ gridColumn: 'span 3' }} className="flex flex-col gap-[8px]">
            <span style={{ color: 'rgb(128, 128, 128)' }}>Focus &amp; Scope</span>
            <div className="flex flex-col text-black">
              {ABOUT_AWARDS.map((a) => (
                <span key={a}>{a}</span>
              ))}
            </div>
          </div>

          {/* Cols 4-6: Design Notes */}
          <div style={{ gridColumn: 'span 3' }} className="relative z-[7] flex flex-col gap-[8px]">
            <span style={{ color: 'rgb(128, 128, 128)' }}>Design Notes</span>
            <div className="flex flex-col items-start gap-[1px] text-black">
              {ABOUT_PUBLICATIONS.map((pub) =>
                pub.href ? (
                  <a
                    key={pub.label}
                    href={pub.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black no-underline"
                  >
                    <SlidingUnderline mode="always" color="#000000" gap={0} sound>
                      {pub.label}
                    </SlidingUnderline>
                  </a>
                ) : (
                  <span key={pub.label}>{pub.label}</span>
                )
              )}
            </div>
          </div>

          {/* Cols 7-10: Capabilities + Process & Approach */}
          <div style={{ gridColumn: 'span 4' }} className="flex flex-col" >
            <div
              className="flex flex-col"
              style={{
                width: '220px',
                gap: isXl ? '39px' : is1440 ? '26px' : '32px'
              }}
            >
              <div className="flex flex-col gap-[8px]">
                <span style={{ color: 'rgb(128, 128, 128)' }}>Capabilities</span>
                <div className="flex flex-col text-black">
                  {ABOUT_CAPABILITIES.flat().map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.play('open', 150);
                    setActiveCard(null);
                    setProcessOpen(true);
                  }}
                  className="ui-preset cursor-pointer border-0 bg-transparent p-0 text-black"
                >
                  <SlidingUnderline mode="always" color="#000000" gap={1} sound>
                    Process &amp; Approach
                  </SlidingUnderline>
                </button>
              </div>
            </div>
          </div>

          {/* Cols 11-15: Second Red Bio Statement */}
          <div style={{ gridColumn: 'span 5' }}>
            <h2
              className="font-display m-0 uppercase"
              style={{
                fontSize: `${h2Size}px`,
                lineHeight: '128%',
                letterSpacing: '0.01em',
                color: '#ff4949',
                width: isXl ? '656px' : is1440 ? '382px' : '531px',
                maxWidth: '100%'
              }}
            >
              {ABOUT_BIO_BOTTOM_DESKTOP}
            </h2>
          </div>

          {/* Col 16: Trusted by */}
          <div style={{ gridColumn: 'span 1' }} className="flex flex-col gap-[8px]">
            <span style={{ color: 'rgb(128, 128, 128)' }}>Trusted by</span>
            <div className="flex flex-col text-black">
              {ABOUT_TRUSTED_BY.map((c) => (
                <span key={c} className="whitespace-nowrap">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      <RiveInfoPanel card={activeCard} onClose={() => setActiveCard(null)} />
      <ProcessDrawer open={processOpen} onClose={() => setProcessOpen(false)} />
    </main>
  );
};
