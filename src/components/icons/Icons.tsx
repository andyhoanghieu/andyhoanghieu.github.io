import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

/** Active nav indicator arrow (`viewBox="0 0 14 5"`). */
export const NavArrowSvg: React.FC<{ scale?: number; className?: string }> = ({ scale = 1.05, className }) => (
  <svg
    width={14 * scale}
    height={5 * scale}
    viewBox="0 0 14 5"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M9.975 4.446C10.165 4.04067 10.3487 3.686 10.526 3.382C10.716 3.078 10.8997 2.82467 11.077 2.622H0V1.824H11.077C10.8997 1.60867 10.716 1.349 10.526 1.045C10.3487 0.741 10.165 0.392667 9.975 0H10.64C11.438 0.924667 12.274 1.60867 13.148 2.052V2.394C12.274 2.82467 11.438 3.50867 10.64 4.446H9.975Z"
      fill="currentColor"
    />
  </svg>
);

const WAVE_ON_PATH = 'M0.75 7.75 L2.75 3.75 L5.75 9.75 L8.75 0.75 L11.75 7.75';
const WAVE_OFF_PATH = 'M0.75 5.5 L3.5 5.5 L6.25 5.5 L9 5.5 L11.75 5.5';

/** Verbatim audio wave toggle icon (`viewBox="0 0 13 11"`) with GSAP path morph. */
export const AudioWaveSvg: React.FC<{ soundOn: boolean; width?: number }> = ({ soundOn, width = 10 }) => {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!pathRef.current) return;
    gsap.to(pathRef.current, {
      attr: { d: soundOn ? WAVE_ON_PATH : WAVE_OFF_PATH },
      duration: 0.55,
      ease: 'power3.inOut'
    });
  }, [soundOn]);

  return (
    <svg
      width={width}
      height={(11 / 13) * width}
      viewBox="0 0 13 11"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        d={soundOn ? WAVE_ON_PATH : WAVE_OFF_PATH}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/** Mobile horizontal `ANDY©` wordmark. */
export const MobileLogoSvg: React.FC<{ className?: string }> = ({ className }) => (
  <span
    className={`inline-flex items-start font-bold uppercase leading-none tracking-[-0.03em] text-[20px] ${className ?? ''}`}
    style={{ fontFamily: 'var(--font-sans-bold, var(--font-sans))' }}
  >
    ANDY<sup className="ml-[1px] text-[10px] font-semibold">©</sup>
  </span>
);

/** Verbatim Showreel play triangle (`viewBox="0 0 12 12"`). */
export const PlayTriangleSvg: React.FC<{ size?: number; className?: string }> = ({ size = 12, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M 10.2 5.4 L 2.7 0.15 C 2.473 -0.02 2.169 -0.048 1.915 0.079 C 1.661 0.206 1.5 0.466 1.5 0.75 L 1.5 11.25 C 1.5 11.85 2.175 12.225 2.7 11.85 L 10.2 6.6 C 10.378 6.452 10.482 6.232 10.482 6 C 10.482 5.768 10.378 5.548 10.2 5.4 Z"
      fill="currentColor"
    />
  </svg>
);

/** Verbatim Close X icon (`viewBox="0 0 12 12"`). */
export const CloseXSvg: React.FC<{ size?: number; strokeWidth?: number; className?: string }> = ({
  size = 12,
  strokeWidth = 1.2,
  className
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M 1.5 1.5 L 10.5 10.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 10.5 1.5 L 1.5 10.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
