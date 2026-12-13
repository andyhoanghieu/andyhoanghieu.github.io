import React, { useEffect, useRef, useState } from 'react';
import { PlaygroundItem } from '../../data/playground';
import { soundManager } from '../../lib/audio';

interface SongVideoCardProps {
  item: PlaygroundItem;
  isActive: boolean;
  onActivate: (id: number | null) => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export const SongVideoCard: React.FC<SongVideoCardProps> = ({ item, isActive, onActivate }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Pause automatically if another song becomes active
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (!isActive && !vid.paused) {
      vid.pause();
    }
  }, [isActive]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    soundManager.play('scroll', 60);
    if (vid.paused) {
      onActivate(item.id);
      vid.muted = muted;
      vid.play().catch(() => {
        // Fallback if browser blocks unmuted autoplay on first gesture
        vid.muted = true;
        setMuted(true);
        vid.play().catch(() => {});
      });
    } else {
      vid.pause();
      if (isActive) onActivate(null);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !muted;
    vid.muted = nextMuted;
    setMuted(nextMuted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextTime = Number(e.target.value);
    vid.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.requestFullscreen) {
      vid.requestFullscreen().catch(() => {});
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const showControls = hovered || isPlaying;

  return (
    <div
      className="relative w-full cursor-pointer overflow-hidden bg-[#050505] select-none"
      style={{ aspectRatio: String(item.aspectRatio) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        src={item.src}
        preload="metadata"
        playsInline
        muted={muted}
        aria-label={item.alt}
        className="block h-full w-full object-cover"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          onActivate(null);
        }}
      />

      {/* Center Play Indicator when paused */}
      {!isPlaying && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-200"
        >
          <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
            <svg width="18" height="20" viewBox="0 0 18 20" fill="none" className="translate-x-[1px]">
              <path d="M1 1.5L16.5 10L1 18.5V1.5Z" fill="currentColor" />
            </svg>
          </div>
        </div>
      )}

      {/* Inline Hover / Active Playback Controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`absolute right-0 bottom-0 left-0 flex flex-col gap-[8px] bg-gradient-to-t from-black/85 via-black/50 to-transparent px-[12px] pt-[28px] pb-[10px] text-white transition-opacity duration-200 ${
          showControls ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Seek bar */}
        <div className="relative flex h-[14px] w-full items-center">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/30">
            <div className="h-full bg-[#FF4949]" style={{ width: `${progressPct}%` }} />
          </div>
          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.1}
            value={currentTime}
            aria-label={`Seek ${item.title}`}
            onChange={handleSeek}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </div>

        {/* Buttons row */}
        <div className="flex items-center justify-between gap-[8px]">
          <div className="flex items-center gap-[10px]">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? `Pause ${item.title}` : `Play ${item.title}`}
              className="flex h-[26px] w-[26px] cursor-pointer items-center justify-center rounded-full border-0 bg-white/15 p-0 text-white transition-colors hover:bg-[#FF4949]"
            >
              {isPlaying ? (
                <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor">
                  <rect x="0" y="0" width="3" height="12" />
                  <rect x="7" y="0" width="3" height="12" />
                </svg>
              ) : (
                <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" className="translate-x-[1px]">
                  <path d="M0 0L10 6L0 12V0Z" />
                </svg>
              )}
            </button>

            <span className="font-vn text-[11px] tabular-nums text-white/85">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-[6px]">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? `Unmute ${item.title}` : `Mute ${item.title}`}
              className="flex h-[26px] w-[26px] cursor-pointer items-center justify-center rounded-full border-0 bg-white/15 p-0 text-white transition-colors hover:bg-white/25"
            >
              {muted ? (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              ) : (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={handleFullscreen}
              aria-label={`Fullscreen ${item.title}`}
              className="flex h-[26px] w-[26px] cursor-pointer items-center justify-center rounded-full border-0 bg-white/15 p-0 text-white transition-colors hover:bg-white/25"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 3 21 3 21 9" />
                <polyline points="9 21 3 21 3 15" />
                <line x1="21" y1="3" x2="14" y2="10" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
