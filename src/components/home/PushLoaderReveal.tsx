import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ASTRONAUT_ASSETS } from '../../data/site';

interface PushLoaderRevealProps {
  startScene?: 1 | 3;
  onComplete: () => void;
}

interface TwinkleStar {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  minFactor: number;
  speed: number;
  phase: number;
  isSparkle: boolean;
}

/**
 * Draws a crisp monochrome starfield & diagonal galaxy dust band onto the curtain canvas,
 * returning a subset of stars and sparkles for lightweight real-time twinkling.
 */
function drawMonochromeGalaxy(
  canvas: HTMLCanvasElement,
  width: number,
  height: number
): TwinkleStar[] {
  const twinkleStars: TwinkleStar[] = [];
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(width * dpr));
  canvas.height = Math.max(1, Math.floor(height * dpr));
  const ctx = canvas.getContext('2d');
  if (!ctx) return twinkleStars;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = '#050505';
  ctx.fillRect(0, 0, width, height);

  // Subtle monochrome galaxy nebula glow along a diagonal band
  for (let i = 0; i < 6; i++) {
    const gx = width * (0.15 + i * 0.14);
    const gy = height * (0.78 - i * 0.11);
    const radius = Math.max(width, height) * (0.22 + (i % 3) * 0.06);
    const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, radius);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.06)');
    grad.addColorStop(0.5, 'rgba(210, 210, 210, 0.025)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  // Deterministic pseudo-random generator for consistent star layout
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Fine galaxy dust & star dots of varying sizes
  const starCount = Math.min(340, Math.max(160, Math.floor((width * height) / 4800)));
  for (let i = 0; i < starCount; i++) {
    const inBand = i < starCount * 0.55;
    let x: number;
    let y: number;
    if (inBand) {
      const t = rand();
      const spread = (rand() - 0.5) * 0.34;
      x = t * width;
      y = (0.85 - t * 0.7 + spread) * height;
    } else {
      x = rand() * width;
      y = rand() * height;
    }

    const r = rand();
    const radius = r < 0.65 ? 0.7 + rand() * 0.7 : r < 0.92 ? 1.4 + rand() * 1.1 : 2.5 + rand() * 1.1;
    const alpha = r < 0.65 ? 0.28 + rand() * 0.35 : 0.6 + rand() * 0.38;

    // Make all noticeable round stars (r >= 0.55) and ~50% of fine dust stars twinkle noticeably
    if (r >= 0.55 || i % 2 === 0) {
      twinkleStars.push({
        x,
        y,
        size: radius,
        baseAlpha: alpha,
        minFactor: 0.08 + rand() * 0.17,
        speed: 3.2 + rand() * 3.0,
        phase: rand() * Math.PI * 2,
        isSparkle: false
      });
    } else {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
      ctx.fill();
    }
  }

  // Crisp 4-point doodle sparkles (all twinkle noticeably)
  const sparkleCount = 16;
  for (let i = 0; i < sparkleCount; i++) {
    const sx = (0.08 + rand() * 0.84) * width;
    const sy = (0.08 + rand() * 0.84) * height;
    const size = 4 + rand() * 5.5;
    const alpha = 0.55 + rand() * 0.4;

    twinkleStars.push({
      x: sx,
      y: sy,
      size,
      baseAlpha: alpha,
      minFactor: 0.1 + rand() * 0.18,
      speed: 3.6 + rand() * 2.8,
      phase: rand() * Math.PI * 2,
      isSparkle: true
    });
  }

  return twinkleStars;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  isSparkle: boolean;
  onDark: boolean;
}

/**
 * Intro preloader (3-scene storyboard):
 * 1. Far pass (L -> R, upper half, scale 0.35) flying off-screen right.
 * 2. 0.5s pause -> Close pass (R -> L, flipped horizontally, full size) flying off-screen left.
 * 3. 0.3s pause -> Horizontal Superman push (L -> R) pushing the monochrome galaxy curtain right
 *    to reveal `ANDY / HOANG HIEU`, switching to the straining face + backpack thruster burst mid-push.
 */
