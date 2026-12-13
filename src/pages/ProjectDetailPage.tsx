import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProjectBySlug, PROJECTS, type ProjectArticleBlock } from '../data/projects';
import { soundManager } from '../lib/audio';
import { SlidingUnderline } from '../components/ui/SlidingUnderline';
import { ParallaxMedia } from '../components/ui/ParallaxMedia';
import { ThumbnailMinimap } from '../components/project/ThumbnailMinimap';
import { StructuredCaseStudyBlockRenderer } from '../components/project/CaseStudyBlocks';

interface ProjectDetailPageProps {
  onNavigate: (href: string, transitionLabel: string) => void;
}

function renderArticleBlocks(blocks: ProjectArticleBlock[], slug: string) {
  return (
    <div className="font-vn flex w-full flex-col gap-[24px] text-[#181818]">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2
                key={`${slug}-b-${idx}`}
                className="mt-[24px] mb-0 w-full text-[24px] font-semibold leading-[1.35] tracking-[-0.02em] text-black"
              >
                {block.text}
              </h2>
            );
          case 'h3':
            return (
              <h3
                key={`${slug}-b-${idx}`}
                className="mt-[12px] mb-0 w-full text-[18px] font-semibold leading-[1.4] text-black"
              >
                {block.text}
              </h3>
            );
          case 'p':
            return (
              <p
                key={`${slug}-b-${idx}`}
                className={`my-0 w-full text-[15px] leading-[1.7] text-[#222222] ${
                  block.italic ? 'italic text-[#555555]' : ''
                }`}
              >
                {block.text}
              </p>
            );
          case 'ul':
            return (
              <ul
                key={`${slug}-b-${idx}`}
                className="my-0 flex w-full list-disc flex-col gap-[8px] pl-[20px] text-[15px] leading-[1.7] text-[#222222]"
              >
                {block.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol
                key={`${slug}-b-${idx}`}
                className="my-0 flex w-full list-decimal flex-col gap-[8px] pl-[20px] text-[15px] leading-[1.7] text-[#222222]"
              >
                {block.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ol>
            );
          case 'img': {
            const ratio = block.width && block.height ? block.width / block.height : undefined;
            const isMobilePortrait = ratio !== undefined && ratio < 0.72;
            return (
              <div
                key={`${slug}-b-${idx}`}
                className={`my-[12px] w-full ${isMobilePortrait ? 'mx-auto max-w-[380px]' : ''}`}
              >
                <ParallaxMedia
                  id={`${slug}-article-${idx}`}
                  type="image"
                  src={block.src}
                  alt={block.alt || `${slug} illustration ${idx + 1}`}
                  aspectRatio={ratio}
                  enableLightbox
                  enableHoverZoom
                />
              </div>
            );
          }
          default:
            return <StructuredCaseStudyBlockRenderer key={`${slug}-b-${idx}`} block={block} />;
        }
      })}
    </div>
  );
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ onNavigate }) => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug || '') ?? PROJECTS[0];
  const nextProject = getProjectBySlug(project.nextSlug) ?? PROJECTS[0];

  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440));
  const [titleHidden, setTitleHidden] = useState(false);
  const [hudHidden, setHudHidden] = useState(false);

  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const nextSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = `${project.title} - Andy Hoang Hieu`;
    setTitleHidden(false);
    setHudHidden(false);
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = 0;
    }
    window.scrollTo(0, 0);
  }, [project.slug, project.title]);

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isMobile = vw < 1100;
  const is1440 = vw >= 1100 && vw < 1920;
  const is2560 = vw >= 2560;

  // Desktop: fade/blur bottom-right red title past 5% scroll + auto-hide HUD when Next Project enters view
  useEffect(() => {
    if (isMobile) return;
    const scroller = scrollAreaRef.current;
    if (!scroller) return;

    const onScroll = () => {
      const max = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
      const progress = scroller.scrollTop / max;
      setTitleHidden(progress >= 0.05);
    };

    scroller.addEventListener('scroll', onScroll, { passive: true });

    let obs: IntersectionObserver | null = null;
    if (nextSectionRef.current && typeof IntersectionObserver !== 'undefined') {
      obs = new IntersectionObserver(
        (entries) => {
          setHudHidden(Boolean(entries[0]?.isIntersecting));
        },
        { root: scroller, threshold: 0.05 }
      );
      obs.observe(nextSectionRef.current);
    }

    return () => {
      scroller.removeEventListener('scroll', onScroll);
      obs?.disconnect();
    };
  }, [isMobile, project.slug]);

  if (isMobile) {
    return (
      <main className="min-h-screen w-full overflow-x-hidden bg-[var(--bg-canvas)]">
        {/* Top Centered Red Project Title */}
        <h1
          data-framer-name="Title"
          className="font-display m-0 text-center uppercase"
          style={{
            padding: '193px 24px 32px 24px',
            fontSize: '39px',
            lineHeight: '100%',
            letterSpacing: '0.01em',
            color: 'rgb(255, 73, 73)'
          }}
        >
          {project.title}
        </h1>

        {/* Mobile Metadata Stack */}
        <section
          data-framer-name="mid"
          className="ui-preset flex flex-col gap-[32px] px-[16px] pb-[144px] text-black"
          style={{ fontWeight: 500, fontSize: '12px', lineHeight: '135%' }}
        >
          {project.about && (
            <div className="flex items-start gap-[16px]">
              <span className="shrink-0 text-black/50" style={{ width: '71px' }}>
                About
              </span>
              <p className="m-0 flex-1">{project.about}</p>
            </div>
          )}

          <div className="flex flex-wrap items-start gap-[24px]">
            <div className="flex items-start gap-[16px]" style={{ width: '208px' }}>
              <div className="flex shrink-0 flex-col text-black/50" style={{ width: '71px' }}>
                {project.roleLabels.map((lbl, i) => (
                  <span key={i}>{lbl}</span>
                ))}
              </div>
              <div className="flex flex-col">
                {project.roleValues.map((val, i) => (
                  <span key={i}>{val}</span>
                ))}
              </div>
            </div>

            {project.launch && (
              <div className="flex items-start gap-[16px]">
                <span className="text-black/50">Launch</span>
                <span>{project.launch}</span>
              </div>
            )}
          </div>

          {project.recognition.length > 0 && (
            <div className="flex items-start gap-[16px]">
              <span className="shrink-0 text-black/50" style={{ width: '71px' }}>
                Recognition
              </span>
              <div className="flex flex-col">
                {project.recognition.map((rec, i) => (
                  <span key={i}>{rec}</span>
                ))}
              </div>
            </div>
          )}

          {project.liveUrl && (
            <div style={{ paddingLeft: '87px' }}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[16px] font-medium text-black no-underline"
              >
                <SlidingUnderline mode="always" color="#000000" gap={2} sound>
                  {project.buttonLabel} &rarr;
                </SlidingUnderline>
              </a>
            </div>
          )}
        </section>

        {/* Mobile Full-Width Cover + Case Study */}
        <section className="flex flex-col px-[16px]" style={{ gap: '24px' }}>
          {project.articleBlocks && project.articleBlocks.length > 0 ? (
            <>
              <ParallaxMedia
                id={`${project.slug}-cover-mobile`}
                type="image"
                src={project.coverImage}
                alt={project.title}
                aspectRatio={4 / 3}
                enableLightbox
                enableHoverZoom={false}
              />
              {renderArticleBlocks(project.articleBlocks, project.slug)}
            </>
          ) : (
            project.gallery.map((item, idx) => (
              <ParallaxMedia
                key={`${project.slug}-${idx}`}
                id={`${project.slug}-${idx}`}
                type={item.type}
                src={item.src}
                alt={item.alt}
                aspectRatio={item.width && item.height ? item.width / item.height : undefined}
                enableLightbox
                enableHoverZoom={false}
              />
            ))
          )}
        </section>

        {/* Mobile Next Project Footer */}
        <section className="flex min-h-[60vh] flex-col items-center justify-center gap-[16px] px-[16px] py-[80px]">
          <span className="ui-preset text-[#050505]">Next project</span>
          <button
            type="button"
            onClick={() => {
              soundManager.play('scroll', 100);
              onNavigate(`/project/${nextProject.slug}`, nextProject.title);
            }}
            className="font-display cursor-pointer border-0 bg-transparent p-0 text-center uppercase"
            style={{
              fontSize: '32px',
              lineHeight: '100%',
              color: 'rgb(255, 72, 72)'
            }}
          >
            <SlidingUnderline mode="hover-only" color="rgb(255, 72, 72)" gap={4} sound>
              {nextProject.title}
            </SlidingUnderline>
          </button>
        </section>
      </main>
    );
  }

  /* Desktop >= 1100px: 100vh viewport with internal scrollable center showcase */
  return (
    <main
      aria-label="scrollarea"
      className="relative flex h-[100vh] w-full flex-row overflow-hidden bg-[var(--bg-canvas)]"
    >
      {/* Left Floating Info Sidebar (`mid`, mix-blend-mode: difference, cols 1-4) */}
      <aside
        data-framer-name="mid"
        className="pointer-events-none fixed right-0 left-0 z-[6] grid"
        style={{
          top: '56%',
          transform: 'translateY(-50%)',
          padding: '0 20px',
          mixBlendMode: 'difference',
          gridTemplateColumns: 'repeat(16, minmax(50px, 1fr))',
          gap: '10px 20px',
          opacity: hudHidden ? 0 : 1,
          transition: 'opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
        }}
      >
        <div
          className="ui-preset flex flex-col text-white"
          style={{
            gridColumn: 'span 4',
            gap: is1440 ? '36px' : '44px'
          }}
        >
          {/* About row */}
          {project.about && (
            <div
              className="flex items-start"
              style={{ gap: is2560 ? '99px' : is1440 ? '74px' : '54px' }}
            >
              <span className="shrink-0 text-white/50">About</span>
              <p
                className="m-0"
                style={{ width: is2560 ? '351px' : is1440 ? '210px' : '310px' }}
              >
                {project.about}
              </p>
            </div>
          )}

          {/* Credits + Launch row */}
          <div className="flex items-start gap-[24px]">
            <div
              className="flex items-start"
              style={{ gap: is2560 ? '55px' : is1440 ? '34px' : '19px' }}
            >
              <div
                className="flex shrink-0 flex-col text-white/50"
                style={{ width: is2560 ? '85px' : '70px' }}
              >
                {project.roleLabels.map((lbl, i) => (
                  <span key={i}>{lbl}</span>
                ))}
              </div>
              <div className="flex flex-col">
                {project.roleValues.map((val, i) => (
                  <span key={i}>{val}</span>
                ))}
              </div>
            </div>

            {project.launch && (
              <div className="flex items-start" style={{ gap: '21px' }}>
                <span className="text-white/50">Launch</span>
                <span className="whitespace-nowrap">{project.launch}</span>
              </div>
            )}
          </div>

          {/* Recognition row */}
          {project.recognition.length > 0 && (
            <div className="flex items-start">
              <span
                className="shrink-0 text-white/50"
                style={{ width: is2560 ? '137px' : is1440 ? '104px' : '89px' }}
              >
                Recognition
              </span>
              <div className="flex flex-col">
                {project.recognition.map((rec, i) => (
                  <span key={i}>{rec}</span>
                ))}
              </div>
            </div>
          )}

          {/* Live Link CTA (`Full showcase →`) */}
          {project.liveUrl && (
            <div
              className="pointer-events-auto"
              style={{ paddingLeft: is2560 ? '140px' : is1440 ? '104px' : '90px', paddingTop: '8px' }}
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white no-underline"
                style={{ fontSize: is1440 ? '16px' : '20px', lineHeight: '130%' }}
              >
                <SlidingUnderline mode="always" color="#ffffff" gap={1} sound>
                  {project.buttonLabel} &rarr;
                </SlidingUnderline>
              </a>
            </div>
          )}
        </div>
      </aside>

      {/* Bottom-Left Scroll Hint */}
      <div
        data-framer-name="bottom"
        className="ui-preset pointer-events-none fixed bottom-[20px] left-[20px] z-[7] text-white/50"
        style={{
          mixBlendMode: 'difference',
          opacity: hudHidden ? 0 : 1,
          transition: 'opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
        }}
      >
        Scroll
      </div>

      {/* Bottom-Right Giant Red Project Title (fades & blurs past 5% scroll) */}
      <h1
        data-framer-name="Title"
        className="font-display pointer-events-none fixed right-[32px] bottom-[28px] z-[8] m-0 text-right uppercase select-none"
        style={{
          width: is2560 ? '60%' : '75%',
          fontSize: is1440 ? '112px' : '152px',
          lineHeight: '100%',
          letterSpacing: '0.01em',
          color: 'rgb(255, 73, 73)',
          opacity: titleHidden || hudHidden ? 0 : 1,
          filter: titleHidden || hudHidden ? 'blur(14px)' : 'blur(0px)',
          transition:
            'opacity 1s cubic-bezier(0.22, 1, 0.36, 1), filter 1s cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'opacity, filter'
        }}
      >
        {project.title}
      </h1>

      {/* Center Scrollable Showcase Gallery */}
      <div
        ref={scrollAreaRef}
        aria-label="Imgaeproject"
        className="universal-smooth-scroll relative z-[2] flex h-full w-full flex-1 flex-col items-center overflow-y-auto"
        style={{ gap: '85px' }}
      >
        {/* Top breathing spacer */}
        <div className="w-full shrink-0" style={{ height: '21.5vh' }} aria-hidden="true" />

        {/* Stacked showcase sections (45% viewport width, 0px radius) */}
        {project.articleBlocks && project.articleBlocks.length > 0 ? (
          <>
            <div className="shrink-0" style={{ width: '45%' }}>
              <ParallaxMedia
                id={`${project.slug}-cover`}
                type="image"
                src={project.coverImage}
                alt={project.title}
                aspectRatio={4 / 3}
                enableLightbox
                enableHoverZoom
              />
            </div>
            <div className="shrink-0" style={{ width: '45%' }}>
              {renderArticleBlocks(project.articleBlocks, project.slug)}
            </div>
          </>
        ) : (
          project.gallery.map((item, idx) => (
            <div key={`${project.slug}-${idx}`} className="shrink-0" style={{ width: '45%' }}>
              <ParallaxMedia
                id={`${project.slug}-${idx}`}
                type={item.type}
                src={item.src}
                alt={item.alt}
                aspectRatio={item.width && item.height ? item.width / item.height : undefined}
                enableLightbox
                enableHoverZoom
              />
            </div>
          ))
        )}

        {/* Next Project 100vh Footer */}
        <section
          ref={nextSectionRef}
          aria-label="hideinfo"
          className="flex w-full max-w-[950px] shrink-0 flex-col items-center justify-center gap-[16px]"
          style={{ height: '100vh' }}
        >
          <span className="ui-preset text-center text-[#050505]">Next project</span>
          <button
            type="button"
            onClick={() => {
              soundManager.play('scroll', 100);
              onNavigate(`/project/${nextProject.slug}`, nextProject.title);
            }}
            className="font-display cursor-pointer border-0 bg-transparent p-0 text-center uppercase"
            style={{
              fontSize: is2560 ? '200px' : is1440 ? '120px' : '160px',
              lineHeight: '100%',
              color: 'rgb(255, 72, 72)'
            }}
          >
            <SlidingUnderline mode="hover-only" color="rgb(255, 72, 72)" gap={6} sound>
              {nextProject.title}
            </SlidingUnderline>
          </button>
        </section>
      </div>

      {/* Right Floating Thumbnail Minimap Scroller */}
      <ThumbnailMinimap
        items={project.gallery}
        scrollContainerRef={scrollAreaRef}
        hidden={hudHidden}
      />
    </main>
  );
};
