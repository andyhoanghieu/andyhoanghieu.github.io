import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export interface LightboxEntry {
  id: string;
  type: 'image' | 'video' | 'vimeo';
  src: string;
  alt: string;
  aspectRatio?: number;
}

const registry = new Map<HTMLElement, LightboxEntry>();

function getOrderedGallery(): LightboxEntry[] {
  if (typeof document === 'undefined') return [];
  return Array.from(document.querySelectorAll<HTMLElement>('[data-parallax-review-item="true"]'))
    .filter((el) => {
      if (!el.isConnected || el.getClientRects().length === 0) return false;
      const cs = getComputedStyle(el);
      return cs.display !== 'none' && cs.visibility !== 'hidden';
    })
    .map((el) => registry.get(el))
    .filter((x): x is LightboxEntry => Boolean(x));
}

function fitOverlayBox(ratio: number | undefined, vw: number, vh: number) {
  if (!ratio || vw <= 0 || vh <= 0) return null;
  const maxW = Math.min(vw * 0.92, 1600);
  const maxH = Math.min(vh * 0.88, 1100);
  let w = Math.min(maxW, maxH * ratio);
  let h = w / ratio;
  if (h > maxH) {
    h = maxH;
    w = h * ratio;
  }
  return { width: `${Math.round(w)}px`, height: `${Math.round(h)}px` };
}

interface NavBtnProps {
  side: 'left' | 'right';
  label: string;
  onActivate: () => void;
}

const LightboxNavButton: React.FC<NavBtnProps> = ({ side, label, onActivate }) => {
  const lineRef = useRef<HTMLSpanElement>(null);

  const animateLine = (enter: boolean) => {
    const el = lineRef.current;
    if (!el) return;
    const currentTransform = getComputedStyle(el).transform;
    el.getAnimations().forEach((a) => a.cancel());
    const anim = el.animate(
      [
        { transform: currentTransform === 'none' ? 'translate3d(-120%, 0, 0)' : currentTransform },
        { transform: enter ? 'translate3d(0, 0, 0)' : 'translate3d(120%, 0, 0)' }
      ],
      {
        duration: enter ? 900 : 1150,
        easing: enter ? 'cubic-bezier(0.22, 1, 0.36, 1)' : 'cubic-bezier(0.4, 0, 0.2, 1)',
        fill: 'forwards'
      }
    );
    if (!enter) {
      anim.onfinish = () => {
        anim.cancel();
        el.style.transform = 'translate3d(-120%, 0, 0)';
      };
    }
  };

  return (
    <button
      type="button"
      aria-label={`${label} media`}
      data-parallax-review-navigation="true"
      onClick={(e) => {
        e.stopPropagation();
        onActivate();
      }}
      onMouseEnter={() => animateLine(true)}
      onMouseLeave={() => animateLine(false)}
      style={{
        position: 'fixed',
        top: '50%',
        [side]: '16px',
        zIndex: 2,
        appearance: 'none',
        border: 0,
        padding: '12px 0',
        background: 'transparent',
        color: '#FFFFFF',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        gap: 0,
        fontFamily: 'var(--font-sans)',
        fontWeight: 500,
        fontSize: '12px',
        lineHeight: 1,
        letterSpacing: '0.01em',
        cursor: 'pointer'
      }}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        style={{ position: 'relative', display: 'block', width: '100%', height: 1, overflow: 'hidden', marginTop: 2 }}
      >
        <span
          ref={lineRef}
          style={{
            position: 'absolute',
            inset: '0 -2px',
            display: 'block',
            background: 'currentColor',
            transform: 'translate3d(-120%, 0, 0)',
            willChange: 'transform'
          }}
        />
      </span>
    </button>
  );
};

