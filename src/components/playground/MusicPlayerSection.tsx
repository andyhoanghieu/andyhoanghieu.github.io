import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PLAYGROUND_ITEMS, PlaygroundItem } from '../../data/playground';
import { soundManager } from '../../lib/audio';

type InstrumentFilter = 'all' | 'Guitar & Vocal' | 'Sáo trúc';

interface MusicPlayerSectionProps {
  visible: boolean;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export const MusicPlayerSection: React.FC<MusicPlayerSectionProps> = ({ visible }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [shouldAutoPlay, setShouldAutoPlay] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [instrumentFilter, setInstrumentFilter] = useState<InstrumentFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const currentTrack: PlaygroundItem = PLAYGROUND_ITEMS[currentIndex] ?? PLAYGROUND_ITEMS[0];

  const filteredTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PLAYGROUND_ITEMS.filter((item) => {
      const matchInstrument = instrumentFilter === 'all' || item.instrument === instrumentFilter;
      const matchQuery = !q || item.title.toLowerCase().includes(q) || item.instrument.toLowerCase().includes(q);
      return matchInstrument && matchQuery;
    });
  }, [instrumentFilter, searchQuery]);

  const guitarCount = useMemo(
    () => PLAYGROUND_ITEMS.filter((i) => i.instrument === 'Guitar & Vocal').length,
    []
  );
  const fluteCount = useMemo(
    () => PLAYGROUND_ITEMS.filter((i) => i.instrument === 'Sáo trúc').length,
    []
  );

  // Sync volume & mute to video element
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.volume = volume;
    vid.muted = muted;
  }, [volume, muted]);

  // Auto-play when track changes via user click / next / prev
  useEffect(() => {
    const vid = videoRef.current;
    const bgVid = bgVideoRef.current;
    if (!vid) return;
    setCurrentTime(0);
    if (bgVid) bgVid.currentTime = 0;
    if (shouldAutoPlay) {
      vid.play().catch(() => {});
      bgVid?.play().catch(() => {});
    }
  }, [currentIndex, shouldAutoPlay]);

  const selectTrack = (trackId: number) => {
    const idx = PLAYGROUND_ITEMS.findIndex((t) => t.id === trackId);
    if (idx === -1) return;
    soundManager.play('scroll', 70);
    if (idx === currentIndex) {
      togglePlay();
      return;
    }
    setShouldAutoPlay(true);
    setCurrentIndex(idx);
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    soundManager.play('scroll', 60);
    if (vid.paused) {
      setShouldAutoPlay(true);
      vid.play().catch(() => {});
    } else {
      setShouldAutoPlay(false);
      vid.pause();
    }
  };

  const playNext = () => {
    soundManager.play('scroll', 60);
    setShouldAutoPlay(true);
    if (shuffle && PLAYGROUND_ITEMS.length > 1) {
      let nextIdx = currentIndex;
      while (nextIdx === currentIndex) {
        nextIdx = Math.floor(Math.random() * PLAYGROUND_ITEMS.length);
      }
      setCurrentIndex(nextIdx);
    } else {
      setCurrentIndex((prev) => (prev + 1) % PLAYGROUND_ITEMS.length);
    }
  };

  const playPrev = () => {
    soundManager.play('scroll', 60);
    const vid = videoRef.current;
    if (vid && vid.currentTime > 3) {
      vid.currentTime = 0;
      return;
    }
    setShouldAutoPlay(true);
    setCurrentIndex((prev) => (prev - 1 + PLAYGROUND_ITEMS.length) % PLAYGROUND_ITEMS.length);
  };

  const handleEnded = () => {
    if (repeat) {
      const vid = videoRef.current;
      if (vid) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
      }
      return;
    }
    playNext();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vid = videoRef.current;
    if (!vid) return;
    const next = Number(e.target.value);
    vid.currentTime = next;
    if (bgVideoRef.current) bgVideoRef.current.currentTime = next;
    setCurrentTime(next);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(e.target.value);
    setVolume(next);
    if (next > 0 && muted) setMuted(false);
    if (next === 0 && !muted) setMuted(true);
  };

  const handleFullscreen = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.requestFullscreen?.().catch(() => {});
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <>
      {/* Main 2-Column Stage + Tracklist (hidden via CSS when on Blogs tab so audio keeps playing!) */}
      <section
        aria-label="Hét hò"
        className={
          visible
            ? 'flex flex-col pb-[128px] min-[1200px]:min-h-0 min-[1200px]:flex-1 min-[1200px]:pb-[92px]'
            : 'hidden'
        }
      >
        <div className="mb-[16px] flex shrink-0 flex-col justify-between gap-[8px] min-[1200px]:mb-[20px] min-[1200px]:flex-row min-[1200px]:items-center">
          <p className="font-vn m-0 text-[13px] leading-[1.5] text-black/65 min-[1200px]:text-[14px]">
            Nơi cất giữ mấy bài hát vu vơ và những cảm xúc hỗn tạp chẳng biết ném vào đâu...
          </p>
          <span className="font-vn text-[12px] uppercase tracking-[0.04em] text-black/45">
            Đang chọn: {String(currentIndex + 1).padStart(2, '0')} / {PLAYGROUND_ITEMS.length}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-[24px] min-[1200px]:min-h-0 min-[1200px]:flex-1 min-[1200px]:grid-cols-12 min-[1200px]:items-stretch min-[1200px]:gap-[28px]">
          {/* Left (~42% = 5 cols): Active Video Stage with Ambient Blur Backdrop */}
          <div className="flex flex-col gap-[12px] min-[1200px]:col-span-5 min-[1200px]:h-full min-[1200px]:min-h-0">
            <div
              onClick={togglePlay}
              className="group relative flex h-[380px] w-full cursor-pointer items-center justify-center overflow-hidden bg-[#0e0e0e] min-[1200px]:h-auto min-[1200px]:min-h-0 min-[1200px]:flex-1"
            >
              {/* Ambient blurred video backdrop (eliminates black pillarbox bars on vertical videos) */}
              <video
                ref={bgVideoRef}
                key={`bg-${currentTrack.id}`}
                src={currentTrack.src}
                preload="metadata"
                playsInline
                muted
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-2xl saturate-125"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/25" />

              {/* Foreground crisp video */}
              <video
                ref={videoRef}
                key={currentTrack.id}
                src={currentTrack.src}
                preload="metadata"
                playsInline
                aria-label={currentTrack.alt}
                className="relative z-[1] h-full w-full object-contain"
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                onPlay={() => {
                  setIsPlaying(true);
                  const bg = bgVideoRef.current;
                  if (bg && videoRef.current) {
                    bg.currentTime = videoRef.current.currentTime;
                    bg.play().catch(() => {});
                  }
                }}
                onPause={() => {
                  setIsPlaying(false);
                  bgVideoRef.current?.pause();
                }}
                onSeeked={() => {
                  if (bgVideoRef.current && videoRef.current) {
                    bgVideoRef.current.currentTime = videoRef.current.currentTime;
                  }
                }}
                onEnded={handleEnded}
              />

              {/* Center Play Button when paused */}
              {!isPlaying && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center bg-black/15 transition-opacity"
                >
                  <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#FF4949]">
                    <svg width="20" height="22" viewBox="0 0 18 20" fill="none" className="translate-x-[1.5px]">
                      <path d="M1 1.5L16.5 10L1 18.5V1.5Z" fill="currentColor" />
                    </svg>
                  </div>
                </div>
              )}

              {/* Fullscreen shortcut top-right */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleFullscreen();
                }}
                aria-label="Phóng to video"
                className="absolute top-[12px] right-[12px] z-[2] flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded-full border-0 bg-black/55 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-[#FF4949]"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              </button>
            </div>

            {/* Active Track Info under video */}
            <div className="flex shrink-0 items-baseline justify-between gap-[16px] border-b border-black/15 pb-[14px]">
              <div className="flex items-baseline gap-[12px]">
                <span className="font-display text-[24px] leading-none text-[#FF4949]">
                  {String(currentTrack.id).padStart(2, '0')}
                </span>
                <h2 className="font-vn m-0 text-[20px] font-semibold leading-[1.3] text-[#050505] min-[1200px]:text-[24px]">
                  {currentTrack.title}
                </h2>
              </div>
              <span className="font-vn shrink-0 text-[12px] uppercase tracking-[0.04em] text-black/55">
                {currentTrack.instrument}
              </span>
            </div>
          </div>

          {/* Right (~58% = 7 cols): Filter + Search + Scrollable Tracklist */}
          <div className="flex flex-col border border-black/15 bg-black/[0.02] min-[1200px]:col-span-7 min-[1200px]:h-full min-[1200px]:min-h-0">
            {/* Filter & Search Header */}
            <div className="flex shrink-0 flex-col gap-[12px] border-b border-black/15 p-[14px]">
              <div className="flex flex-wrap items-center gap-[8px]">
                {(
                  [
                    { id: 'all', label: `Tất cả (${PLAYGROUND_ITEMS.length})` },
                    { id: 'Guitar & Vocal', label: `Guitar & Vocal (${guitarCount})` },
                    { id: 'Sáo trúc', label: `Sáo trúc (${fluteCount})` }
                  ] as const
                ).map((f) => {
                  const active = instrumentFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setInstrumentFilter(f.id)}
                      className={`font-vn cursor-pointer border px-[10px] py-[5px] text-[11px] font-medium uppercase tracking-[0.04em] transition-colors ${
                        active
                          ? 'border-[#050505] bg-[#050505] text-white'
                          : 'border-black/15 bg-transparent text-black/65 hover:border-black/40 hover:text-black'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tên bài hát..."
                aria-label="Tìm tên bài hát"
                className="font-vn w-full border border-black/15 bg-white/60 px-[12px] py-[8px] text-[13px] text-[#050505] placeholder:text-black/40 focus:border-[#050505] focus:outline-none"
              />
            </div>

            {/* Tracklist */}
            <div className="flex max-h-[420px] flex-col divide-y divide-black/10 overflow-y-auto min-[1200px]:max-h-none min-[1200px]:min-h-0 min-[1200px]:flex-1">
              {filteredTracks.length === 0 ? (
                <p className="font-vn m-0 p-[24px] text-center text-[13px] text-black/50">
                  Không tìm thấy bài hát phù hợp.
                </p>
              ) : (
                filteredTracks.map((track) => {
                  const isCurrent = track.id === currentTrack.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => selectTrack(track.id)}
                      className={`group flex w-full cursor-pointer items-center justify-between gap-[12px] border-0 px-[14px] py-[12px] text-left transition-colors ${
                        isCurrent ? 'bg-black/[0.06]' : 'bg-transparent hover:bg-black/[0.035]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-[12px]">
                        {/* Index / Playing Indicator */}
                        <span
                          className={`font-vn flex w-[26px] shrink-0 items-center justify-center text-[12px] font-semibold tabular-nums ${
                            isCurrent ? 'text-[#FF4949]' : 'text-black/40 group-hover:text-black'
                          }`}
                        >
                          {isCurrent && isPlaying ? '▶' : String(track.id).padStart(2, '0')}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div
                            className={`font-vn truncate text-[14px] font-semibold leading-[1.3] ${
                              isCurrent ? 'text-[#FF4949]' : 'text-[#050505] group-hover:text-[#FF4949]'
                            }`}
                          >
                            {track.title}
                          </div>
                          <div className="font-vn mt-[2px] text-[11px] uppercase tracking-[0.04em] text-black/50">
                            {track.instrument}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`font-vn shrink-0 text-[11px] uppercase tracking-[0.04em] ${
                          isCurrent ? 'font-semibold text-[#FF4949]' : 'text-black/35 group-hover:text-black/70'
                        }`}
                      >
                        {isCurrent ? (isPlaying ? 'Đang phát' : 'Tạm dừng') : 'Phát'}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Persistent Sticky Bottom Player Bar: show on HÉT HÒ tab, or on VIẾT LÁCH only if a song is actively playing */}
      {(visible || isPlaying) && (
        <aside
          aria-label="Trình phát nhạc"
          className="fixed right-0 bottom-0 left-0 z-[10] border-t border-black/15 bg-[var(--bg-canvas)]/95 px-[16px] py-[10px] backdrop-blur-md min-[1200px]:px-[24px]"
        >
        <div className="mx-auto flex max-w-[1600px] flex-col gap-[8px] min-[900px]:flex-row min-[900px]:items-center min-[900px]:justify-between min-[900px]:gap-[24px]">
          {/* Left: Track Info */}
          <div className="flex min-w-0 items-center gap-[12px] min-[900px]:w-[28%]">
            <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center bg-[#050505] font-display text-[15px] text-white">
              {String(currentTrack.id).padStart(2, '0')}
            </div>
            <div className="min-w-0">
              <div className="font-vn truncate text-[14px] font-semibold text-[#050505]">
                {currentTrack.title}
              </div>
              <div className="font-vn truncate text-[11px] uppercase tracking-[0.04em] text-black/55">
                {currentTrack.instrument}
              </div>
            </div>
          </div>

          {/* Center: Transport + Progress Bar */}
          <div className="flex flex-1 flex-col items-center gap-[6px]">
            <div className="flex items-center gap-[16px]">
              <button
                type="button"
                onClick={() => setShuffle((s) => !s)}
                aria-label="Phát ngẫu nhiên"
                className={`cursor-pointer border-0 bg-transparent p-[4px] transition-colors ${
                  shuffle ? 'text-[#FF4949]' : 'text-black/45 hover:text-black'
                }`}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="16 3 21 3 21 8" />
                  <line x1="4" y1="20" x2="21" y2="3" />
                  <polyline points="21 16 21 21 16 21" />
                  <line x1="15" y1="15" x2="21" y2="21" />
                  <line x1="4" y1="4" x2="9" y2="9" />
                </svg>
              </button>

              <button
                type="button"
                onClick={playPrev}
                aria-label="Bài trước"
                className="cursor-pointer border-0 bg-transparent p-[4px] text-[#050505] transition-colors hover:text-[#FF4949]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="19 20 9 12 19 4 19 20" />
                  <rect x="5" y="4" width="2.5" height="16" />
                </svg>
              </button>

              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Tạm dừng' : 'Phát'}
                className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full border-0 bg-[#050505] text-white transition-colors hover:bg-[#FF4949]"
              >
                {isPlaying ? (
                  <svg width="11" height="13" viewBox="0 0 10 12" fill="currentColor">
                    <rect x="0" y="0" width="3" height="12" />
                    <rect x="7" y="0" width="3" height="12" />
                  </svg>
                ) : (
                  <svg width="11" height="13" viewBox="0 0 10 12" fill="currentColor" className="translate-x-[1px]">
                    <path d="M0 0L10 6L0 12V0Z" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={playNext}
                aria-label="Bài tiếp theo"
                className="cursor-pointer border-0 bg-transparent p-[4px] text-[#050505] transition-colors hover:text-[#FF4949]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5 4 15 12 5 20 5 4" />
                  <rect x="16.5" y="4" width="2.5" height="16" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setRepeat((r) => !r)}
                aria-label="Lặp lại bài này"
                className={`cursor-pointer border-0 bg-transparent p-[4px] transition-colors ${
                  repeat ? 'text-[#FF4949]' : 'text-black/45 hover:text-black'
                }`}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="17 1 21 5 17 9" />
                  <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                  <polyline points="7 23 3 19 7 15" />
                  <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                </svg>
              </button>
            </div>

            <div className="flex w-full max-w-[460px] items-center gap-[10px]">
              <span className="font-vn w-[36px] text-right text-[11px] tabular-nums text-black/55">
                {formatTime(currentTime)}
              </span>
              <div className="relative flex h-[14px] flex-1 items-center">
                <div className="h-[3px] w-full overflow-hidden rounded-full bg-black/15">
                  <div className="h-full bg-[#FF4949]" style={{ width: `${progressPct}%` }} />
                </div>
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  aria-label="Tua thời gian"
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </div>
              <span className="font-vn w-[36px] text-[11px] tabular-nums text-black/55">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Right: Volume */}
          <div className="hidden items-center justify-end gap-[10px] min-[900px]:flex min-[900px]:w-[22%]">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}
              className="cursor-pointer border-0 bg-transparent p-[4px] text-[#050505] transition-colors hover:text-[#FF4949]"
            >
              {muted || volume === 0 ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
              )}
            </button>
            <div className="relative flex h-[14px] w-[88px] items-center">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-black/15">
                <div className="h-full bg-[#050505]" style={{ width: `${(muted ? 0 : volume) * 100}%` }} />
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={muted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Âm lượng"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </div>
          </div>
        </div>
        </aside>
      )}
    </>
  );
};
