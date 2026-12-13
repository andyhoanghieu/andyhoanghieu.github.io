import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { SITE_ASSETS } from '../../data/site';
import { soundManager } from '../../lib/audio';
import { CloseXSvg } from '../icons/Icons';

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
}

export const ShowreelModal: React.FC<ShowreelModalProps> = ({ open, onClose }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!open) {
      setVisible(false);
      return;
    }
    const t = window.setTimeout(() => setVisible(true), 24);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.play('scroll', 200);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      onClick={() => {
        soundManager.play('scroll', 200);
        onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2147483646,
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
      <button
        type="button"
        aria-label="Close showreel"
        onClick={(e) => {
          e.stopPropagation();
          soundManager.play('scroll', 200);
          onClose();
        }}
        className="ui-preset fixed top-[20px] right-[20px] z-10 inline-flex cursor-pointer items-center gap-[6px] border-0 bg-transparent text-white"
      >
        <span>Close</span>
        <CloseXSvg size={12} />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(92vw, 1440px)',
          aspectRatio: '16 / 9',
          maxHeight: '88vh',
          background: '#000',
          transform: visible ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(0, 12px, 0) scale(0.96)',
          opacity: visible ? 1 : 0,
          transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms cubic-bezier(0.22, 1, 0.36, 1)'
        }}
      >
        <iframe
          src={SITE_ASSETS.showreelEmbedUrl}
          title="Andy Hoang Hieu Showreel"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
        />
      </div>
    </div>,
    document.body
  );
};
