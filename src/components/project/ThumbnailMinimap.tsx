import React, { useEffect, useRef, useState } from 'react';
import { ProjectGalleryItem } from '../../data/projects';

interface ThumbnailMinimapProps {
  items: ProjectGalleryItem[];
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  hidden?: boolean;
}

const ITEM_WIDTH = 43;
const FALLBACK_ITEM_HEIGHT = 26;
const ITEM_GAP = 7;
const PADDING_X = 1;
const PADDING_Y = 16;
const OUTLINE_WIDTH = 63;
const MIN_OUTLINE_HEIGHT = 32;

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

/**
 * Project Detail Thumbnail Minimap Scroller:
 * 4-iteration fixed-point solver, piecewise-linear DOM sync, and click/drag navigation.
 */
export const ThumbnailMinimap: React.FC<ThumbnailMinimapProps> = ({
  items,
  scrollContainerRef,
  hidden = false
}) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const metricsRef = useRef({
    maxContentOffset: 0,
    maxOutlineTravel: 0,
    outlineHeight: MIN_OUTLINE_HEIGHT,
    scaledContentHeight: 100,
    visualContentHeight: 100,
    frameInset: 0,
    itemRanges: [] as Array<{ top: number; bottom: number }>,
    currentOutlineTop: 0
  });

  const thumbHeights = items.map((it) => {
    if (it.width > 0 && it.height > 0) {
      return Math.max(12, Math.round(ITEM_WIDTH * (it.height / it.width)));
    }
    return FALLBACK_ITEM_HEIGHT;
  });

  const recomputeAndSync = () => {
    const box = boxRef.current;
    const scroller = scrollContainerRef.current;
    const track = trackRef.current;
    const outline = outlineRef.current;
    if (!box || !scroller || !track || !outline || items.length === 0) return;

    const boxH = box.clientHeight || window.innerHeight * 0.4;
    const availTrackH = Math.max(boxH - PADDING_Y * 2, 1);
    const contentHeight =
      thumbHeights.reduce((sum, h) => sum + h, 0) + Math.max(0, thumbHeights.length - 1) * ITEM_GAP;

    const viewportH = scroller.clientHeight || window.innerHeight;
    const maxScroll = Math.max(1, scroller.scrollHeight - viewportH);
    const viewportRatio = clamp(viewportH / (viewportH + maxScroll), 0.08, 1);

    // 4-iteration fixed-point solver matching source `at()`
    let scaledContentHeight = Math.min(contentHeight, availTrackH);
    let outlineHeight = MIN_OUTLINE_HEIGHT;
    let frameInset = 0;
    let visualContentHeight = contentHeight;

    for (let iter = 0; iter < 4; iter++) {
      outlineHeight = clamp(
        scaledContentHeight * viewportRatio,
        MIN_OUTLINE_HEIGHT,
        Math.max(scaledContentHeight, MIN_OUTLINE_HEIGHT)
      );
      frameInset = Math.max((outlineHeight - (thumbHeights[0] ?? FALLBACK_ITEM_HEIGHT)) / 2, 0);
      visualContentHeight = contentHeight + frameInset * 2;
      scaledContentHeight = Math.min(visualContentHeight, availTrackH);
    }

    const maxOutlineTravel = Math.max(scaledContentHeight - outlineHeight, 0);
    const maxContentOffset = Math.max(visualContentHeight - scaledContentHeight, 0);

    // Build thumbnail ranges
    const itemRanges: Array<{ top: number; bottom: number }> = [];
    let cursor = frameInset;
    for (let i = 0; i < thumbHeights.length; i++) {
      itemRanges.push({ top: cursor, bottom: cursor + thumbHeights[i] });
      cursor += thumbHeights[i] + ITEM_GAP;
    }

    // Read real DOM ranges of gallery images inside scrollContainer
    const domNodes = Array.from(scroller.querySelectorAll<HTMLElement>('[aria-label="ParallaxScrollImage"]'));
    const scrollerRect = scroller.getBoundingClientRect();
    const domRanges = domNodes.map((node) => {
      const r = node.getBoundingClientRect();
      const top = r.top - scrollerRect.top + scroller.scrollTop;
      return { top, bottom: top + r.height };
    });

    const scrollTop = scroller.scrollTop;
    const scrollProgress = clamp(scrollTop / maxScroll, 0, 1);

    const mapScrollYToMinimap = (sy: number): number => {
      if (domRanges.length === 0 || domRanges.length !== itemRanges.length) {
        return scrollProgress * visualContentHeight;
      }
      if (sy <= domRanges[0].top) return itemRanges[0].top;
      const last = domRanges.length - 1;
      if (sy >= domRanges[last].bottom) return itemRanges[last].bottom;

      for (let i = 0; i < domRanges.length; i++) {
        const dr = domRanges[i];
        const ir = itemRanges[i];
        if (sy >= dr.top && sy <= dr.bottom) {
          const frac = (sy - dr.top) / Math.max(1, dr.bottom - dr.top);
          return ir.top + frac * (ir.bottom - ir.top);
        }
        if (i < last && sy > dr.bottom && sy < domRanges[i + 1].top) {
          const frac = (sy - dr.bottom) / Math.max(1, domRanges[i + 1].top - dr.bottom);
          return ir.bottom + frac * (itemRanges[i + 1].top - ir.bottom);
        }
      }
      return scrollProgress * visualContentHeight;
    };

    const topY = mapScrollYToMinimap(scrollTop);
    const bottomY = mapScrollYToMinimap(scrollTop + viewportH);
    const dynamicOutlineH = clamp(
      bottomY - topY,
      MIN_OUTLINE_HEIGHT,
      Math.max(scaledContentHeight, MIN_OUTLINE_HEIGHT)
    );
    const maxTop = Math.max(visualContentHeight - dynamicOutlineH, 0);
    const clampedTop = clamp(topY, 0, maxTop);
    const scrollFrac = maxTop <= 0 ? scrollProgress : clampedTop / maxTop;
    const contentOffset = maxContentOffset * scrollFrac;
    const outlineTop = clamp(clampedTop - contentOffset, 0, Math.max(scaledContentHeight - dynamicOutlineH, 0));

    track.style.transform = `translate3d(0, ${-contentOffset}px, 0)`;
    outline.style.height = `${dynamicOutlineH}px`;
    outline.style.transform = `translate3d(0, ${outlineTop}px, 0)`;

    metricsRef.current = {
      maxContentOffset,
      maxOutlineTravel,
      outlineHeight: dynamicOutlineH,
      scaledContentHeight,
      visualContentHeight,
      frameInset,
      itemRanges,
      currentOutlineTop: outlineTop
    };
  };

  useEffect(() => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;
    let rafId = 0;

    const scheduleSync = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(recomputeAndSync);
    };

    scheduleSync();
    scroller.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync);

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleSync) : null;
    if (ro) {
      ro.observe(scroller);
      if (boxRef.current) ro.observe(boxRef.current);
    }

    return () => {
      cancelAnimationFrame(rafId);
      scroller.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      ro?.disconnect();
    };
  }, [items.length, scrollContainerRef]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = boxRef.current;
    const scroller = scrollContainerRef.current;
    if (!box || !scroller) return;

    e.preventDefault();
    setDragging(true);
    const boxRect = box.getBoundingClientRect();
    const localY = e.clientY - boxRect.top - PADDING_Y;
    const { currentOutlineTop, outlineHeight, maxOutlineTravel } = metricsRef.current;

    const insideOutline = localY >= currentOutlineTop && localY <= currentOutlineTop + outlineHeight;
    const grabOffset = insideOutline ? localY - currentOutlineTop : outlineHeight / 2;

    const applyClientY = (clientY: number) => {
      const m = metricsRef.current;
      const denom = Math.max(1, m.scaledContentHeight - m.outlineHeight || maxOutlineTravel);
      const prog = clamp((clientY - boxRect.top - PADDING_Y - grabOffset) / denom, 0, 1);
      const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      scroller.scrollTo({ top: maxScroll * prog, behavior: 'auto' });
    };

    if (!insideOutline) applyClientY(e.clientY);

    const onMove = (ev: PointerEvent) => applyClientY(ev.clientY);
    const onUp = () => {
      setDragging(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  if (items.length === 0) return null;

  const boxW = 98;
  const itemLeft = (boxW - ITEM_WIDTH) / 2 - PADDING_X;
  const outlineLeft = (boxW - OUTLINE_WIDTH) / 2 - PADDING_X + 1;

  return (
    <div
      className="pointer-events-none fixed right-0 left-0 z-[6] hidden min-[1100px]:block"
      style={{
        top: 'calc(50% - 20vh)',
        height: '40vh',
        opacity: hidden ? 0 : 1,
        transition: 'opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
      }}
    >
      <div
        ref={boxRef}
        onPointerDown={onPointerDown}
        className="pointer-events-auto absolute top-0 right-[20px] h-full overflow-hidden select-none"
        style={{
          width: `${boxW}px`,
          padding: `${PADDING_Y}px ${PADDING_X}px`,
          cursor: dragging ? 'grabbing' : 'grab',
          touchAction: 'none'
        }}
      >
        <div className="relative h-full w-full overflow-hidden">
          {/* Thumbnail vertical stack */}
          <div
            ref={trackRef}
            className="absolute top-0 flex flex-col"
            style={{
              left: `${itemLeft}px`,
              width: `${ITEM_WIDTH}px`,
              gap: `${ITEM_GAP}px`,
              paddingTop: `${metricsRef.current.frameInset}px`,
              willChange: 'transform'
            }}
          >
            {items.map((item, idx) => (
              <div
                key={idx}
                style={{
                  width: `${ITEM_WIDTH}px`,
                  height: `${thumbHeights[idx]}px`,
                  backgroundColor: 'rgb(172, 172, 172)',
                  overflow: 'hidden',
                  flexShrink: 0
                }}
              >
                <img
                  src={item.src}
                  alt=""
                  draggable={false}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            ))}
          </div>

          {/* 1px Active Viewport Outline Box */}
          <div
            ref={outlineRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0"
            style={{
              left: `${outlineLeft}px`,
              width: `${OUTLINE_WIDTH}px`,
              height: `${MIN_OUTLINE_HEIGHT}px`,
              border: '1px solid rgb(193, 193, 193)',
              willChange: 'transform, height'
            }}
          />
        </div>
      </div>
    </div>
  );
};
