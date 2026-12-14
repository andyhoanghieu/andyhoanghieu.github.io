import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { PROJECTS } from '../../data/projects';
import { soundManager } from '../../lib/audio';

const VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;
attribute float aIndex;
attribute vec4 aTextureCoords;
attribute float aImageAspect;

uniform float uCurrentPage;
uniform float uPageThickness;
uniform float uPageWidth;
uniform float uPageHeight;
uniform float uMeshCount;
uniform float uTime;
uniform float uProgress;
uniform float uSplitProgress;
uniform float uPageSpacing;
uniform float uCenterSpacing;
uniform float uFocusRotationX;
uniform float uFocusRotationY;
uniform float uFocusRotationZ;
uniform float uScrollY;
uniform float uMaxX;
uniform float uSpeedY;
uniform float uScrollCurve;
uniform float uHoverIndex;
uniform float uHoverLift;
uniform float uHoverIndexOut;
uniform float uHoverLiftOut;

varying vec4 vTextureCoords;
varying float vIndex;
varying float vRotationProgress;
varying vec3 vPosition;
varying float vImageAspect;
varying float vFocusFactor;

mat3 getYrotationMatrix(float angle) {
    return mat3(
        cos(angle), 0.0, sin(angle),
        0.0, 1.0, 0.0,
        -sin(angle), 0.0, cos(angle)
    );
}
mat3 getXrotationMatrix(float angle) {
    return mat3(
        1.0, 0.0, 0.0,
        0.0, cos(angle), -sin(angle),
        0.0, sin(angle), cos(angle)
    );
}
mat3 getZrotationMatrix(float angle) {
    return mat3(
        cos(angle), sin(angle), 0.0,
        -sin(angle), cos(angle), 0.0,
        0.0, 0.0, 1.0
    );
}
float remap(float value, float originMin, float originMax) {
    return clamp((value - originMin) / (originMax - originMin), 0., 1.);
}
float getXwave(float x) {
    return sin(x * 2.) * 0.4;
}