interface ParallaxMediaProps {
  id: string;
  type: 'image' | 'video' | 'vimeo';
  src: string;
  alt: string;
  aspectRatio?: number;
  enableLightbox?: boolean;
  enableHoverZoom?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * `Imagepanalax` media tile + fullscreen keyboard/swipe gallery lightbox.
 */
export const ParallaxMedia: React.FC<ParallaxMediaProps> = ({
  id,
  type,
  src,
  alt,
  aspectRatio,
  enableLightbox = true,
  enableHoverZoom = false,
  className = '',
  style
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [hovered, setHovered] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [naturalRatio, setNaturalRatio] = useState<number | undefined>(aspectRatio);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mediaVisible, setMediaVisible] = useState(true);
  const [gallery, setGallery] = useState<LightboxEntry[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const swipedRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);
  const switchTimerRef = useRef<number | null>(null);
  const currentIdxRef = useRef(0);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setImgLoaded(true);
    } else {
      setImgLoaded(false);
    }
  }, [src]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !enableLightbox || !src) return;
    el.setAttribute('data-parallax-review-item', 'true');
    registry.set(el, { id, type, src, alt, aspectRatio: naturalRatio });
    return () => {
      el.removeAttribute('data-parallax-review-item');
      registry.delete(el);
    };
  }, [id, type, src, alt, naturalRatio, enableLightbox]);

  const closeLightbox = useCallback(() => {
    if (switchTimerRef.current !== null) {
      window.clearTimeout(switchTimerRef.current);
      switchTimerRef.current = null;
    }
    setVisible(false);
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false);
      closeTimerRef.current = null;
    }, 260);
  }, []);

  const stepGallery = useCallback(
    (delta: number) => {
      if (gallery.length < 2) return;
      const next = ((currentIdxRef.current + delta) % gallery.length + gallery.length) % gallery.length;
      setMediaVisible(false);
      if (switchTimerRef.current !== null) window.clearTimeout(switchTimerRef.current);
      switchTimerRef.current = window.setTimeout(() => {
        currentIdxRef.current = next;
        setActiveIdx(next);
        switchTimerRef.current = null;
        requestAnimationFrame(() => setMediaVisible(true));
      }, 160);
    },
    [gallery.length]
  );

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.setAttribute('data-parallax-lightbox-open', 'true');
    const blockWheel = (e: WheelEvent) => {
      if (e.cancelable) e.preventDefault();
      e.stopImmediatePropagation();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
        return;
      }
      if (gallery.length > 1 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        e.preventDefault();
        stepGallery(e.key === 'ArrowLeft' ? -1 : 1);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', blockWheel, { capture: true, passive: false });
    return () => {
      html.removeAttribute('data-parallax-lightbox-open');
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', blockWheel, true);
    };
  }, [open, gallery.length, closeLightbox, stepGallery]);

  const openLightbox = () => {
    if (!enableLightbox || !src) return;
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    const items = getOrderedGallery();
    const list = items.length > 0 ? items : [{ id, type, src, alt, aspectRatio: naturalRatio }];
    const idx = Math.max(0, list.findIndex((item) => item.id === id));
    currentIdxRef.current = idx;
    setGallery(list);
    setActiveIdx(idx);
    setMediaVisible(true);
    setOpen(true);
    window.setTimeout(() => setVisible(true), 24);
  };

  const activeItem = gallery[activeIdx] ?? { id, type, src, alt, aspectRatio: naturalRatio };
  const overlaySize = fitOverlayBox(
    activeItem.aspectRatio ?? (activeItem.type === 'vimeo' ? 16 / 9 : undefined),
    typeof window !== 'undefined' ? window.innerWidth : 1440,
    typeof window !== 'undefined' ? window.innerHeight : 900
  );

  const mediaTransitionStyle: React.CSSProperties = {
    opacity: mediaVisible ? 1 : 0,
    filter: mediaVisible ? 'blur(0px)' : 'blur(7px)',
    transform: mediaVisible ? 'scale(1)' : 'scale(0.975)',
    transition: mediaVisible
      ? 'opacity 420ms cubic-bezier(0.22, 1, 0.36, 1), filter 420ms cubic-bezier(0.22, 1, 0.36, 1), transform 420ms cubic-bezier(0.22, 1, 0.36, 1)'
      : 'opacity 150ms ease-in, filter 150ms ease-in, transform 150ms ease-in',
    willChange: 'opacity, filter, transform'
  };

  return (
    <>
      <div
        ref={containerRef}
        aria-label="ParallaxScrollImage"
        onClick={openLightbox}
        onMouseEnter={() => enableHoverZoom && setHovered(true)}
        onMouseLeave={() => enableHoverZoom && setHovered(false)}
        className={className}
        style={{
          position: 'relative',
          display: 'block',
          width: '100%',
          overflow: 'hidden',
          cursor: enableLightbox ? 'pointer' : 'default',
          aspectRatio: type !== 'image' ? `${naturalRatio ?? 16 / 9}` : undefined,
          ...style
        }}
      >
        {type === 'vimeo' ? (
          <iframe
            src={src}
            title={alt || 'Vimeo video'}
            loading="lazy"
            allow="autoplay; fullscreen; picture-in-picture"
            tabIndex={-1}
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              border: 0,
              background: '#000',
              pointerEvents: 'none'
            }}
          />
        ) : type === 'video' ? (
          <video
            src={src}
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              objectFit: 'cover',
              transform: enableHoverZoom && hovered ? 'scale(1.06)' : 'scale(1)',
              transition: enableHoverZoom ? 'transform 720ms cubic-bezier(0.22, 1, 0.36, 1)' : undefined
            }}
          />
        ) : (
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            onLoad={(e) => {
              setImgLoaded(true);
              const t = e.currentTarget;
              if (t.naturalWidth > 0 && t.naturalHeight > 0) {
                setNaturalRatio(t.naturalWidth / t.naturalHeight);
              }
            }}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              objectFit: 'cover',
              opacity: imgLoaded ? 1 : 0,
              transform: enableHoverZoom && hovered ? 'scale(1.06)' : 'scale(1)',
              transition: enableHoverZoom
                ? 'opacity 450ms cubic-bezier(0.22, 1, 0.36, 1), transform 720ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'opacity 450ms cubic-bezier(0.22, 1, 0.36, 1)',
              pointerEvents: 'none',
              userSelect: 'none'
            }}
          />
        )}
      </div>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            onClick={() => {
              if (!swipedRef.current) closeLightbox();
            }}
            onTouchStartCapture={(e) => {
              if (e.touches.length !== 1) return;
              touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            }}
            onTouchEndCapture={(e) => {
              const start = touchStartRef.current;
              touchStartRef.current = null;
              if (!start || e.changedTouches.length !== 1) return;
              const dx = e.changedTouches[0].clientX - start.x;
              const dy = e.changedTouches[0].clientY - start.y;
              if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.15) {
                swipedRef.current = true;
                stepGallery(dx < 0 ? 1 : -1);
                window.setTimeout(() => {
                  swipedRef.current = false;
                }, 350);
              }
            }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2147483647,
              background: 'rgba(0, 0, 0, 0.84)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '32px',
              cursor: 'pointer',
              opacity: visible ? 1 : 0,
              transition: 'opacity 260ms cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                width: overlaySize?.width ?? 'auto',
                height: overlaySize?.height ?? 'min(88vh, 1100px)',
                maxWidth: 'min(92vw, 1600px)',
                maxHeight: 'min(88vh, 1100px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: visible ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(0, 12px, 0) scale(0.96)',
                opacity: visible ? 1 : 0,
                transition:
                  'width 440ms cubic-bezier(0.22, 1, 0.36, 1), height 440ms cubic-bezier(0.22, 1, 0.36, 1), transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms cubic-bezier(0.22, 1, 0.36, 1)'
              }}
            >
              {activeItem.type === 'vimeo' ? (
                <iframe
                  key={activeItem.src}
                  src={activeItem.src}
                  title={activeItem.alt || 'Vimeo video'}
                  allow="autoplay; fullscreen; picture-in-picture"
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 0,
                    background: '#000',
                    ...mediaTransitionStyle
                  }}
                />
              ) : activeItem.type === 'video' ? (
                <video
                  key={activeItem.src}
                  src={activeItem.src}
                  autoPlay
                  loop
                  playsInline
                  controls
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    width: '100%',
                    height: 'auto',
                    background: '#000',
                    ...mediaTransitionStyle
                  }}
                />
              ) : (
                <img
                  key={activeItem.src}
                  src={activeItem.src}
                  alt={activeItem.alt}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    width: overlaySize ? '100%' : 'auto',
                    height: overlaySize ? '100%' : 'auto',
                    objectFit: 'contain',
                    display: 'block',
                    ...mediaTransitionStyle
                  }}
                />
              )}
            </div>

            {gallery.length > 1 && (
              <>
                <LightboxNavButton side="left" label="Previous" onActivate={() => stepGallery(-1)} />
                <LightboxNavButton side="right" label="Next" onActivate={() => stepGallery(1)} />
              </>
            )}
          </div>,
          document.body
        )}
    </>
  );
};
