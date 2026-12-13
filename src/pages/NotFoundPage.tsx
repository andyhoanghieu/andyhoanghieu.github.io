import React, { useEffect } from 'react';
import { SlidingUnderline } from '../components/ui/SlidingUnderline';

interface NotFoundPageProps {
  onNavigate: (href: string, transitionLabel: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.title = '404 - Andy Hoang Hieu';
  }, []);

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center gap-[24px] bg-[var(--bg-canvas)] px-[24px] text-center">
      <h1
        className="font-display m-0 uppercase"
        style={{ fontSize: 'clamp(64px, 12vw, 160px)', lineHeight: '95%', color: '#ff4949' }}
      >
        404
      </h1>
      <p className="ui-preset m-0 text-black/60">The page you are looking for does not exist.</p>
      <button
        type="button"
        onClick={() => onNavigate('/', 'Andy Hoang Hieu')}
        className="ui-preset cursor-pointer border-0 bg-transparent p-0 text-black"
      >
        <SlidingUnderline mode="always" color="#000000" gap={2} sound>
          Back to selected work &rarr;
        </SlidingUnderline>
      </button>
    </main>
  );
};
