export function initUniversalSmoothScroll(): () => void {
  if (typeof window === 'undefined') return () => {};
  const isPhone = window.matchMedia('(max-width: 767px) and (pointer: coarse)').matches;
  if (isPhone) return () => {};

  const settings = {
    wheelMultiplier: 1.15,
    easing: 0.075,
    maxDelta: 240,
    stopThreshold: 0.2
  };

  const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
  const controllers = new WeakMap<HTMLElement, { add: (d: number) => number; sync: () => void }>();

  function createController(read: () => number, write: (v: number) => void, getMax: () => number) {
    const state = { current: read(), target: read() };
    let running = false;

    function update() {
      const max = getMax();
      state.target = clamp(state.target, 0, max);
      const diff = state.target - state.current;
      state.current = clamp(state.current + diff * settings.easing, 0, max);
      write(state.current);

      if (Math.abs(diff) < settings.stopThreshold) {
        state.current = state.target;
        write(state.current);
        running = false;
        return;
      }
      requestAnimationFrame(update);
    }

    return {
      add(delta: number) {
        const max = getMax();
        const prev = clamp(state.target, 0, max);
        const next = clamp(prev + delta, 0, max);
        state.target = next;
        if (Math.abs(next - prev) > 0.01 && !running) {
          running = true;
          requestAnimationFrame(update);
        }
        return delta - (next - prev);
      },
      sync() {
        if (running) return;
        state.current = read();
        state.target = state.current;
      }
    };
  }

  const getPageElement = () => document.scrollingElement || document.documentElement;
  const getPageMax = () => {
    const page = getPageElement();
    return Math.max(
      0,
      Math.max(page.scrollHeight, document.documentElement.scrollHeight, document.body.scrollHeight) -
        window.innerHeight
    );
  };

  const pageController = createController(
    () => window.scrollY || getPageElement().scrollTop || 0,
    (value) => window.scrollTo(0, clamp(value, 0, getPageMax())),
    getPageMax
  );

  const getScrollMax = (el: HTMLElement) => Math.max(0, el.scrollHeight - el.clientHeight);
  const isScrollable = (el: EventTarget): el is HTMLElement => {
    if (!(el instanceof HTMLElement)) return false;
    if (el === document.body || el === document.documentElement) return false;
    if (getScrollMax(el) <= 1) return false;
    const style = window.getComputedStyle(el);
    return /(auto|scroll|overlay)/.test(`${style.overflowY} ${style.overflow}`);
  };

  const getController = (el: HTMLElement) => {
    const existing = controllers.get(el);
    if (existing) return existing;
    el.classList.add('universal-smooth-scroll');
    const ctrl = createController(
      () => el.scrollTop,
      (v) => {
        el.scrollTop = v;
      },
      () => getScrollMax(el)
    );
    el.addEventListener('scroll', ctrl.sync, { passive: true });
    controllers.set(el, ctrl);
    return ctrl;
  };

  const onWheel = (event: WheelEvent) => {
    if (event.defaultPrevented) return;
    if (document.documentElement.getAttribute('data-parallax-lightbox-open') === 'true') return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

    const path = event.composedPath();
    // Allow custom wheel handlers (e.g. WebGL magazine or project gallery) that opt out
    if (path.some((n) => n instanceof HTMLElement && n.hasAttribute('data-custom-wheel'))) return;

    event.preventDefault();
    let delta = event.deltaY;
    if (event.deltaMode === 1) delta *= 16;
    else if (event.deltaMode === 2) delta *= window.innerHeight;
    let remaining = clamp(delta * settings.wheelMultiplier, -settings.maxDelta, settings.maxDelta);

    const seen = new Set<HTMLElement>();
    for (const node of path) {
      if (isScrollable(node) && !seen.has(node)) {
        seen.add(node);
        remaining = getController(node).add(remaining);
        if (Math.abs(remaining) < 0.01) return;
      }
    }
    pageController.add(remaining);
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', pageController.sync, { passive: true });

  return () => {
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('scroll', pageController.sync);
  };
}