void main() {
    float PI = 3.14159265359;
    vec3 rotationCenter = vec3(-uPageWidth * 0.5, 0.0, 0.0);
    vec3 translatedPosition = position - rotationCenter;

    float rotationAcclerationProgress = remap(uProgress, 0., 0.3);
    float delayBeforeStart = (aIndex / uMeshCount);
    float localRotAccelerationProgress = clamp((rotationAcclerationProgress - delayBeforeStart), 0.0, 1.0);

    float yAngle = -(position.x * 0.2 * smoothstep(0., 0.3, rotationAcclerationProgress) - rotationAcclerationProgress * 2. * PI - localRotAccelerationProgress * 2. * PI);
    float fullSpeedRotationAngle = remap(uProgress, 0.3, 0.7);
    yAngle += fullSpeedRotationAngle * 4.2 * PI;

    float stackingAngle = remap(uProgress, 0.7, 1.);
    yAngle += position.x * 0.2 * stackingAngle + (1. - localRotAccelerationProgress) * 2. * PI * stackingAngle + PI * 1.7 * stackingAngle;

    float pageCrumple = (aIndex - (uMeshCount - 1.) * 0.5) * smoothstep(0.8, 1., stackingAngle) * ((uPageWidth - translatedPosition.x - 1.) * 0.01);
    translatedPosition.z += pageCrumple * (1. - uSplitProgress);

    float pageCrumpleAngle = (aIndex - (uMeshCount - 1.) * 0.5) * smoothstep(0.8, 1., stackingAngle) * ((-pow(translatedPosition.x, 2.)) * 0.002);
    yAngle += pageCrumpleAngle;

    float stackingPages = (uMeshCount - aIndex) * uPageThickness * smoothstep(0.8, 1., stackingAngle);
    translatedPosition.z += stackingPages * (1. - uSplitProgress);

    yAngle -= pageCrumpleAngle * uSplitProgress;
    yAngle -= uSplitProgress * PI * 0.4;
    translatedPosition.z += uSplitProgress * uPageSpacing * (-(aIndex - (uMeshCount - 1.) * 0.5));

    float boxCenterZ = uPageSpacing * (-(aIndex - (uMeshCount - 1.) * 0.5));
    float maxZ = uMeshCount * (uPageSpacing + uPageThickness) * 0.5;
    float centerZProgress = boxCenterZ - uScrollY;
    float flatWrappedCenterZ = mod(centerZProgress + maxZ, 2.0 * maxZ) - maxZ;
    float distanceToCenter = abs(flatWrappedCenterZ);
    float pushAmount = uCenterSpacing * uPageSpacing;
    float shiftMagnitude = smoothstep(0.1, uPageSpacing * 0.9, distanceToCenter) * pushAmount;
    float direction = sign(flatWrappedCenterZ);
    if (direction == 0.0) direction = 1.0;

    float shiftedWrappedCenterZ = flatWrappedCenterZ + direction * shiftMagnitude;
    float wrappedCenterZ = shiftedWrappedCenterZ - getXwave((position.y + uPageHeight * 0.5) / uPageHeight) * clamp(uSpeedY * 2., -2., 2.) * uScrollCurve;
    float zOffset = wrappedCenterZ - boxCenterZ;
    translatedPosition.z += zOffset;

    vec3 rotatedPosition = getYrotationMatrix(yAngle) * translatedPosition;
    rotatedPosition.z -= uSplitProgress;

    float initialRotationProgress = remap(uProgress, 0., 0.15);
    rotatedPosition += rotationCenter;
    rotatedPosition.x += initialRotationProgress * uPageWidth * 0.5;

    float xAngle = -PI * 0.2 * initialRotationProgress;
    xAngle += uSplitProgress * PI * 0.2;
    vec3 newPosition = getXrotationMatrix(xAngle) * rotatedPosition;

    float focusFactor = 1.0 - smoothstep(0.0, uPageSpacing * 0.8, distanceToCenter);
    float smoothedFocusFactor = smoothstep(0.0, 1.0, focusFactor);
    float rotationFactor = smoothedFocusFactor;

    vec3 localFocusCenter = vec3(uPageWidth * 0.5, 0.0, 0.0);
    newPosition -= localFocusCenter;
    newPosition = getXrotationMatrix(uFocusRotationX * rotationFactor) * newPosition;
    newPosition = getYrotationMatrix(uFocusRotationY * rotationFactor) * newPosition;
    newPosition = getZrotationMatrix(uFocusRotationZ * rotationFactor) * newPosition;
    newPosition += localFocusCenter;

    float liftAmount = 0.0;
    if (abs(aIndex - uHoverIndex) < 0.5)    liftAmount = uHoverLift;
    if (abs(aIndex - uHoverIndexOut) < 0.5) liftAmount = max(liftAmount, uHoverLiftOut);

    float nonFocusFactor = smoothstep(0.05, 0.4, 1.0 - smoothedFocusFactor);
    float hoverAmount = liftAmount * nonFocusFactor;
    newPosition.y += hoverAmount * 0.25;

    vec4 modelPosition = modelMatrix * instanceMatrix * vec4(newPosition, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;
    gl_Position = projectedPosition;

    vUv = uv;
    vTextureCoords = aTextureCoords;
    vIndex = aIndex;
    vRotationProgress = localRotAccelerationProgress;
    vImageAspect = aImageAspect;
    vFocusFactor = smoothedFocusFactor;
}
`;

const FRAGMENT_SHADER = /* glsl */ `
varying vec2 vUv;
varying vec4 vTextureCoords;
uniform sampler2D uAtlas;

varying float vIndex;
varying float vRotationProgress;
varying float vImageAspect;
varying float vFocusFactor;

uniform float uPageWidth;
uniform float uPageHeight;
uniform float uPicking;
uniform float uHoverIndex;
uniform float uHoverLift;
uniform float uHoverIndexOut;
uniform float uHoverLiftOut;

void main() {
    float xStart = vTextureCoords.x;
    float xEnd = vTextureCoords.y;
    float yStart = vTextureCoords.z;
    float yEnd = vTextureCoords.w;

    float planeAspect = uPageWidth / uPageHeight;
    float imageAspect = vImageAspect;
    vec2 coverUv = vUv;

    if (planeAspect < imageAspect) {
        float scale = planeAspect / imageAspect;
        coverUv.x = (coverUv.x - 0.5) * scale + 0.5;
    } else {
        float scale = imageAspect / planeAspect;
        coverUv.y = (coverUv.y - 0.5) * scale + 0.5;
    }

    float textureHoverAmount = 0.0;
    if (abs(vIndex - uHoverIndex) < 0.5) {
        textureHoverAmount = uHoverLift;
    }
    if (abs(vIndex - uHoverIndexOut) < 0.5) {
        textureHoverAmount = max(textureHoverAmount, uHoverLiftOut);
    }
    textureHoverAmount *= smoothstep(0.65, 0.95, vFocusFactor);

    float textureScale = 1.0 - textureHoverAmount * 0.156;
    coverUv = (coverUv - 0.5) * textureScale + 0.5;

    vec2 atlasUV = vec2(
        mix(xStart, xEnd, coverUv.x),
        mix(yStart, yEnd, 1.0 - coverUv.y)
    );

    if (vRotationProgress == 0. && vIndex != 0.) {
        discard;
    }

    if (uPicking > 0.5) {
        gl_FragColor = vec4((vIndex + 1.0) / 255.0, 0.0, 0.0, 1.0);
        return;
    }

    vec4 color = texture2D(uAtlas, atlasUV);
    gl_FragColor = color;
}
`;

export interface CenterChangeDetail {
  instanceIndex: number;
  projectIndex: number;
  projectProgress: number;
  introPlaying: boolean;
}

interface WebGLMagazineProps {
  introReady: boolean;
  playIntroSpin: boolean;
  onCenterChange: (detail: CenterChangeDetail) => void;
  onSelectProject: (slug: string, title: string) => void;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => undefined).finally(() => resolve(img));
      } else {
        resolve(img);
      }
    };
    img.onerror = () => resolve(img);
    img.src = src;
  });
}

export const WebGLMagazine: React.FC<WebGLMagazineProps> = ({
  introReady,
  playIntroSpin,
  onCenterChange,
  onSelectProject
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const introReadyRef = useRef(introReady);
  const onCenterChangeRef = useRef(onCenterChange);
  const onSelectProjectRef = useRef(onSelectProject);

  useEffect(() => {
    introReadyRef.current = introReady;
  }, [introReady]);
  useEffect(() => {
    onCenterChangeRef.current = onCenterChange;
  }, [onCenterChange]);
  useEffect(() => {
    onSelectProjectRef.current = onSelectProject;
  }, [onSelectProject]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;

    const projectCount = PROJECTS.length;
    const meshCount = projectCount * Math.max(1, Math.ceil(30 / projectCount)); // 40 for 20 projects
    const pageSpacing = 1;
    const pageThickness = 0.01;
    const halfSpan = meshCount * (pageSpacing + pageThickness) * 0.5;
    const frustumH = 10.8;

    const getResponsiveParams = () => {
      const mobile = window.innerWidth < 1100;
      return {
        mobile,
        pageWidth: mobile ? 3 : 4.492,
        pageHeight: mobile ? 2 : 3.658,
        positionX: mobile ? 3.8 : 4.3,
        positionY: mobile ? 1.85 : 1.15,
        positionZ: 5.1,
        scrollCurve: mobile ? 1.15 : 2.25,
        enableParallax: !mobile
      };
    };

    let cfg = getResponsiveParams();

    // Scene + Orthographic Camera + WebGLRenderer
    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const aspect = width / Math.max(1, height);

    const camera = new THREE.OrthographicCamera(
      (-frustumH * aspect) / 2,
      (frustumH * aspect) / 2,
      frustumH / 2,
      -frustumH / 2,
      0.1,
      1000
    );
    camera.position.set(20, 12.1, 16.6);
    const lookTarget = new THREE.Vector3(-7, -2.1, 1.3);
    camera.lookAt(lookTarget);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Picking targets (64×64 for hover + 1×1 for exact click)
    const hoverTarget = new THREE.WebGLRenderTarget(64, 64, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter
    });
    const clickTarget = new THREE.WebGLRenderTarget(1, 1, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter
    });
    const hoverPixelBuf = new Uint8Array(64 * 64 * 4);
    const clickPixelBuf = new Uint8Array(4);

    // Build placeholder 1x1 texture first, then upgrade once images load
    const atlasCanvas = document.createElement('canvas');
    atlasCanvas.width = 16;
    atlasCanvas.height = 16;
    const atlasTexture = new THREE.Texture(atlasCanvas);
    atlasTexture.minFilter = THREE.LinearFilter;
    atlasTexture.magFilter = THREE.LinearFilter;
    atlasTexture.needsUpdate = true;

    const uniforms = {
      uProgress: { value: 1 },
      uSplitProgress: { value: 1 },
      uPageThickness: { value: pageThickness },
      uPageWidth: { value: cfg.pageWidth },
      uPageHeight: { value: cfg.pageHeight },
      uMeshCount: { value: meshCount },
      uTime: { value: 0 },
      uAtlas: { value: atlasTexture },
      uScrollY: { value: 0 },
      uSpeedY: { value: 0 },
      uScrollCurve: { value: cfg.scrollCurve },
      uPageSpacing: { value: pageSpacing },
      uCenterSpacing: { value: playIntroSpin ? 0 : 7 },
      uFocusRotationX: { value: playIntroSpin ? 0 : 0.06681 },
      uFocusRotationY: { value: playIntroSpin ? 0 : -0.36331 },
      uFocusRotationZ: { value: playIntroSpin ? 0 : -0.51318 },
      uPicking: { value: 0 },
      uHoverIndex: { value: -1 },
      uHoverLift: { value: 0 },
      uHoverIndexOut: { value: -1 },
      uHoverLiftOut: { value: 0 },
      uCurrentPage: { value: 0 },
      uMaxX: { value: 0 }
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: false,
      side: THREE.FrontSide
    });

    const createInstancedMesh = (
      w: number,
      h: number,
      coordsData: Float32Array,
      aspectData: Float32Array
    ) => {
      const geom = new THREE.BoxGeometry(w, h, pageThickness, 50, 50, 1);
      const indexArr = new Float32Array(meshCount);
      for (let i = 0; i < meshCount; i++) indexArr[i] = i;
      geom.setAttribute('aIndex', new THREE.InstancedBufferAttribute(indexArr, 1));
      geom.setAttribute('aTextureCoords', new THREE.InstancedBufferAttribute(coordsData, 4));
      geom.setAttribute('aImageAspect', new THREE.InstancedBufferAttribute(aspectData, 1));

      const inst = new THREE.InstancedMesh(geom, material, meshCount);
      const dummy = new THREE.Matrix4();
      for (let i = 0; i < meshCount; i++) inst.setMatrixAt(i, dummy);
      inst.instanceMatrix.needsUpdate = true;
      inst.position.set(cfg.positionX, cfg.positionY, cfg.positionZ);
      inst.rotation.set(-0.0215, 2.2884, 0.2884);
      inst.frustumCulled = false;
      return inst;
    };

    const coordsArr = new Float32Array(meshCount * 4);
    const aspectArr = new Float32Array(meshCount);
    for (let i = 0; i < meshCount; i++) {
      coordsArr[i * 4 + 0] = 0;
      coordsArr[i * 4 + 1] = 1;
      coordsArr[i * 4 + 2] = 0;
      coordsArr[i * 4 + 3] = 1;
      aspectArr[i] = 1.25;
    }

    let instMesh = createInstancedMesh(cfg.pageWidth, cfg.pageHeight, coordsArr, aspectArr);
    group.add(instMesh);

    // Wrapping & center index helpers (1:1 port of kf/op/ap)
    const wrappedDist = (idx: number, s: number) => {
      const boxCenterZ = pageSpacing * -(idx - (meshCount - 1) * 0.5);
      const diff = boxCenterZ - s;
      return (((diff + halfSpan) % (2 * halfSpan)) + 2 * halfSpan) % (2 * halfSpan) - halfSpan;
    };

    const getCenterInstance = (s: number) => {
      let best = 0;
      let bestAbs = Infinity;
      for (let i = 0; i < meshCount; i++) {
        const d = Math.abs(wrappedDist(i, s));
        if (d < bestAbs) {
          bestAbs = d;
          best = i;
        }
      }
      return best;
    };

    // Scroll value that puts instance index `i` directly at center (project 0 = instance 20!)
    const scrollForInstance = (idx: number) => pageSpacing * -(idx - (meshCount - 1) * 0.5);

    const initialScroll = scrollForInstance(projectCount); // instance 20 -> project 0 (MONUMENT TV)
    const scroll = { current: initialScroll, target: initialScroll };
    let wheelDrain = 0;
    let snapTimer: number | null = null;
    let externalDragging = false;
    let introStarted = !playIntroSpin;
    let introPlaying = playIntroSpin;
    let lastProjectIndex = 0;
    let lastReportedProgress = -999;

    const snapScroll = () => {
      const centerIdx = getCenterInstance(scroll.target);
      const dist = wrappedDist(centerIdx, scroll.target);
      scroll.target += dist;
    };

    const scheduleSnap = (ms: number) => {
      if (snapTimer !== null) window.clearTimeout(snapTimer);
      snapTimer = window.setTimeout(() => {
        snapScroll();
        snapTimer = null;
      }, ms);
    };

    const scrollToInstance = (idx: number) => {
      const dist = wrappedDist(idx, scroll.current);
      scroll.target = scroll.current + dist;
    };

    // Mouse parallax & hover picking state
    const mouseNdc = new THREE.Vector2(0, 0);
    const smoothedMouse = new THREE.Vector2(0, 0);
    let pointerX = -999;
    let pointerY = -999;
    let pointerInside = false;
    let hoveredInstance = -1;
    let missFrames = 0;
    let hoverTweenIn: gsap.core.Tween | null = null;
    let hoverTweenOut: gsap.core.Tween | null = null;
    let introTl: gsap.core.Timeline | null = null;
    let introTickFn: (() => void) | null = null;
    let frameCounter = 0;

    const setHoveredInstance = (next: number) => {
      if (next === hoveredInstance) return;
      const prev = hoveredInstance;
      hoveredInstance = next;

      if (prev !== -1) {
        uniforms.uHoverIndexOut.value = prev;
        uniforms.uHoverLiftOut.value = uniforms.uHoverLift.value;
        hoverTweenOut?.kill();
        hoverTweenOut = gsap.to(uniforms.uHoverLiftOut, {
          value: 0,
          duration: 1,
          ease: 'power4.out',
          onComplete: () => {
            uniforms.uHoverIndexOut.value = -1;
          }
        });
      }

      uniforms.uHoverIndex.value = next;
      hoverTweenIn?.kill();
      if (next !== -1) {
        uniforms.uHoverLift.value = 0;
        hoverTweenIn = gsap.to(uniforms.uHoverLift, {
          value: 1,
          duration: 1,
          ease: 'power4.out'
        });
        if (!introPlaying && next === getCenterInstance(scroll.current)) {
          soundManager.play('hover', 90);
        }
      } else {
        uniforms.uHoverLift.value = 0;
      }

      renderer.domElement.style.cursor = next !== -1 ? 'pointer' : 'default';
    };

    const pickHoverAt = (cx: number, cy: number): number => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return -1;
      const u = (cx - rect.left) / rect.width;
      const v = 1 - (cy - rect.top) / rect.height;
      if (u < 0 || u > 1 || v < 0 || v > 1) return -1;

      const prevSide = material.side;
      material.side = THREE.DoubleSide;
      uniforms.uPicking.value = 1;
      renderer.setRenderTarget(hoverTarget);
      renderer.clear();
      renderer.render(scene, camera);
      renderer.readRenderTargetPixels(hoverTarget, 0, 0, 64, 64, hoverPixelBuf);
      renderer.setRenderTarget(null);
      uniforms.uPicking.value = 0;
      material.side = prevSide;

      const px = Math.max(0, Math.min(63, Math.floor(u * 64)));
      const py = Math.max(0, Math.min(63, Math.floor(v * 64)));
      const idx = (py * 64 + px) * 4;
      const id = hoverPixelBuf[idx];
      return id > 0 ? id - 1 : -1;
    };

    const pickClickAt = (cx: number, cy: number): number => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return -1;
      const bufW = renderer.domElement.width;
      const bufH = renderer.domElement.height;
      const px = Math.floor(((cx - rect.left) / rect.width) * bufW);
      const py = Math.floor(((cy - rect.top) / rect.height) * bufH);
      if (px < 0 || px >= bufW || py < 0 || py >= bufH) return -1;

      const prevSide = material.side;
      material.side = THREE.DoubleSide;
      uniforms.uPicking.value = 1;
      camera.setViewOffset(bufW, bufH, px, py, 1, 1);
      renderer.setRenderTarget(clickTarget);
      renderer.clear();
      renderer.render(scene, camera);
      renderer.readRenderTargetPixels(clickTarget, 0, 0, 1, 1, clickPixelBuf);
      renderer.setRenderTarget(null);
      camera.clearViewOffset();
      uniforms.uPicking.value = 0;
      material.side = prevSide;

      const id = clickPixelBuf[0];
      return id > 0 ? id - 1 : pickHoverAt(cx, cy);
    };

    // Exact 1:1 port of huyml.co intro spin (cp)
    const triggerIntroSpin = () => {
      if (introStarted || disposed) return;
      introStarted = true;
      introPlaying = true;

      if (introTickFn) {
        gsap.ticker.remove(introTickFn);
        introTickFn = null;
      }

      // Advance +24 and snap to project 0 (+20.0 units: -0.5 -> +19.5)
      const targetPlus24 = scroll.target + 24;
      const distToProject0 = wrappedDist(0, targetPlus24);
      const totalDelta = targetPlus24 + distToProject0 - scroll.target;

      const startTime = gsap.ticker.time;
      const duration = 2.0;
      let prevEased = 0;

      introTickFn = () => {
        const elapsed = gsap.ticker.time - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4); // quartic ease-out
        const delta = (eased - prevEased) * totalDelta;
        prevEased = eased;

        scroll.target += delta;
        uniforms.uSpeedY.value += delta;

        if (progress >= 1) {
          if (introTickFn) {
            gsap.ticker.remove(introTickFn);
            introTickFn = null;
          }
          uniforms.uSpeedY.value = 0;
          introPlaying = false;
          window.dispatchEvent(new CustomEvent('webgl-magazine:intro-complete'));
        }
      };

      gsap.ticker.add(introTickFn);

      introTl?.kill();
      introTl = gsap.timeline();
      introTl.to(uniforms.uCenterSpacing, { value: 7, duration: 1.1, delay: 1.06, ease: 'power2.out' }, 0);
      introTl.to(uniforms.uFocusRotationX, { value: 0.06681, duration: 1.1, delay: 1.06, ease: 'power2.out' }, 0);
      introTl.to(uniforms.uFocusRotationY, { value: -0.36331, duration: 1.1, delay: 1.06, ease: 'power2.out' }, 0);
      introTl.to(uniforms.uFocusRotationZ, { value: -0.51318, duration: 1.1, delay: 1.06, ease: 'power2.out' }, 0);
    };

    // Load all 20 cover images into vertical texture atlas
    let atlasBuildRaf = 0;
    let scene2FallbackTimer = 0;
    const waitForScene2Done = () => {
      if (!playIntroSpin || introReadyRef.current) return Promise.resolve();
      return new Promise<void>((resolve) => {
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(scene2FallbackTimer);
          window.removeEventListener('push-loader:scene2-done', finish);
          window.removeEventListener('push-loader:complete', finish);
          resolve();
        };
        window.addEventListener('push-loader:scene2-done', finish, { once: true });
        window.addEventListener('push-loader:complete', finish, { once: true });
        scene2FallbackTimer = window.setTimeout(finish, 4500);
      });
    };

    Promise.all([
      Promise.all(PROJECTS.map((p) => loadImage(p.coverImage))),
      waitForScene2Done()
    ]).then(([imgs]) => {
      if (disposed) return;
      const maxW = Math.min(1024, Math.max(1, ...imgs.map((img) => img.naturalWidth || 512)));
      const scaledHeights = imgs.map((img) => {
        const nw = img.naturalWidth || 910;
        const nh = img.naturalHeight || 732;
        const scale = Math.min(1, maxW / nw);
        return Math.max(1, Math.round(nh * scale));
      });
      const totalH = scaledHeights.reduce((a, b) => a + b, 0);
      // Cap total canvas height within WebGL MAX_TEXTURE_SIZE (typically 16384; keep safely <= 8192)
      const globalScale = totalH > 8192 ? 8192 / totalH : 1;
      const canvasW = Math.max(1, Math.round(maxW * globalScale));
      const canvasH = Math.max(1, Math.round(totalH * globalScale));

      atlasCanvas.width = canvasW;
      atlasCanvas.height = canvasH;
      const ctx = atlasCanvas.getContext('2d');
      if (!ctx) return;

      const perProjectUV: Array<[number, number, number, number, number]> = [];
      let yCursor = 0;
      let drawIdx = 0;
      const CHUNK_SIZE = 4;

      const drawNextChunk = () => {
        if (disposed) return;
        const endIdx = Math.min(imgs.length, drawIdx + CHUNK_SIZE);
        for (; drawIdx < endIdx; drawIdx++) {
          const img = imgs[drawIdx];
          const nw = img.naturalWidth || 910;
          const nh = img.naturalHeight || 732;
          const drawH = Math.max(1, Math.round(scaledHeights[drawIdx] * globalScale));
          const drawW = Math.max(1, Math.min(canvasW, Math.round((nw / nh) * drawH)));
          if (img.naturalWidth > 0) {
            ctx.drawImage(img, 0, yCursor, drawW, drawH);
          }
          const xStart = 0;
          const xEnd = drawW / canvasW;
          const yStart = 1 - yCursor / canvasH;
          const yEnd = 1 - (yCursor + drawH) / canvasH;
          perProjectUV.push([xStart, xEnd, yStart, yEnd, nw / nh]);
          yCursor += drawH;
        }

        if (drawIdx < imgs.length) {
          atlasBuildRaf = requestAnimationFrame(drawNextChunk);
          return;
        }

        const nextTex = new THREE.Texture(atlasCanvas);
        nextTex.minFilter = THREE.LinearFilter;
        nextTex.magFilter = THREE.LinearFilter;
        nextTex.needsUpdate = true;
        uniforms.uAtlas.value = nextTex;
        atlasTexture.dispose();

        for (let i = 0; i < meshCount; i++) {
          const projIdx = i % projectCount;
          const [xs, xe, ys, ye, ar] = perProjectUV[projIdx];
          coordsArr[i * 4 + 0] = xs;
          coordsArr[i * 4 + 1] = xe;
          coordsArr[i * 4 + 2] = ys;
          coordsArr[i * 4 + 3] = ye;
          aspectArr[i] = ar;
        }
        (instMesh.geometry.getAttribute('aTextureCoords') as THREE.InstancedBufferAttribute).needsUpdate = true;
        (instMesh.geometry.getAttribute('aImageAspect') as THREE.InstancedBufferAttribute).needsUpdate = true;

        if (introReadyRef.current && playIntroSpin && !introStarted) {
          triggerIntroSpin();
        }
      };

      drawNextChunk();
    });

    // Wheel / trackpad input
    const onWheel = (e: WheelEvent) => {
      if (introPlaying) return;
      if (document.documentElement.dataset.mobileMenuOpen === 'true') return;
      if (document.documentElement.getAttribute('data-parallax-lightbox-open') === 'true') return;
      e.preventDefault();

      let pixelY = e.deltaY;
      if (e.deltaMode === 1) pixelY *= 16;
      else if (e.deltaMode === 2) pixelY *= window.innerHeight;

      const isTrackpad = e.deltaMode === 0 && (Math.abs(e.deltaX) > 0 || Math.abs(e.deltaY) < 24);
      const viewportScale = Math.min(1, 1512 / window.innerWidth, 982 / window.innerHeight);
      const raw = pixelY * (frustumH / Math.max(1, window.innerHeight)) * viewportScale * -1; // invertScroll: true

      if (isTrackpad) {
        const applied = Math.max(-0.14, Math.min(0.14, raw * 0.21));
        scroll.target += applied;
        uniforms.uSpeedY.value = Math.max(-2, Math.min(2, uniforms.uSpeedY.value + applied * 1.4));
        scheduleSnap(240);
      } else {
        const steps = Math.max(1, Math.min(4, Math.round(Math.abs(raw) * 0.7)));
        wheelDrain += Math.sign(raw) * steps;
      }
    };

    // Touch drag + tap
    let touchStartX = 0;
    let touchStartY = 0;
    let touchLastY = 0;
    let touchMoved = 0;
    let touchTime = 0;
    let touchDragging = false;

    const onTouchStart = (e: TouchEvent) => {
      if (introPlaying || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchLastY = touchStartY;
      touchMoved = 0;
      touchTime = performance.now();
      touchDragging = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (introPlaying || e.touches.length !== 1) return;
      const cx = e.touches[0].clientX;
      const cy = e.touches[0].clientY;
      touchMoved = Math.max(touchMoved, Math.hypot(cx - touchStartX, cy - touchStartY));
      if (!touchDragging && touchMoved < 18) return;
      touchDragging = true;
      e.preventDefault();
      const dy = cy - touchLastY;
      touchLastY = cy;
      const viewportScale = Math.min(1, 1512 / window.innerWidth, 982 / window.innerHeight);
      const delta = Math.max(-0.2, Math.min(0.2, dy * (frustumH / Math.max(1, window.innerHeight)) * 3.2 * viewportScale * -1));
      scroll.target += delta;
      uniforms.uSpeedY.value = Math.max(-2, Math.min(2, uniforms.uSpeedY.value + delta * 1.2));
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (introPlaying) return;
      if (touchDragging) {
        touchDragging = false;
        snapScroll();
        return;
      }
      if (touchMoved <= 18 && performance.now() - touchTime <= 700 && e.changedTouches.length === 1) {
        const t = e.changedTouches[0];
        const picked = pickHoverAt(t.clientX, t.clientY);
        if (picked !== -1) {
          const centerInst = getCenterInstance(scroll.current);
          const pickedProj = ((picked % projectCount) + projectCount) % projectCount;
          const centerProj = ((centerInst % projectCount) + projectCount) % projectCount;
          if (picked === centerInst || pickedProj === centerProj) {
            const p = PROJECTS[centerProj];
            onSelectProjectRef.current(p.slug, p.title);
          } else {
            scrollToInstance(picked);
          }
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerInside = true;
      mouseNdc.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      mouseNdc.y = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
    };

    const onPointerLeave = () => {
      pointerInside = false;
      setHoveredInstance(-1);
    };

    const onClick = (e: MouseEvent) => {
      if (introPlaying) return;
      const picked = pickClickAt(e.clientX, e.clientY);
      if (picked === -1) return;
      const centerInst = getCenterInstance(scroll.current);
      const pickedProj = ((picked % projectCount) + projectCount) % projectCount;
      const centerProj = ((centerInst % projectCount) + projectCount) % projectCount;
      if (picked === centerInst || pickedProj === centerProj) {
        const p = PROJECTS[centerProj];
        soundManager.play('scroll', 100);
        onSelectProjectRef.current(p.slug, p.title);
      } else {
        scrollToInstance(picked);
      }
    };

    const onExternalScroll = (e: Event) => {
      if (introPlaying) return;
      const delta = (e as CustomEvent<{ delta: number }>).detail?.delta ?? 0;
      externalDragging = true;
      scroll.target += delta;
      uniforms.uSpeedY.value = Math.max(-2, Math.min(2, uniforms.uSpeedY.value + delta * 0.4));
    };

    const onExternalScrollEnd = () => {
      externalDragging = false;
      snapScroll();
    };

    const onExternalSelect = (e: Event) => {
      if (introPlaying) return;
      const targetProjIdx = (e as CustomEvent<{ projectIndex: number }>).detail?.projectIndex;
      if (typeof targetProjIdx !== 'number') return;
      // Find closest instance matching targetProjIdx
      let bestInst = -1;
      let bestAbs = Infinity;
      for (let i = 0; i < meshCount; i++) {
        if (((i % projectCount) + projectCount) % projectCount === targetProjIdx) {
          const d = Math.abs(wrappedDist(i, scroll.current));
          if (d < bestAbs) {
            bestAbs = d;
            bestInst = i;
          }
        }
      }
      if (bestInst !== -1) scrollToInstance(bestInst);
    };

    const onPushLoaderComplete = () => {
      introReadyRef.current = true;
      if (rafId === 0 && !disposed) {
        rafId = requestAnimationFrame(animate);
      }
      triggerIntroSpin();
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const a = w / Math.max(1, h);
      camera.left = (-frustumH * a) / 2;
      camera.right = (frustumH * a) / 2;
      camera.top = frustumH / 2;
      camera.bottom = -frustumH / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const nextCfg = getResponsiveParams();
      if (nextCfg.mobile !== cfg.mobile) {
        cfg = nextCfg;
        uniforms.uPageWidth.value = cfg.pageWidth;
        uniforms.uPageHeight.value = cfg.pageHeight;
        uniforms.uScrollCurve.value = cfg.scrollCurve;
        group.remove(instMesh);
        instMesh.geometry.dispose();
        instMesh = createInstancedMesh(cfg.pageWidth, cfg.pageHeight, coordsArr, aspectArr);
        group.add(instMesh);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('click', onClick);
    renderer.domElement.addEventListener('touchstart', onTouchStart, { passive: true });
    renderer.domElement.addEventListener('touchmove', onTouchMove, { passive: false });
    renderer.domElement.addEventListener('touchend', onTouchEnd);
    window.addEventListener('webgl-magazine:external-scroll', onExternalScroll);
    window.addEventListener('webgl-magazine:external-scroll-end', onExternalScrollEnd);
    window.addEventListener('webgl-magazine:select-project', onExternalSelect);
    window.addEventListener('push-loader:complete', onPushLoaderComplete);
    window.addEventListener('resize', onResize);

    // Emit initial resting state immediately
    onCenterChangeRef.current({
      instanceIndex: getCenterInstance(scroll.current),
      projectIndex: 0,
      projectProgress: 0,
      introPlaying
    });

    const clock = new THREE.Clock();

    const animate = () => {
      if (disposed) return;
      frameCounter += 1;
      if (playIntroSpin && !introReadyRef.current && frameCounter > 2) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(animate);

      uniforms.uTime.value = clock.getElapsedTime();

      if (!introPlaying && Math.abs(wheelDrain) >= 0.001) {
        const step = wheelDrain * 0.075;
        wheelDrain -= step;
        scroll.target += step;
        uniforms.uSpeedY.value = Math.max(-2, Math.min(2, uniforms.uSpeedY.value + step * 1.1));
        if (Math.abs(wheelDrain) < 0.001) {
          wheelDrain = 0;
          scheduleSnap(150);
        }
      }

      const lerpFactor = externalDragging ? 0.12 : 0.047;
      scroll.current += (scroll.target - scroll.current) * lerpFactor;
      if (!introPlaying && Math.abs(scroll.target - scroll.current) < 0.01) {
        scroll.current = scroll.target;
      }
      uniforms.uSpeedY.value *= externalDragging ? 0.72 : 0.829;

      uniforms.uScrollY.value = scroll.current;

      if (cfg.enableParallax) {
        smoothedMouse.lerp(mouseNdc, 0.05);
        group.rotation.y = smoothedMouse.x * 0.05;
      } else {
        group.rotation.y = 0;
      }

      camera.lookAt(lookTarget);

      // Hover picking every 3rd frame
      if (!introPlaying && !cfg.mobile && pointerInside && frameCounter % 3 === 0) {
        const picked = pickHoverAt(pointerX, pointerY);
        if (picked !== -1) {
          missFrames = 0;
          setHoveredInstance(picked);
        } else {
          missFrames += 1;
          if (missFrames >= 5) {
            setHoveredInstance(-1);
          }
        }
      }

      // Compute center instance & continuous project progress
      if (!introPlaying || uniforms.uSplitProgress.value > 0.01) {
        const centerInst = getCenterInstance(scroll.current);
        const projIdx = ((centerInst % projectCount) + projectCount) % projectCount;
        const dist = wrappedDist(centerInst, scroll.current);
        const continuousProgress = (((centerInst + dist) % projectCount) + projectCount) % projectCount;

        if (projIdx !== lastProjectIndex) {
          lastProjectIndex = projIdx;
          if (!introPlaying) {
            soundManager.play('scroll', 120);
          }
        }

        if (Math.abs(continuousProgress - lastReportedProgress) > 0.0005) {
          lastReportedProgress = continuousProgress;
          onCenterChangeRef.current({
            instanceIndex: centerInst,
            projectIndex: projIdx,
            projectProgress: continuousProgress,
            introPlaying
          });
        }
      }

      if (!playIntroSpin || introReadyRef.current || frameCounter <= 2) {
        renderer.render(scene, camera);
      }
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(atlasBuildRaf);
      window.clearTimeout(scene2FallbackTimer);
      if (snapTimer !== null) window.clearTimeout(snapTimer);
      hoverTweenIn?.kill();
      hoverTweenOut?.kill();
      introTl?.kill();
      if (introTickFn) {
        gsap.ticker.remove(introTickFn);
        introTickFn = null;
      }
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('click', onClick);
      renderer.domElement.removeEventListener('touchstart', onTouchStart);
      renderer.domElement.removeEventListener('touchmove', onTouchMove);
      renderer.domElement.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('webgl-magazine:external-scroll', onExternalScroll);
      window.removeEventListener('webgl-magazine:external-scroll-end', onExternalScrollEnd);
      window.removeEventListener('webgl-magazine:select-project', onExternalSelect);
      window.removeEventListener('push-loader:complete', onPushLoaderComplete);
      window.removeEventListener('resize', onResize);
      instMesh.geometry.dispose();
      material.dispose();
      (uniforms.uAtlas.value as THREE.Texture)?.dispose();
      atlasTexture.dispose();
      hoverTarget.dispose();
      clickTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [playIntroSpin]);

  return (
    <div
      ref={hostRef}
      data-custom-wheel="true"
      className="fixed inset-0 z-[3] h-[100dvh] w-full"
    />
  );
};
