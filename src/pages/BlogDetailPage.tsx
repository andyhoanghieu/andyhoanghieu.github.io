import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BLOG_POSTS } from '../data/playground';
import { ParallaxMedia } from '../components/ui/ParallaxMedia';
import { SlidingUnderline } from '../components/ui/SlidingUnderline';
import { soundManager } from '../lib/audio';

interface BlogDetailPageProps {
  onNavigate: (href: string, transitionLabel: string) => void;
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ onNavigate }) => {
  const { slug } = useParams<{ slug: string }>();
  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440));

  const post = BLOG_POSTS.find((p) => p.slug === slug) ?? BLOG_POSTS[0];
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  useEffect(() => {
    document.title = `${post.title} - Andy Hoang Hieu`;
    window.scrollTo(0, 0);
  }, [post.slug, post.title]);

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isMobile = vw < 1200;
  const is2560 = vw >= 2560;
  const isXlHeader = vw >= 2400;
  const sidePad = vw >= 1920 ? 20 : 16;

  return (
    <main
      className="min-h-screen w-full overflow-x-hidden bg-[var(--bg-canvas)]"
      style={{ padding: isMobile ? '0 16px' : `0 ${sidePad}px` }}
    >
      {/* Top gradient scrim so scrolled content never collides with fixed LogoCube3D & Header */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-[8]"
        style={{
          height: isMobile ? '84px' : isXlHeader ? '280px' : '225px',
          background: 'linear-gradient(to bottom, var(--bg-canvas) 0%, var(--bg-canvas) 78%, rgba(235, 235, 235, 0) 100%)'
        }}
      />

      <article
        className="mx-auto w-full max-w-[920px]"
        style={{
          paddingTop: isMobile ? '96px' : is2560 ? '260px' : '215px',
          paddingBottom: isMobile ? '100px' : '160px'
        }}
      >
        {/* Back link */}
        <div className="mb-[28px] min-[1200px]:mb-[40px]">
          <button
            type="button"
            onClick={() => {
              soundManager.play('scroll', 90);
              onNavigate('/playground?tab=blogs', 'PLAYGROUND');
            }}
            className="font-vn inline-flex cursor-pointer items-center gap-[8px] border-0 bg-transparent p-0 text-[13px] font-medium uppercase tracking-[0.04em] text-black/65 transition-colors hover:text-[#FF4949]"
          >
            <span>←</span>
            <SlidingUnderline mode="hover-only" color="#FF4949" gap={2}>
              Quay lại Viết lách
            </SlidingUnderline>
          </button>
        </div>

        {/* Meta */}
        <div className="font-vn mb-[16px] flex flex-wrap items-center gap-x-[16px] gap-y-[6px] text-[12px] uppercase tracking-[0.04em] text-black/55">
          <span className="font-semibold text-[#FF4949]">{post.category}</span>
          <span>•</span>
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>

        {/* Title */}
        <h1
          className="font-vn m-0 mb-[20px] font-semibold tracking-[-0.025em] text-[#050505]"
          style={{
            fontSize: isMobile ? '30px' : is2560 ? '56px' : '46px',
            lineHeight: '1.15'
          }}
        >
          {post.title}
        </h1>

        {/* Lead Excerpt */}
        <p className="font-vn m-0 mb-[36px] max-w-[68ch] text-[16px] leading-[1.6] text-black/70 min-[1200px]:text-[18px]">
          {post.excerpt}
        </p>

        {/* Cover Image */}
        <div className="mb-[48px] w-full overflow-hidden bg-black/5">
          <ParallaxMedia
            id={`blog-cover-${post.id}`}
            type="image"
            src={post.coverImage}
            alt={post.coverAlt}
            aspectRatio={16 / 10}
            enableLightbox
            enableHoverZoom={false}
          />
        </div>

        {/* Article Body */}
        <div className="font-vn flex max-w-[72ch] flex-col gap-[22px] text-[#181818]">
          {post.blocks.map((block, idx) =>
            block.type === 'h3' ? (
              <h2
                key={`${post.slug}-b-${idx}`}
                className="m-0 mt-[20px] text-[21px] font-semibold leading-[1.35] tracking-[-0.015em] text-[#050505] min-[1200px]:text-[24px]"
              >
                {block.text}
              </h2>
            ) : (
              <p
                key={`${post.slug}-b-${idx}`}
                className="m-0 text-[15px] leading-[1.75] text-[#222222] min-[1200px]:text-[16px]"
              >
                {block.text}
              </p>
            )
          )}
        </div>

        {/* Other Posts */}
        <section aria-label="Bài viết khác" className="mt-[88px] border-t border-black/15 pt-[48px]">
          <h2 className="font-display m-0 mb-[28px] text-[28px] uppercase tracking-[-0.01em] text-[#050505] min-[1200px]:text-[36px]">
            CÁC BÀI VIẾT KHÁC
          </h2>
          <div className="grid grid-cols-1 gap-[24px] min-[900px]:grid-cols-2">
            {otherPosts.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => {
                  soundManager.play('scroll', 90);
                  onNavigate(`/playground/blog/${other.slug}`, other.title);
                }}
                className="group flex cursor-pointer flex-col gap-[12px] border-0 bg-transparent p-0 text-left"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-black/5">
                  <img
                    src={other.coverImage}
                    alt={other.coverAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col gap-[4px]">
                  <span className="font-vn text-[11px] uppercase tracking-[0.04em] text-black/50">
                    {other.date} • {other.readTime}
                  </span>
                  <h3 className="font-vn m-0 text-[17px] font-semibold leading-[1.35] text-[#050505] transition-colors group-hover:text-[#FF4949]">
                    {other.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
};
