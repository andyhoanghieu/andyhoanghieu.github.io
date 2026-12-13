import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ASTRONAUT_ASSETS } from '../../data/site';
import { soundManager } from '../../lib/audio';

interface RiveAboutAvatarProps {
  mobile?: boolean;
  contactOpen?: boolean;
  onTriggerCard: (trigger: string) => void;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Replaces the original Huy Phan Rive head with Andy Hoang Hieu's astronaut character,
 * keeping gentle floating motion and click feedback.
 */
export const RiveAboutAvatar: React.FC<RiveAboutAvatarProps> = ({
  mobile = false,
  className = '',
  style
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const tween = gsap.to(el, {
      y: mobile ? -8 : -14,
      rotation: 1.5,
      duration: 3.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    return () => {
      tween.kill();
    };
  }, [mobile]);

  return (
    <div
      ref={wrapRef}
      onClick={() => soundManager.play('aboutClick', 100)}
      onMouseEnter={() => soundManager.play('hover', 90)}
      className={`flex cursor-pointer items-center justify-center select-none ${className}`}
      style={{
        width: '100%',
        height: '100%',
        willChange: 'transform',
        ...style
      }}
    >
      <img
        src={ASTRONAUT_ASSETS.heroIllustration}
        alt="Andy Hoang Hieu - Astronaut Character"
        draggable={false}
        className="h-full w-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.14)]"
      />
    </div>
  );
};
