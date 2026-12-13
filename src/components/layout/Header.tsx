import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { NAV_ITEMS, SITE_EMAIL } from '../../data/site';
import { soundManager } from '../../lib/audio';
import { AudioWaveSvg, MobileLogoSvg, NavArrowSvg } from '../icons/Icons';
import { SlidingUnderline } from '../ui/SlidingUnderline';
import { LogoCube3D } from './LogoCube3D';

function formatHcmcTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).format(new Date());
  } catch {
    return '23:23';
  }
}

interface HeaderProps {
  activeNavIndex: number;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onNavigate: (href: string, transitionLabel: string) => void;
  onOpenContact: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeNavIndex,
  mobileMenuOpen,
  onToggleMobileMenu,
  onNavigate,
  onOpenContact
}) => {
  const [soundOn, setSoundOn] = useState(() => soundManager.isEnabled());
  const [timeStr, setTimeStr] = useState(formatHcmcTime);
  const [emailStatus, setEmailStatus] = useState<'default' | 'hover' | 'copied'>('default');
  const [hoveredNavIdx, setHoveredNavIdx] = useState<number | null>(null);
  const [isXl, setIsXl] = useState(() => (typeof window !== 'undefined' ? window.innerWidth >= 2400 : false));
  const [isTablet1440, setIsTablet1440] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1440 && window.innerWidth < 2400 : true
  );

  const arrowRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prevIdxRef = useRef(activeNavIndex);
  const statusTextRef = useRef<HTMLSpanElement>(null);
  const emailHoveredRef = useRef(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => soundManager.subscribe(setSoundOn), []);

  useEffect(() => {
    const updateBp = () => {
      setIsXl(window.innerWidth >= 2400);
      setIsTablet1440(window.innerWidth >= 1440 && window.innerWidth < 2400);
    };
    window.addEventListener('resize', updateBp);
    return () => window.removeEventListener('resize', updateBp);
  }, []);

  // Live HCMC clock aligned to minute boundary
  useEffect(() => {
    let intervalId: number | null = null;
    const sync = () => setTimeStr(formatHcmcTime());
    sync();
    const msToNextMin = 60000 - (Date.now() % 60000) + 20;
    const timeoutId = window.setTimeout(() => {
      sync();
      intervalId = window.setInterval(sync, 60000);
    }, msToNextMin);
    const onVis = () => {
      if (!document.hidden) sync();
    };
    window.addEventListener('focus', sync);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== null) window.clearInterval(intervalId);
      window.removeEventListener('focus', sync);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // Animate sliding nav arrow & active item indent (exact MenuV3 physics)
  const itemStep = isXl ? 31 : 20;
  const arrowOffsetY = isXl ? 12 : 7;
  const arrowScale = isXl ? 1.75 : 1.05;

  useEffect(() => {
    const arrowEl = arrowRef.current;
    const prev = prevIdxRef.current;
    const next = activeNavIndex;
    prevIdxRef.current = next;

    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      if (idx === next) {
        gsap.to(el, { x: 32, duration: 0.24, ease: 'power3.out' });
      } else {
        gsap.to(el, { x: 0, duration: 0.22, ease: 'power2.out' });
      }
    });

    if (arrowEl) {
      if (prev === next) {
        gsap.set(arrowEl, { y: next * itemStep + arrowOffsetY });
      } else {
        gsap.to(arrowEl, {
          y: next * itemStep + arrowOffsetY,
          duration: 0.28,
          ease: 'power3.out'
        });
      }
    }
  }, [activeNavIndex, itemStep, arrowOffsetY]);

  // Hover blur on non-hovered nav items
  useEffect(() => {
    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const shouldBlur = hoveredNavIdx !== null && hoveredNavIdx !== idx;
      gsap.to(el, {
        filter: shouldBlur ? 'blur(1.5px)' : 'blur(0px)',
        duration: shouldBlur ? 0.18 : 0.28,
        ease: 'power2.out'
      });
    });
  }, [hoveredNavIdx]);

  // Animated status swap for email copy
  const swapEmailStatus = (next: 'default' | 'hover' | 'copied') => {
    const el = statusTextRef.current;
    if (!el) {
      setEmailStatus(next);
      return;
    }
    gsap.killTweensOf(el);
    gsap.to(el, {
      opacity: 0,
      filter: 'blur(8px)',
      duration: 0.25,
      ease: 'power2.in',
      onComplete: () => {
        setEmailStatus(next);
        requestAnimationFrame(() => {
          gsap.to(el, {
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.25,
            ease: 'power2.out'
          });
        });
      }
    });
  };

  const handleCopyEmail = () => {
    soundManager.play('hover', 80);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(SITE_EMAIL).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = SITE_EMAIL;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    swapEmailStatus('copied');
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      swapEmailStatus(emailHoveredRef.current ? 'hover' : 'default');
      copyTimerRef.current = null;
    }, 3000);
  };

  const statusLabel =
    emailStatus === 'copied' ? 'Copied' : emailStatus === 'hover' ? 'Click to copy' : 'For inquiries';

  return (
    <>
      <LogoCube3D onNavigateHome={() => onNavigate('/', 'Andy Hoang Hieu')} />

      {/* Desktop / Tablet Header (>= 1200px) */}
      <header
        data-framer-name="Tablet"
        className="nav-pointer-pass-through fixed top-0 right-0 left-0 z-[9] hidden min-[1200px]:block"
        style={{
          height: '0px',
          mixBlendMode: 'difference'
        }}
      >
        <div
          className="grid w-full overflow-visible"
          style={{
            gridTemplateColumns: 'repeat(16, minmax(50px, 1fr))',
            gridTemplateRows: 'repeat(3, minmax(0, 1fr))',
            gap: '10px 20px',
            padding: '20px',
            height: isXl ? '228px' : '194px'
          }}
        >
          {/* Col 1-2: Logo Cube spacer */}
          <div style={{ gridColumn: 'span 2', minWidth: isXl ? '80px' : '56px', minHeight: '123px' }} />

          {/* Col 3-6: Navigation Menu */}
          <div
            className="flex flex-col"
            style={{
              gridColumn: 'span 4',
              gridRow: 'span 3',
              gap: isXl ? '53px' : isTablet1440 ? '30px' : '35px'
            }}
          >
            <p className="ui-preset m-0 text-white/50">Menu</p>
            <nav
              aria-label="Primary Navigation"
              className="relative flex"
              style={{ width: isXl ? '186px' : '145px', height: `${NAV_ITEMS.length * itemStep}px` }}
            >
              {/* Arrow track */}
              <div
                ref={arrowRef}
                className="pointer-events-none absolute top-0 left-0 text-white"
                style={{ transform: `translate3d(0px, ${activeNavIndex * itemStep + arrowOffsetY}px, 0)` }}
              >
                <NavArrowSvg scale={arrowScale} />
              </div>

              {/* Menu links */}
              <div className="flex flex-col">
                {NAV_ITEMS.map((item, idx) => (
                  <button
                    key={item.label}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    type="button"
                    data-nav-interactive="true"
                    onMouseEnter={() => {
                      setHoveredNavIdx(idx);
                      soundManager.play('hover', 70);
                    }}
                    onMouseLeave={() => setHoveredNavIdx(null)}
                    onClick={() => {
                      if (item.label === 'CONTACT') {
                        soundManager.play('open', 250);
                        onOpenContact();
                      } else {
                        onNavigate(item.href, item.transitionLabel);
                      }
                    }}
                    className="font-display m-0 cursor-pointer border-0 bg-transparent p-0 text-left uppercase text-white"
                    style={{
                      fontSize: isXl ? '30px' : '19px',
                      lineHeight: `${itemStep}px`,
                      letterSpacing: '0.01em',
                      height: `${itemStep}px`,
                      transform: idx === activeNavIndex ? 'translate3d(32px, 0, 0)' : 'translate3d(0, 0, 0)',
                      padding: 0,
                      margin: 0,
                      overflow: 'visible',
                      filter: 'blur(0px)',
                      willChange: 'filter',
                      backfaceVisibility: 'hidden'
                    }}
                  >
                    <span style={{ display: 'inline-block', padding: '6px', margin: '-6px' }}>
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </nav>
          </div>

          {/* Col 7-14: Audio Toggle + Live HCMC Clock */}
          <div
            className="flex flex-row items-start"
            style={{
              gridColumn: 'span 8',
              gap: isXl ? '235px' : isTablet1440 ? '100px' : '156px'
            }}
          >
            {/* Audio Toggle */}
            <div className="ui-preset flex items-center gap-[4px]" style={{ width: '79px', paddingLeft: '9px' }}>
              <span className="text-white/50">Audio</span>
              <button
                type="button"
                data-nav-interactive="true"
                data-page-sound-toggle-icon="true"
                onClick={() => soundManager.toggle()}
                className="ui-preset inline-flex cursor-pointer items-center gap-[4px] border-0 bg-transparent p-0 text-white"
              >
                <SlidingUnderline mode="hover-only" color="#ffffff" gap={1}>
                  <span className="inline-block min-w-[16px] text-left">{soundOn ? 'On' : 'Off'}</span>
                </SlidingUnderline>
                <AudioWaveSvg soundOn={soundOn} width={isTablet1440 ? 10 : 12} />
              </button>
            </div>

            {/* Live Hanoi Clock */}
            <p className="ui-preset m-0 text-white">
              <span>Working globally</span>
              <br />
              <span className="text-white/50">HANOI, {timeStr}</span>
            </p>
          </div>

          {/* Col 15-16: Email copy */}
          <div
            data-framer-name="email"
            className="ui-preset flex items-center gap-[10px] self-start justify-self-end whitespace-nowrap"
            style={{ gridColumn: 'span 2' }}
            onMouseEnter={() => {
              emailHoveredRef.current = true;
              if (emailStatus !== 'copied') swapEmailStatus('hover');
            }}
            onMouseLeave={() => {
              emailHoveredRef.current = false;
              if (emailStatus !== 'copied') swapEmailStatus('default');
            }}
          >
            <span
              ref={statusTextRef}
              data-copy-email-status-state={emailStatus}
              style={{
                color: emailStatus === 'copied' ? '#8C8C8C' : 'rgba(255, 255, 255, 0.5)',
                padding: '6px',
                margin: '-6px',
                overflow: 'visible',
                filter: 'blur(0px)',
                willChange: 'filter',
                backfaceVisibility: 'hidden'
              }}
            >
              {statusLabel}
            </span>
            <button
              type="button"
              data-nav-interactive="true"
              onClick={handleCopyEmail}
              className="ui-preset cursor-pointer border-0 bg-transparent p-0 text-white"
            >
              <SlidingUnderline mode="always" color="#ffffff" gap={0}>
                {SITE_EMAIL}
              </SlidingUnderline>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Header (<= 1199.98px) */}
      <header
        data-framer-name="Phone"
        className="nav-pointer-pass-through fixed top-0 right-0 left-0 z-[9] block min-[1200px]:hidden"
        style={{ mixBlendMode: 'difference' }}
      >
        <div className="flex w-full items-center justify-between p-[16px]">
          {/* Wide 2-line hamburger toggle */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            data-nav-interactive="true"
            onClick={() => {
              soundManager.play('hover', 80);
              onToggleMobileMenu();
            }}
            className="btnmenu relative h-[24px] w-[60px] cursor-pointer border-0 bg-transparent p-0"
          >
            <span
              className="absolute top-1/2 left-1/2 block h-[1px] w-[60px] rounded-[1px] bg-white"
              style={{
                transform: mobileMenuOpen
                  ? 'translate(-50%, -50%) rotate(20deg)'
                  : 'translate(-50%, -50%) translateY(-4px) rotate(0deg)',
                transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
              }}
            />
            <span
              className="absolute top-1/2 left-1/2 block h-[1px] w-[60px] rounded-[1px] bg-white"
              style={{
                transform: mobileMenuOpen
                  ? 'translate(-50%, -50%) rotate(-20deg)'
                  : 'translate(-50%, -50%) translateY(4px) rotate(0deg)',
                transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
              }}
            />
          </button>

          {/* Centered horizontal ANDY© wordmark */}
          <button
            type="button"
            aria-label="logo"
            data-nav-interactive="true"
            onClick={() => {
              soundManager.play('scroll', 80);
              onNavigate('/', 'Andy Hoang Hieu');
            }}
            className="cursor-pointer border-0 bg-transparent text-white"
            style={{
              padding: '6px',
              margin: '-6px',
              willChange: 'opacity, filter',
              transition:
                'opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1), filter 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            <MobileLogoSvg />
          </button>

          {/* Right symmetry spacer */}
          <div className="h-[24px] w-[60px] opacity-0" aria-hidden="true" />
        </div>
      </header>
    </>
  );
};