function getLoaderMetrics(vw: number, vh: number) {
  const safeVw = Math.max(320, vw || 1440);
  const safeVh = Math.max(320, vh || 900);
  const isMobile = safeVw < 1100;
  const isXl = safeVw >= 2400;
  const baseScale = isMobile ? 0.42 : isXl ? 1.35 : 1.0;
  const loaderScale = Math.min(baseScale, (safeVh * 0.85) / 402);
  const charW = 860 * loaderScale;
  const charH = 402 * loaderScale;
  const palmOverlap = isMobile ? 10 : Math.max(10, Math.round(18 * loaderScale));
  return { vw: safeVw, vh: safeVh, isMobile, isXl, loaderScale, charW, charH, palmOverlap };
}

export const PushLoaderReveal: React.FC<PushLoaderRevealProps> = ({
  startScene = 1,
  onComplete
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const galaxyCanvasRef = useRef<HTMLCanvasElement>(null);
  const twinkleCanvasRef = useRef<HTMLCanvasElement>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const blackCurtainRef = useRef<HTMLDivElement>(null);
  const pusherWrapRef = useRef<HTMLDivElement>(null);
  const flyImgRef = useRef<HTMLImageElement>(null);
  const readyImgRef = useRef<HTMLImageElement>(null);
  const strainImgRef = useRef<HTMLImageElement>(null);
  const pushImgRef = useRef<HTMLImageElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const metricsRef = {
      current: getLoaderMetrics(window.innerWidth, window.innerHeight)
    };
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncWrapperSize = () => {
      if (!pusherWrapRef.current) return;
      pusherWrapRef.current.style.width = `${metricsRef.current.charW}px`;
      pusherWrapRef.current.style.height = `${metricsRef.current.charH}px`;
    };
    syncWrapperSize();

    let twinkleStars: TwinkleStar[] = [];
    if (galaxyCanvasRef.current) {
      twinkleStars = drawMonochromeGalaxy(
        galaxyCanvasRef.current,
        metricsRef.current.vw,
        metricsRef.current.vh
      );
    }

    const twinkleCanvas = twinkleCanvasRef.current;
    const twinkleCtx = twinkleCanvas?.getContext('2d') ?? null;
    const syncTwinkleCanvas = () => {
      if (!twinkleCanvas) return;
      const tDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      twinkleCanvas.width = Math.max(1, Math.floor(metricsRef.current.vw * tDpr));
      twinkleCanvas.height = Math.max(1, Math.floor(metricsRef.current.vh * tDpr));
    };
    syncTwinkleCanvas();

    const fxCanvas = fxCanvasRef.current;
    const fxCtx = fxCanvas?.getContext('2d') ?? null;
    const syncFxCanvas = () => {
      if (!fxCanvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      fxCanvas.width = Math.max(1, Math.floor(metricsRef.current.vw * dpr));
      fxCanvas.height = Math.max(1, Math.floor(metricsRef.current.vh * dpr));
    };
    syncFxCanvas();

    const particles: DustParticle[] = [];
    let spawnCounter = 0;

    const spawnParticles = (
      x: number,
      y: number,
      count: number,
      vxBase: number,
      onDark: boolean,
      sizeBoost = 1
    ) => {
      for (let i = 0; i < count; i++) {
        particles.push({
          x: x + (Math.random() - 0.5) * 22 * sizeBoost,
          y: y + (Math.random() - 0.5) * 28 * sizeBoost,
          vx: vxBase + (Math.random() - 0.5) * 2.2,
          vy: (Math.random() - 0.5) * 1.8,
          size: (1.5 + Math.random() * 3.0) * sizeBoost,
          life: 0,
          maxLife: 22 + Math.random() * 18,
          isSparkle: Math.random() < 0.25,
          onDark
        });
      }
    };

    let fxNeedsClear = false;
    const tickFx = () => {
      if (twinkleCtx && twinkleCanvas && activePhase !== 'exit' && twinkleStars.length > 0) {
        const tDpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const now = gsap.ticker.time;
        twinkleCtx.setTransform(tDpr, 0, 0, tDpr, 0, 0);
        twinkleCtx.clearRect(0, 0, metricsRef.current.vw, metricsRef.current.vh);

        for (let i = 0; i < twinkleStars.length; i++) {
          const st = twinkleStars[i];
          const wave = 0.5 + 0.5 * Math.sin(now * st.speed + st.phase);
          const factor = st.minFactor + (1 - st.minFactor) * wave;
          const alpha = Math.min(1, st.baseAlpha * factor);
          twinkleCtx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;

          if (st.isSparkle) {
            const s = st.size * (0.78 + 0.28 * wave);
            twinkleCtx.save();
            twinkleCtx.translate(st.x, st.y);
            twinkleCtx.beginPath();
            twinkleCtx.moveTo(0, -s);
            twinkleCtx.quadraticCurveTo(0, 0, s, 0);
            twinkleCtx.quadraticCurveTo(0, 0, 0, s);
            twinkleCtx.quadraticCurveTo(0, 0, -s, 0);
            twinkleCtx.quadraticCurveTo(0, 0, 0, -s);
            twinkleCtx.closePath();
            twinkleCtx.fill();
            twinkleCtx.restore();
          } else {
            const r = st.size >= 1.4 ? st.size * (0.78 + 0.25 * wave) : st.size;
            twinkleCtx.beginPath();
            twinkleCtx.arc(st.x, st.y, r, 0, Math.PI * 2);
            twinkleCtx.fill();
          }
        }
      }

      if (!fxCtx || !fxCanvas) return;
      if (particles.length === 0) {
        if (!fxNeedsClear) return;
        fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fxCtx.clearRect(0, 0, metricsRef.current.vw, metricsRef.current.vh);
        fxNeedsClear = false;
        return;
      }
      fxNeedsClear = true;
      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fxCtx.clearRect(0, 0, metricsRef.current.vw, metricsRef.current.vh);

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life += 1;
        if (pt.life >= pt.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        const alpha = Math.max(0, 1 - pt.life / pt.maxLife) * 0.85;
        fxCtx.fillStyle = pt.onDark
          ? `rgba(255, 255, 255, ${alpha.toFixed(2)})`
          : `rgba(24, 24, 24, ${(alpha * 0.55).toFixed(2)})`;

        if (pt.isSparkle) {
          const s = pt.size * 1.45;
          fxCtx.save();
          fxCtx.translate(pt.x, pt.y);
          fxCtx.beginPath();
          fxCtx.moveTo(0, -s);
          fxCtx.quadraticCurveTo(0, 0, s, 0);
          fxCtx.quadraticCurveTo(0, 0, 0, s);
          fxCtx.quadraticCurveTo(0, 0, -s, 0);
          fxCtx.quadraticCurveTo(0, 0, 0, -s);
          fxCtx.closePath();
          fxCtx.fill();
          fxCtx.restore();
        } else {
          fxCtx.beginPath();
          fxCtx.arc(pt.x, pt.y, pt.size * 0.55, 0, Math.PI * 2);
          fxCtx.fill();
        }
      }
    };

    gsap.ticker.add(tickFx);

    const setPoseFrame = (pose: 'fly' | 'ready' | 'strain' | 'push') => {
      if (flyImgRef.current) flyImgRef.current.style.opacity = pose === 'fly' ? '1' : '0';
      if (readyImgRef.current) readyImgRef.current.style.opacity = pose === 'ready' ? '1' : '0';
      if (strainImgRef.current) strainImgRef.current.style.opacity = pose === 'strain' ? '1' : '0';
      if (pushImgRef.current) pushImgRef.current.style.opacity = pose === 'push' ? '1' : '0';
    };

    const scene1Obj = { t: 0 };
    const scene2Obj = { t: 0 };
    const progressObj = { value: 0 };
    const beat3Obj = { t: 0 };
    const pushBobObj = { tilt: 0, y: 0, sx: 1, sy: 1 };
    let activePhase: 'scene1' | 'scene2' | 'push' | 'exit' = startScene === 3 ? 'push' : 'scene1';
    let thrusterOn = false;
    let cancelled = false;

    const applyScene1 = (emitParticles = true) => {
      if (!pusherWrapRef.current) return;
      const { vw, vh, charW, charH } = metricsRef.current;
      const startX = -charW * 0.65;
      const endX = vw + charW * 0.45;
      const x = startX + (endX - startX) * scene1Obj.t;
      const farScale = 0.22;
      const yOffset = -vh * 0.26;
      const py = -charH * 0.5 + yOffset;
      pusherWrapRef.current.style.transform = `translate3d(${x}px, ${py}px, 0) scale(${farScale})`;
      if (emitParticles) {
        spawnCounter += 1;
        if (spawnCounter % 2 === 0) {
          spawnParticles(
            x + charW * 0.28,
            vh * 0.5 + yOffset + 4,
            1,
            -1.4,
            true,
            0.45
          );
        }
      }
    };

    const applyScene2 = (emitParticles = true) => {
      if (!pusherWrapRef.current) return;
      const { vw, vh, charW, charH, loaderScale } = metricsRef.current;
      const startX = vw + charW * 0.35;
      const endX = -charW - 120;
      const x = startX + (endX - startX) * scene2Obj.t;
      const yOffset = vh * 0.04;
      const py = -charH * 0.5 + yOffset;
      pusherWrapRef.current.style.transform = `translate3d(${x}px, ${py}px, 0) scaleX(-1.05) scaleY(1.05)`;
      if (emitParticles) {
        spawnCounter += 1;
        if (spawnCounter % 2 === 0) {
          spawnParticles(
            x + charW * 0.9,
            vh * 0.5 + yOffset + 20 * loaderScale,
            2,
            3.2,
            true,
            1.15
          );
        }
      }
    };

    const applyPush = (thrusterActive: boolean, emitParticles = true) => {
      const { vw, vh, charW, charH, palmOverlap, loaderScale } = metricsRef.current;
      const p = progressObj.value;
      const curtainLeftPx = p * vw;

      if (blackCurtainRef.current) {
        blackCurtainRef.current.style.transform = `translate3d(${curtainLeftPx}px, 0, 0)`;
      }
      if (pusherWrapRef.current) {
        const px = curtainLeftPx - charW + palmOverlap;
        const py = -charH * 0.5 + pushBobObj.y;
        pusherWrapRef.current.style.transform = `translate3d(${px}px, ${py}px, 0) rotate(${pushBobObj.tilt}deg) scale(${pushBobObj.sx}, ${pushBobObj.sy})`;
      }
      if (textRef.current) {
        const clipRight = Math.max(0, Math.min(100, (1 - p) * 100));
        textRef.current.style.clipPath = `inset(0% ${clipRight}% 0% 0%)`;
      }

      if (emitParticles) {
        spawnCounter += 1;
        if (p > 0.02 && p < 1.08 && spawnCounter % 2 === 0) {
          // Impact sparks where the fist pushes the dark galaxy curtain
          spawnParticles(curtainLeftPx + 6, vh * 0.5, 2, 1.8, true, 0.9);
          if (thrusterActive) {
            // Backpack jetpack thruster exhaust burst shooting backward
            const nozzleX = curtainLeftPx - charW * 0.66;
            const nozzleY = vh * 0.5 - 24 * loaderScale;
            spawnParticles(nozzleX, nozzleY, 3, -5.2, false, 1.35);
          }
        }
      }
    };

    const handleResize = () => {
      metricsRef.current = getLoaderMetrics(window.innerWidth, window.innerHeight);
      syncWrapperSize();
      if (galaxyCanvasRef.current) {
        twinkleStars = drawMonochromeGalaxy(
          galaxyCanvasRef.current,
          metricsRef.current.vw,
          metricsRef.current.vh
        );
      }
      syncTwinkleCanvas();
      syncFxCanvas();
      if (activePhase === 'scene1') applyScene1(false);
      else if (activePhase === 'scene2') applyScene2(false);
      else if (activePhase === 'push') {
        if (thrusterOn) {
          const { vw, charW } = metricsRef.current;
          const targetEnd = (vw + charW + 140) / vw;
          progressObj.value = 0.6 + (targetEnd - 0.6) * beat3Obj.t;
        }
        applyPush(thrusterOn, false);
      }
    };

    window.addEventListener('resize', handleResize);

    if (blackCurtainRef.current) {
      blackCurtainRef.current.style.transform = 'translate3d(0px, 0, 0)';
    }
    if (startScene === 3) {
      setPoseFrame('ready');
      applyPush(false, false);
    } else {
      setPoseFrame('fly');
      applyScene1(false);
    }

    const tl = gsap.timeline({
      paused: true,
      onComplete: () => {
        if (cancelled) return;
        setDone(true);
      }
    });

    if (startScene !== 3) {
      // Scene 1: Far pass Left -> Right in upper half (scale 0.22), exiting right
      tl.to(scene1Obj, {
        t: 1,
        duration: 1.55,
        ease: 'power1.inOut',
        onUpdate: () => applyScene1(true)
      })
        // Pause 0.5s
        .to({}, { duration: 0.5 })
        // Scene 2: Close pass Right -> Left (flipped horizontally, full size), exiting left
        .call(() => {
          activePhase = 'scene2';
          applyScene2(true);
        })
        .to(scene2Obj, {
          t: 1,
          duration: 1.35,
          ease: 'power2.inOut',
          onUpdate: () => applyScene2(true)
        })
        // Pause 0.3s
        .to({}, { duration: 0.3 });
    } else {
      // Match PageTransitionOverlay exit timing (0.42s hold + ~0.63s curtain reveal)
      // so Scene 3 Beat 1 starts right as the transition curtain clears the center.
      tl.to({}, { duration: 1.05 });
    }

    // Scene 3 Beat 1 (0 -> 0.3): Flat palms, calm expression, no thruster smoke
    tl.call(() => {
      activePhase = 'push';
      thrusterOn = false;
      setPoseFrame('ready');
      window.dispatchEvent(new CustomEvent('push-loader:scene2-done'));
    })
      .to(pushBobObj, { tilt: 1.5, y: 2, sx: 0.97, sy: 1.03, duration: 0.16, ease: 'power2.out' })
      .to(
        progressObj,
        {
          value: 0.3,
          duration: 0.65 + (metricsRef.current.isMobile ? 0.3 : 0),
          ease: 'power2.inOut',
          onUpdate: () => applyPush(false)
        },
        '<'
      )
      .to(pushBobObj, {
        tilt: -1,
        y: 0,
        sx: 1,
        sy: 1,
        duration: 0.16,
        ease: 'power1.inOut',
        onUpdate: () => applyPush(false)
      })
      // Scene 3 Beat 2 (0.3 -> 0.6): Straining wincing face, backpack STILL idle (no smoke yet)
      .call(() => setPoseFrame('strain'))
      .to(progressObj, {
        value: 0.6,
        duration: 0.72,
        ease: 'power2.inOut',
        onUpdate: () => {
          pushBobObj.tilt = 3;
          pushBobObj.sx = 0.96;
          pushBobObj.sy = 1.04;
          pushBobObj.y = Math.sin(progressObj.value * 24) * 3;
          applyPush(false);
        }
      })
      .to(pushBobObj, {
        tilt: 0,
        y: 0,
        sx: 1,
        sy: 1,
        duration: 0.2,
        ease: 'power1.inOut',
        onUpdate: () => applyPush(false)
      })
      // Scene 3 Beat 3 (0.6 -> targetEnd): Ignite backpack thruster burst + canvas exhaust particles!
      .call(() => {
        thrusterOn = true;
        setPoseFrame('push');
        const { vw, vh, charW, loaderScale } = metricsRef.current;
        const burstX = progressObj.value * vw - charW * 0.66;
        spawnParticles(burstX, vh * 0.5 - 24 * loaderScale, 16, -6.5, false, 1.5);
      })
      .to(beat3Obj, {
        t: 1,
        duration: 1.46 + (metricsRef.current.isMobile ? 0.3 : 0),
        ease: 'power3.in',
        onUpdate: () => {
          const { vw, charW } = metricsRef.current;
          const targetEnd = (vw + charW + 140) / vw;
          progressObj.value = 0.6 + (targetEnd - 0.6) * beat3Obj.t;
          pushBobObj.tilt = 4;
          pushBobObj.sx = 1.03;
          pushBobObj.sy = 0.97;
          pushBobObj.y = Math.sin(progressObj.value * 28) * 4;
          applyPush(true);
        }
      })
      .add(() => {
        activePhase = 'exit';
        window.dispatchEvent(new CustomEvent('push-loader:complete'));
        onComplete();
      }, '+=0.85')
      .to(
        rootRef.current,
        {
          y: '100vh',
          duration: 1.33,
          ease: 'power2.inOut'
        },
        '<'
      )
      .to(
        textRef.current,
        {
          y: '-100vh',
          duration: 1.33,
          ease: 'power2.inOut'
        },
        '<'
      );

    let rafStart = 0;
    let rafWarm = 0;
    let startTimer = 0;
    let started = false;

    const startTimeline = () => {
      if (cancelled || started) return;
      started = true;
      window.clearTimeout(startTimer);
      rafStart = requestAnimationFrame(() => {
        if (cancelled) return;
        rafWarm = requestAnimationFrame(() => {
          if (!cancelled) tl.play(0);
        });
      });
    };

    const waitForImageDecode = (img: HTMLImageElement | null) => {
      if (!img) return Promise.resolve();
      const decodeImg = () =>
        typeof img.decode === 'function' ? img.decode().catch(() => undefined) : Promise.resolve();
      if (img.complete) return decodeImg();
      return new Promise<void>((resolve) => {
        const doneLoading = () => {
          img.removeEventListener('load', doneLoading);
          img.removeEventListener('error', doneLoading);
          decodeImg().finally(resolve);
        };
        img.addEventListener('load', doneLoading, { once: true });
        img.addEventListener('error', doneLoading, { once: true });
      });
    };

    startTimer = window.setTimeout(startTimeline, 2500);
    Promise.all([
      waitForImageDecode(flyImgRef.current),
      waitForImageDecode(readyImgRef.current),
      waitForImageDecode(strainImgRef.current),
      waitForImageDecode(pushImgRef.current)
    ]).then(startTimeline);

    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      cancelAnimationFrame(rafStart);
      cancelAnimationFrame(rafWarm);
      window.removeEventListener('resize', handleResize);
      tl.kill();
      gsap.ticker.remove(tickFx);
    };
  }, [onComplete, startScene]);

  if (done) return null;

  const initialMetrics =
    typeof window !== 'undefined'
      ? getLoaderMetrics(window.innerWidth, window.innerHeight)
      : getLoaderMetrics(1440, 900);

  return (
    <div
      ref={rootRef}
      data-framer-name="PushLoaderReveal"
      className="fixed inset-0 overflow-hidden bg-white"
      style={{ zIndex: 2147483630, willChange: 'transform' }}
    >
      {/* Stacked Coral-Red Display Title revealed behind the curtain */}
      <div
        ref={textRef}
        className="font-display pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center uppercase select-none whitespace-nowrap text-[56px] leading-[102%] tracking-[-0.04em] min-[1100px]:text-[136px] min-[1100px]:leading-[96%] min-[2400px]:text-[200px]"
        style={{
          color: '#FF4949',
          clipPath: 'inset(0% 100% 0% 0%)',
          willChange: 'transform, clip-path'
        }}
      >
        <span>ANDY</span>
        <span>HOANG HIEU</span>
      </div>

      {/* Monochrome Starry Galaxy Curtain being pushed right */}
      <div
        ref={blackCurtainRef}
        className="absolute inset-0 bg-[#050505]"
        style={{ willChange: 'transform' }}
      >
        <canvas ref={galaxyCanvasRef} className="block h-full w-full" />
        <canvas
          ref={twinkleCanvasRef}
          className="pointer-events-none absolute inset-0 block h-full w-full"
        />
      </div>

      {/* Real-time star-dust, thruster exhaust & impact sparkle trail */}
      <canvas
        ref={fxCanvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Andy's 90-deg Superman-flying Astronaut (preloaded fly, ready, strain & thruster-push frames) */}
      <div
        ref={pusherWrapRef}
        className="pointer-events-none absolute top-1/2 left-0"
        style={{
          width: `${initialMetrics.charW}px`,
          height: `${initialMetrics.charH}px`,
          willChange: 'transform',
          backfaceVisibility: 'hidden'
        }}
      >
        <img
          ref={flyImgRef}
          src={ASTRONAUT_ASSETS.introAstronaut}
          alt="Andy Astronaut Flying"
          draggable={false}
          decoding="async"
          className="absolute inset-0 h-full w-full object-contain select-none"
        />
        <img
          ref={readyImgRef}
          src={ASTRONAUT_ASSETS.introAstronautReady}
          alt="Andy Astronaut Ready Push"
          draggable={false}
          decoding="async"
          style={{ opacity: 0 }}
          className="absolute inset-0 h-full w-full object-contain select-none"
        />
        <img
          ref={strainImgRef}
          src={ASTRONAUT_ASSETS.introAstronautStrain}
          alt="Andy Astronaut Straining"
          draggable={false}
          decoding="async"
          style={{ opacity: 0 }}
          className="absolute inset-0 h-full w-full object-contain select-none"
        />
        <img
          ref={pushImgRef}
          src={ASTRONAUT_ASSETS.introAstronautPush}
          alt="Andy Astronaut Thruster Pushing"
          draggable={false}
          decoding="async"
          style={{ opacity: 0 }}
          className="absolute inset-0 h-full w-full object-contain select-none"
        />
      </div>
    </div>
  );
};
