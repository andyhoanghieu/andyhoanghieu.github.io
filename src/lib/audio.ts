import { SITE_ASSETS } from '../data/site';

export type SoundKind = 'open' | 'scroll' | 'hover' | 'aboutClick';

const STORAGE_KEY = 'page-sound:enabled';

class SoundManager {
  private enabled = false;
  private listeners = new Set<(enabled: boolean) => void>();
  private pools = new Map<SoundKind, HTMLAudioElement[]>();
  private lastPlayed = new Map<SoundKind, number>();

  constructor() {
    if (typeof window !== 'undefined') {
      const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      if (navEntry?.type === 'reload') {
        try {
          sessionStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
      } else {
        try {
          this.enabled = sessionStorage.getItem(STORAGE_KEY) === 'true';
        } catch {
          this.enabled = false;
        }
      }
      document.documentElement.dataset.pageSoundOn = String(this.enabled);
    }
  }

  private getPool(kind: SoundKind): HTMLAudioElement[] {
    let pool = this.pools.get(kind);
    if (!pool) {
      const cfg = SITE_ASSETS.audio[kind];
      pool = Array.from({ length: 3 }, () => {
        const audio = new Audio(cfg.src);
        audio.preload = 'auto';
        audio.volume = cfg.volume;
        audio.muted = !this.enabled;
        return audio;
      });
      this.pools.set(kind, pool);
    }
    return pool;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setEnabled(next: boolean): void {
    this.enabled = next;
    try {
      sessionStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // ignore
    }
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.pageSoundOn = String(next);
    }
    this.pools.forEach((pool) => {
      pool.forEach((a) => {
        a.muted = !next;
      });
    });
    this.listeners.forEach((fn) => fn(next));
  }

  toggle(): boolean {
    const next = !this.enabled;
    this.setEnabled(next);
    if (next) {
      this.play('hover', 0);
    }
    return next;
  }

  subscribe(fn: (enabled: boolean) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  play(kind: SoundKind, throttleMs = 60): void {
    if (!this.enabled || typeof window === 'undefined') return;
    const now = performance.now();
    const prev = this.lastPlayed.get(kind) ?? 0;
    if (now - prev < throttleMs) return;
    this.lastPlayed.set(kind, now);

    const pool = this.getPool(kind);
    const player = pool.find((a) => a.paused || a.ended) ?? pool[0];
    if (!player) return;
    player.muted = false;
    player.currentTime = 0;
    player.play().catch(() => {});
  }
}

export const soundManager = new SoundManager();
