import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { NAV_ITEMS, SITE_EMAIL } from '../../data/site';
import { soundManager } from '../../lib/audio';
import { NavArrowSvg, PlayTriangleSvg } from '../icons/Icons';
import { SlidingUnderline } from '../ui/SlidingUnderline';

interface MobileMenuProps {
  open: boolean;
  activeNavIndex: number;
  onClose: () => void;
  onNavigate: (href: string, transitionLabel: string) => void;
  onOpenContact: () => void;
  onOpenShowreel: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  open,
  activeNavIndex,
  onClose,
  onNavigate,
  onOpenContact,
  onOpenShowreel
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [emailStatus, setEmailStatus] = useState<'default' | 'copied'>('default');
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    html.dataset.mobileMenuOpen = String(open);
    if (open) {
      html.setAttribute('data-btn-menu-logo-hidden', 'true');
    } else {
      html.removeAttribute('data-btn-menu-logo-hidden');
    }
  }, [open]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>('[aria-label="mmenu"]');

    gsap.killTweensOf([el, items]);
    if (open) {
      el.style.pointerEvents = 'auto';
      const tl = gsap.timeline();
      tl.to(el, { autoAlpha: 1, duration: 0.28, ease: 'power2.out' }, 0);
      tl.fromTo(
        items,
        { autoAlpha: 0, y: 8, filter: 'blur(10px)' },
        { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.45, ease: 'power2.out', stagger: 0.05 },
        0.04
      );
    } else {
      const tl = gsap.timeline({
        onComplete: () => {
          el.style.pointerEvents = 'none';
        }
      });
      tl.to(
        Array.from(items).reverse(),
        { autoAlpha: 0, y: 6, filter: 'blur(8px)', duration: 0.22, ease: 'power2.inOut', stagger: 0.03 },
        0
      );
      tl.to(el, { autoAlpha: 0, duration: 0.2, ease: 'power2.inOut' }, 0.04);
    }
  }, [open]);

  const handleCopyEmail = () => {
    soundManager.play('hover', 80);
    navigator.clipboard?.writeText(SITE_EMAIL).catch(() => {});
    setEmailStatus('copied');
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setEmailStatus('default'), 3000);
  };

  return (
    <div
      ref={containerRef}
      data-framer-name="Menumobile"
      aria-label="mobilem"
      className="fixed inset-0 z-[8] flex h-[100dvh] flex-col items-end justify-end bg-[#ececec] p-[16px] min-[1200px]:hidden"
      style={{ opacity: 0, visibility: 'hidden', pointerEvents: 'none' }}
    >
      <div className="relative flex h-[71%] w-full flex-col items-start justify-between">
        {/* Tagline */}
        <p aria-label="mmenu" className="m-0 text-[12px] leading-[130%] font-medium text-black">
          Independent designer
          <br />
          Working globally
        </p>

        {/* Mobile Nav Menu (`30px`, `line-height: 33px`, black) */}
        <nav aria-label="mmenu" className="relative flex w-[220px]" style={{ height: `${NAV_ITEMS.length * 33}px` }}>
          <div
            className="pointer-events-none absolute left-0 text-black"
            style={{ top: `${activeNavIndex * 33 + 11}px` }}
          >
            <NavArrowSvg scale={1.7} />
          </div>
          <div className="flex flex-col">
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  onClose();
                  if (item.label === 'CONTACT') {
                    soundManager.play('open', 250);
                    onOpenContact();
                  } else {
                    onNavigate(item.href, item.transitionLabel);
                  }
                }}
                className="font-display m-0 cursor-pointer border-0 bg-transparent p-0 text-left text-[30px] leading-[33px] tracking-normal uppercase text-black"
                style={{
                  transform: idx === activeNavIndex ? 'translate3d(32px, 0, 0)' : 'translate3d(0, 0, 0)'
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Vertical Copy Email */}
        <div aria-label="mmenu" className="flex flex-col items-start gap-[4px] text-[12px] leading-none font-medium">
          <span style={{ color: emailStatus === 'copied' ? '#FF4949' : '#7A7A7A' }}>
            {emailStatus === 'copied' ? 'Copied' : 'For inquiries'}
          </span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="cursor-pointer border-0 bg-transparent p-0 text-[12px] font-medium text-[#181818]"
          >
            <SlidingUnderline mode="always" color="#181818" gap={2}>
              {SITE_EMAIL}
            </SlidingUnderline>
          </button>
        </div>

        {/* Bottom-right Showreel trigger */}
        <button
          type="button"
          onClick={() => {
            soundManager.play('open', 200);
            onOpenShowreel();
          }}
          className="absolute right-0 bottom-0 z-[9] inline-flex cursor-pointer items-center gap-[6px] border-0 bg-transparent p-0 text-[12px] font-medium text-black transition-colors hover:text-[#ff4948]"
        >
          <SlidingUnderline mode="always" color="currentColor" gap={1}>
            &lsquo;25 showreel
          </SlidingUnderline>
          <PlayTriangleSvg size={10} />
        </button>
      </div>
    </div>
  );
};
