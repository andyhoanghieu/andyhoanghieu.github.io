import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BLOG_POSTS, PLAYGROUND_ITEMS } from '../data/playground';
import { MusicPlayerSection } from '../components/playground/MusicPlayerSection';
import { SlidingUnderline } from '../components/ui/SlidingUnderline';
import { soundManager } from '../lib/audio';

type PlaygroundTab = 'blogs' | 'music';

interface PlaygroundPageProps {
  onNavigate: (href: string, transitionLabel: string) => void;
}

export const PlaygroundPage: React.FC<PlaygroundPageProps> = ({ onNavigate }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab: PlaygroundTab = searchParams.get('tab') === 'music' ? 'music' : 'blogs';

  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440));
  const [activeTab, setActiveTab] = useState<PlaygroundTab>(initialTab);

  useEffect(() => {
    document.title = 'Playground - Andy Hoang Hieu';
    window.scrollTo(0, 0);
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (paramTab === 'music' || paramTab === 'blogs') {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  const isMobile = vw < 1200;
  const is1920 = vw >= 1920 && vw < 2560;
  const is2560 = vw >= 2560;
  const isXlHeader = vw >= 2400;

  const sidePad = is1920 || is2560 ? 20 : 16;

  const tabs: Array<{ id: PlaygroundTab; label: string; count: number }> = [
    { id: 'blogs', label: 'VIẾT LÁCH', count: BLOG_POSTS.length },
    { id: 'music', label: 'HÉT HÒ', count: PLAYGROUND_ITEMS.length }
  ];

  const handleTabChange = (next: PlaygroundTab) => {
    if (next === activeTab) return;
    soundManager.play('scroll', 90);
    setActiveTab(next);
    setSearchParams({ tab: next }, { replace: true });
  };

  return (
    <main
      data-framer-name="Playground"
      className={`w-full overflow-x-hidden bg-[var(--bg-canvas)] ${
        activeTab === 'music'
          ? 'min-h-screen min-[1200px]:flex min-[1200px]:h-[100dvh] min-[1200px]:flex-col min-[1200px]:overflow-hidden'
          : 'min-h-screen'
      }`}
      style={{ padding: isMobile ? '0 16px' : `0 ${sidePad}px` }}
    >
      {/* Fixed top gradient scrim so scrolled content never collides with LogoCube3D & Header */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-[8]"
        style={{
          height: isMobile ? '84px' : isXlHeader ? '280px' : '225px',
          background:
            'linear-gradient(to bottom, var(--bg-canvas) 0%, var(--bg-canvas) 78%, rgba(235, 235, 235, 0) 100%)'
        }}
      />

      {/* Compact Hero Intro (clears fixed Header & LogoCube3D without wasted empty space) */}
      <section
        className="flex w-full flex-col justify-between gap-[16px] min-[1200px]:flex-row min-[1200px]:items-end"
        style={{
          paddingTop: isMobile ? '92px' : is2560 ? '250px' : '205px',
          paddingBottom: isMobile ? '28px' : '32px'
        }}
      >
        <p className="font-vn m-0 max-w-[460px] text-[14px] leading-[1.6] text-black/80 min-[1920px]:text-[16px]">
          Ngoài giờ làm Product Design: vài dòng viết lách lằng nhằng và những bản guitar, sáo trúc thu mộc lúc
          hứng lên.
        </p>

        <div
          data-framer-name="number"
          className="hidden select-none text-right text-white min-[1200px]:block"
          style={{
            fontFamily: 'var(--font-bolton-bold)',
            fontWeight: 700,
            fontSize: is2560 ? '140px' : '108px',
            letterSpacing: '-0.03em',
            lineHeight: '0.78em'
          }}
        >
          {String(activeTab === 'music' ? PLAYGROUND_ITEMS.length : BLOG_POSTS.length).padStart(2, '0')}
        </div>
      </section>

      {/* 2 Explicit Category Tabs: VIẾT LÁCH | HÉT HÒ */}
      <nav
        aria-label="Playground categories"
        className="flex flex-wrap items-center gap-[28px] border-b border-black/15 pb-[18px] min-[1200px]:gap-[48px]"
        style={{ marginBottom: isMobile ? '28px' : '36px' }}
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={`font-vn flex cursor-pointer items-baseline gap-[8px] border-0 bg-transparent p-0 text-[16px] tracking-[0.04em] uppercase transition-colors duration-200 min-[1200px]:text-[20px] ${
                active ? 'font-semibold text-[#FF4949]' : 'font-medium text-black/50 hover:text-black'
              }`}
            >
              <SlidingUnderline mode="hover-only" color={active ? '#FF4949' : '#050505'} gap={3}>
                {tab.label}
              </SlidingUnderline>
              <span className="text-[12px] opacity-75">({String(tab.count).padStart(2, '0')})</span>
            </button>
          );
        })}
      </nav>

      {/* Tab 1: VIẾT LÁCH (5 Blogs with Cover Images & Internal Reader) */}
      {activeTab === 'blogs' && (
        <section aria-label="Viết lách" style={{ paddingBottom: '140px' }}>
          <div className="mb-[28px]">
            <p className="font-vn m-0 text-[13px] leading-[1.55] text-black/65 min-[1200px]:text-[14px]">
              Tư duy thiết kế (của mình) và những thứ lằng nhằng khác — Những thứ mình học được khi làm UI/UX, và
              đôi khi là chẳng làm gì cả :)))
            </p>
          </div>

          <div className="flex flex-col border-t border-black/15">
            {BLOG_POSTS.map((post, idx) => (
              <button
                key={post.id}
                type="button"
                onClick={() => {
                  soundManager.play('scroll', 90);
                  onNavigate(`/playground/blog/${post.slug}`, post.title);
                }}
                className="group grid w-full cursor-pointer grid-cols-1 gap-[18px] border-0 border-b border-black/15 bg-transparent px-0 py-[24px] text-left transition-colors duration-300 min-[1200px]:grid-cols-12 min-[1200px]:items-center min-[1200px]:gap-[28px] min-[1200px]:py-[30px]"
              >
                {/* Cols 1-3: Cover Thumbnail */}
                <div className="aspect-[16/10] w-full overflow-hidden bg-black/5 min-[1200px]:col-span-3">
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                {/* Cols 4-6: Number + Category + Date */}
                <div className="flex items-baseline justify-between gap-[16px] min-[1200px]:col-span-3 min-[1200px]:flex-col min-[1200px]:justify-center min-[1200px]:gap-[10px]">
                  <span
                    className="font-display text-[28px] text-black/35 transition-colors duration-300 group-hover:text-[#FF4949] min-[1200px]:text-[40px]"
                    style={{ lineHeight: '1em' }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex flex-col items-end min-[1200px]:items-start">
                    <span className="font-vn text-[11px] font-medium uppercase tracking-[0.04em] text-black/55">
                      {post.category}
                    </span>
                    <span className="font-vn mt-[2px] text-[12px] text-black/45">
                      {post.date} • {post.readTime}
                    </span>
                  </div>
                </div>

                {/* Cols 7-12: Oversized Title + Excerpt */}
                <div className="flex flex-col gap-[8px] min-[1200px]:col-span-6">
                  <div className="flex items-start justify-between gap-[16px]">
                    <h3 className="font-vn m-0 text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#050505] transition-colors duration-300 group-hover:text-[#FF4949] min-[1200px]:text-[28px] min-[1920px]:text-[34px]">
                      {post.title}
                    </h3>
                    <span className="font-display shrink-0 text-[24px] text-black/30 transition-all duration-300 group-hover:translate-x-[4px] group-hover:-translate-y-[4px] group-hover:text-[#FF4949] min-[1200px]:text-[30px]">
                      ↗
                    </span>
                  </div>
                  <p className="font-vn m-0 max-w-[64ch] text-[14px] leading-[1.55] text-black/65 min-[1200px]:text-[15px]">
                    {post.excerpt}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Tab 2: HÉT HÒ (Spotify-style Editorial Video Stage + Tracklist + Persistent Bottom Player) */}
      <MusicPlayerSection visible={activeTab === 'music'} />
    </main>
  );
};
