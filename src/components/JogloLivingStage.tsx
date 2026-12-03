import React, { useEffect, useRef } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { Butterfly3D } from './Butterfly3D';
import { LivingAtmosphereOverlay } from './LivingAtmosphereOverlay';

interface JogloLivingStageProps {
  isOpened: boolean;
  replayToken: number;
  onOpeningComplete?: () => void;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

interface FlightConfig {
  startX: number;
  endX: number;
  ctrlX: number;
  startY: number;
  endY: number;
  ctrlY: number;
  duration: number;
  delay: number;
  baseScale: number;
}

const BUTTERFLY_PATHS: FlightConfig[] = [
  { startX: 48, endX: 25, ctrlX: 60, startY: 63, endY: 37, ctrlY: 48, duration: 9.2, delay: 1.9, baseScale: 1.0 },
  { startX: 52, endX: 74, ctrlX: 38, startY: 64, endY: 32, ctrlY: 49, duration: 10.5, delay: 2.5, baseScale: 0.85 },
  { startX: 32, endX: 68, ctrlX: 52, startY: 72, endY: 41, ctrlY: 52, duration: 11.4, delay: 3.1, baseScale: 0.78 },
  { startX: 66, endX: 33, ctrlX: 47, startY: 70, endY: 26, ctrlY: 44, duration: 12.2, delay: 3.7, baseScale: 0.72 },
];

function evalQuadBezier(p0: number, p1: number, p2: number, u: number): number {
  const inv = 1 - u;
  return inv * inv * p0 + 2 * inv * u * p1 + u * u * p2;
}

/**
 * GPU-Safe 4-Shot Virtual Cinema Camera Rig driving 12 standalone watercolor layers:
 * - Shot 1 (0.0s -> 2.1s): Low-angle tilted macro dolly parting static-blurred optical-DOF foliage + golden flare
 * - Shot 2 (2.1s -> 4.3s): Sweeping S-curve crane-up & multi-plane 3D parallax orbit unveiling bridge & butterflies
 * - Shot 3 (4.3s -> 6.4s): Grand symmetrical Royal Master Shot + retracting theatrical letterbox bars
 * - Shot 4 (4.0s+): Title card tracking reveal + interactive 60fps Steadycam 3D parallax gimbal
 */
export const JogloLivingStage: React.FC<JogloLivingStageProps> = ({
  isOpened,
  replayToken,
  onOpeningComplete,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const worldRigRef = useRef<HTMLDivElement | null>(null);
  const { assets } = WEDDING_CONFIG;

  const skyRef = useRef<HTMLDivElement | null>(null);
  const treesRef = useRef<HTMLImageElement | null>(null);
  const jogloWrapRef = useRef<HTMLDivElement | null>(null);
  const bridgeRef = useRef<HTMLImageElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const flareRef = useRef<HTMLDivElement | null>(null);

  const wayangLeftRef = useRef<HTMLImageElement | null>(null);
  const wayangRightRef = useRef<HTMLImageElement | null>(null);

  const bananaLeftRef = useRef<HTMLImageElement | null>(null);
  const bananaRightRef = useRef<HTMLImageElement | null>(null);

  const canopyTopLeftRef = useRef<HTMLImageElement | null>(null);
  const canopyTopRightRef = useRef<HTMLImageElement | null>(null);
  const canopyMidLeftRef = useRef<HTMLImageElement | null>(null);
  const canopyMidRightRef = useRef<HTMLImageElement | null>(null);
  const goldLeftRef = useRef<HTMLImageElement | null>(null);
  const goldRightRef = useRef<HTMLImageElement | null>(null);

  const floralBouquetRef = useRef<HTMLImageElement | null>(null);
  const accentLeftRef = useRef<HTMLImageElement | null>(null);
  const accentRightRef = useRef<HTMLImageElement | null>(null);

  const curtainLeftRef = useRef<HTMLImageElement | null>(null);
  const curtainRightRef = useRef<HTMLImageElement | null>(null);
  const curtainBottomRef = useRef<HTMLImageElement | null>(null);

  const filmCreditRef = useRef<HTMLDivElement | null>(null);

  const butterflyRefs = useRef<Array<HTMLDivElement | null>>([]);

  const isOpenedRef = useRef(isOpened);
  const onCompleteRef = useRef(onOpeningComplete);
  const triggerRef = useRef<{ startMs: number | null; notified: boolean }>({
    startMs: null,
    notified: false,
  });

  useEffect(() => {
    onCompleteRef.current = onOpeningComplete;
  }, [onOpeningComplete]);

  useEffect(() => {
    const prev = isOpenedRef.current;
    isOpenedRef.current = isOpened;
    if (isOpened && (!prev || replayToken > 0)) {
      triggerRef.current = { startMs: performance.now(), notified: false };
    }
  }, [isOpened, replayToken]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const pointer = { tx: 0, ty: 0, cx: 0, cy: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointer.tx = Math.max(-1, Math.min(1, nx));
      pointer.ty = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;
    let scrollSmooth = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const t = now * 0.001;

      pointer.cx += (pointer.tx - pointer.cx) * 0.055;
      pointer.cy += (pointer.ty - pointer.cy) * 0.055;
      const scrollRatio = clamp01(window.scrollY / Math.max(window.innerHeight, 1));
      scrollSmooth += (scrollRatio - scrollSmooth) * 0.12;

      let animSec = 0;
      if (isOpenedRef.current) {
        if (triggerRef.current.startMs !== null) {
          animSec = (now - triggerRef.current.startMs) / 1000;
          if (animSec >= 4.0 && !triggerRef.current.notified) {
            triggerRef.current.notified = true;
            onCompleteRef.current?.();
          }
        } else {
          animSec = 14;
        }
      }

      // -------------------------------------------------------------
      // VIRTUAL CINEMA CAMERA TRAJECTORY (Piecewise Smoothstep)
      // -------------------------------------------------------------
      let camZoom = 1.62;
      let camYaw = -6.0;
      let camPitch = 5.5;
      let camRoll = -2.2;
      let camShiftY = 44;

      if (isOpenedRef.current) {
        const s1 = smoothstep(0.0, 2.1, animSec);
        const s2 = smoothstep(2.1, 4.3, animSec);
        const s3 = smoothstep(4.3, 6.4, animSec);

        camZoom = lerp(1.62, 1.34, s1);
        camZoom = lerp(camZoom, 1.1, s2);
        camZoom = lerp(camZoom, 1.0, s3) + Math.sin(t * 0.35) * 0.006;

        camYaw = lerp(-6.0, 4.4, smoothstep(1.0, 3.6, animSec));
        camYaw = lerp(camYaw, 0, smoothstep(3.6, 5.8, animSec));

        camPitch = lerp(5.5, -2.4, smoothstep(1.1, 3.8, animSec));
        camPitch = lerp(camPitch, 0, smoothstep(3.8, 5.9, animSec));

        camRoll = lerp(-2.2, 1.1, smoothstep(0.9, 3.6, animSec));
        camRoll = lerp(camRoll, 0, smoothstep(3.6, 5.7, animSec));

        camShiftY = lerp(44, -14, smoothstep(0.9, 3.9, animSec));
        camShiftY = lerp(camShiftY, 0, smoothstep(3.9, 6.0, animSec));
      }

      // Live bidirectional scroll-linked parallax on the Hero 3D camera
      camZoom += scrollSmooth * 0.14;
      camShiftY -= scrollSmooth * 26;
      camPitch -= scrollSmooth * 2.2;

      const px = pointer.cx;
      const py = pointer.cy;
      const totalYaw = camYaw + px * 3.2;
      const totalPitch = camPitch - py * 2.2;


      // Opening Film Credit ("A ROYAL HERITAGE FILM", 0.35s -> 2.5s)
      if (filmCreditRef.current) {
        const creditIn = smoothstep(0.35, 1.0, animSec);
        const creditOut = 1 - smoothstep(1.9, 2.55, animSec);
        filmCreditRef.current.style.opacity = isOpenedRef.current
          ? (creditIn * creditOut).toFixed(3)
          : '0';
      }

      // Plane 0: Far Batik Sky
      if (skyRef.current) {
        const skyX = totalYaw * -1.2;
        const skyY = camShiftY * 0.15 + totalPitch * 0.9;
        skyRef.current.style.transform = `translate3d(${skyX.toFixed(2)}px, ${skyY.toFixed(
          2
        )}px, 0) scale(${(1.12 - (1 - clamp01(animSec / 6)) * 0.04).toFixed(4)})`;
      }

      // Plane 1: Misty Heritage Treeline
      if (treesRef.current) {
        const treeX = totalYaw * -2.4;
        const treeY = camShiftY * 0.35 + totalPitch * 1.4;
        const treeScale = lerp(1.0, 1.24, clamp01((camZoom - 1) / 0.62));
        treesRef.current.style.transform = `translate3d(${treeX.toFixed(2)}px, ${treeY.toFixed(
          2
        )}px, 0) scale(${treeScale.toFixed(4)})`;
      }

      // Plane 2: Standalone Javanese Joglo Pavilion (subtle cinema roll on Joglo during dolly)
      if (jogloWrapRef.current) {
        const jX = totalYaw * -3.8;
        const jY = camShiftY * 0.55 + totalPitch * 2.1;
        const jScale = lerp(1.0, 1.42, clamp01((camZoom - 1) / 0.62));
        jogloWrapRef.current.style.transform = `translate3d(${jX.toFixed(2)}px, ${jY.toFixed(
          2
        )}px, 0) rotate(${(camRoll * 0.55).toFixed(2)}deg) scale(${jScale.toFixed(4)})`;
      }

      if (glowRef.current) {
        const pulse = 0.62 + 0.25 * Math.sin(t * 2.0);
        const masterP = isOpenedRef.current ? smoothstep(0.5, 4.2, animSec) : 0;
        glowRef.current.style.opacity = (0.35 + masterP * 0.45 * pulse).toFixed(3);
      }

      // Gentle Golden Anamorphic Horizon Streak across Joglo Doorway (0.9s -> 3.3s)
      if (flareRef.current) {
        const flareIn = smoothstep(0.9, 1.65, animSec);
        const flareOut = 1 - smoothstep(2.3, 3.3, animSec);
        const flareAlpha = isOpenedRef.current ? flareIn * flareOut * 0.72 : 0;
        flareRef.current.style.opacity = flareAlpha.toFixed(3);
        flareRef.current.style.transform = `translate3d(${(-40 + flareIn * 80).toFixed(
          1
        )}px, 0, 0) scaleX(${(0.75 + flareIn * 0.45).toFixed(2)})`;
      }

      // Plane 3: Standalone Wooden Bridge & Lotus Pond (stronger Z parallax + camera roll)
      if (bridgeRef.current) {
        const bX = totalYaw * -5.2;
        const bY = camShiftY * 0.85 + totalPitch * 2.8;
        const bScale = lerp(1.0, 1.56, clamp01((camZoom - 1) / 0.62));
        bridgeRef.current.style.transform = `translate3d(${bX.toFixed(2)}px, ${bY.toFixed(
          2
        )}px, 0) rotate(${(camRoll * 0.75).toFixed(2)}deg) scale(${bScale.toFixed(4)})`;
      }

      // Plane 4: Wayang Kulit Emergence (2.7s -> 4.3s)
      const wayangP = isOpenedRef.current ? easeOutCubic((animSec - 2.6) / 1.6) : 0;
      if (wayangLeftRef.current) {
        wayangLeftRef.current.style.opacity = (wayangP * 0.94).toFixed(3);
        wayangLeftRef.current.style.transform = `translate3d(${(
          -40 +
          wayangP * 40 +
          totalYaw * -5.4
        ).toFixed(1)}px, ${(Math.sin(t * 1.0) * 2.5 + totalPitch * 2.6).toFixed(
          1
        )}px, 0) rotate(${(Math.sin(t * 0.9) * 1.4).toFixed(2)}deg)`;
      }
      if (wayangRightRef.current) {
        wayangRightRef.current.style.opacity = (wayangP * 0.94).toFixed(3);
        wayangRightRef.current.style.transform = `scaleX(-1) translate3d(${(
          -40 +
          wayangP * 40 -
          totalYaw * -5.4
        ).toFixed(1)}px, ${(Math.cos(t * 0.95) * 2.5 + totalPitch * 2.6).toFixed(
          1
        )}px, 0) rotate(${(Math.cos(t * 0.85) * 1.4).toFixed(2)}deg)`;
      }

      // Plane 5: Swaying Banana Palms, Burgundy Canopies & Gold Garlands
      const swayA = Math.sin(t * 1.25) * 2.2;
      const swayB = Math.cos(t * 1.08) * 2.0;

      const bananaP = isOpenedRef.current ? easeOutCubic((animSec - 1.4) / 2.2) : 0;
      if (bananaLeftRef.current) {
        bananaLeftRef.current.style.opacity = bananaP.toFixed(3);
        bananaLeftRef.current.style.transform = `translate3d(${(
          -40 +
          bananaP * 40 +
          totalYaw * -6.2
        ).toFixed(1)}px, ${(totalPitch * 3.2).toFixed(1)}px, 0) rotate(${(-7 + swayA).toFixed(
          2
        )}deg)`;
      }
      if (bananaRightRef.current) {
        bananaRightRef.current.style.opacity = bananaP.toFixed(3);
        bananaRightRef.current.style.transform = `scaleX(-1) translate3d(${(
          -40 +
          bananaP * 40 -
          totalYaw * -6.2
        ).toFixed(1)}px, ${(totalPitch * 3.2).toFixed(1)}px, 0) rotate(${(-7 + swayB).toFixed(
          2
        )}deg)`;
      }

      const canopyP = isOpenedRef.current ? easeOutCubic((animSec - 1.9) / 2.2) : 0;
      if (canopyTopLeftRef.current) {
        canopyTopLeftRef.current.style.opacity = canopyP.toFixed(3);
        canopyTopLeftRef.current.style.transform = `translate3d(${(
          -24 +
          canopyP * 24 +
          totalYaw * -7.0
        ).toFixed(1)}px, ${(-28 + canopyP * 28 + totalPitch * 3.6).toFixed(1)}px, 0) rotate(${(
          -12 +
          swayA * 0.7
        ).toFixed(2)}deg)`;
      }
      if (canopyTopRightRef.current) {
        canopyTopRightRef.current.style.opacity = canopyP.toFixed(3);
        canopyTopRightRef.current.style.transform = `scaleX(-1) translate3d(${(
          -24 +
          canopyP * 24 -
          totalYaw * -7.0
        ).toFixed(1)}px, ${(-28 + canopyP * 28 + totalPitch * 3.6).toFixed(1)}px, 0) rotate(${(
          -12 +
          swayB * 0.7
        ).toFixed(2)}deg)`;
      }
      if (canopyMidLeftRef.current) {
        canopyMidLeftRef.current.style.opacity = (canopyP * 0.94).toFixed(3);
        canopyMidLeftRef.current.style.transform = `translate3d(${(
          -34 +
          canopyP * 34 +
          totalYaw * -7.5
        ).toFixed(1)}px, ${(totalPitch * 3.8).toFixed(1)}px, 0) rotate(${(15 + swayB * 0.8).toFixed(
          2
        )}deg)`;
      }
      if (canopyMidRightRef.current) {
        canopyMidRightRef.current.style.opacity = (canopyP * 0.94).toFixed(3);
        canopyMidRightRef.current.style.transform = `scaleX(-1) translate3d(${(
          -34 +
          canopyP * 34 -
          totalYaw * -7.5
        ).toFixed(1)}px, ${(totalPitch * 3.8).toFixed(1)}px, 0) rotate(${(15 + swayA * 0.8).toFixed(
          2
        )}deg)`;
      }

      if (goldLeftRef.current) {
        goldLeftRef.current.style.opacity = (canopyP * 0.92).toFixed(3);
        goldLeftRef.current.style.transform = `translate3d(${(totalYaw * -6.0).toFixed(
          1
        )}px, ${((-1 + canopyP) * 20 + totalPitch * 3.0).toFixed(1)}px, 0) rotate(${(
          swayA * 1.1
        ).toFixed(2)}deg)`;
      }
      if (goldRightRef.current) {
        goldRightRef.current.style.opacity = (canopyP * 0.92).toFixed(3);
        goldRightRef.current.style.transform = `scaleX(-1) translate3d(${(
          -totalYaw * -6.0
        ).toFixed(1)}px, ${((-1 + canopyP) * 20 + totalPitch * 3.0).toFixed(
          1
        )}px, 0) rotate(${(swayB * 1.1).toFixed(2)}deg)`;
      }

      // Plane 6: Foreground Floral Garden & Corner Accents (1.8s -> 4.2s)
      const floralP = isOpenedRef.current ? easeOutCubic((animSec - 1.75) / 2.25) : 0;
      if (floralBouquetRef.current) {
        floralBouquetRef.current.style.opacity = floralP.toFixed(3);
        floralBouquetRef.current.style.transform = `translate3d(${(totalYaw * -9.5).toFixed(
          1
        )}px, ${((1 - floralP) * 95 + totalPitch * 4.5 + Math.sin(t * 1.05) * 1.8).toFixed(
          1
        )}px, 0) scale(${(1.04 + swayA * 0.003).toFixed(4)})`;
      }
      if (accentLeftRef.current) {
        accentLeftRef.current.style.opacity = floralP.toFixed(3);
        accentLeftRef.current.style.transform = `translate3d(${(
          -25 +
          floralP * 25 +
          totalYaw * -8.5
        ).toFixed(1)}px, ${((1 - floralP) * 45 + totalPitch * 4.0).toFixed(
          1
        )}px, 0) rotate(${(-6 + swayB).toFixed(2)}deg)`;
      }
      if (accentRightRef.current) {
        accentRightRef.current.style.opacity = floralP.toFixed(3);
        accentRightRef.current.style.transform = `scaleX(-1) translate3d(${(
          -25 +
          floralP * 25 -
          totalYaw * -8.5
        ).toFixed(1)}px, ${((1 - floralP) * 45 + totalPitch * 4.0).toFixed(
          1
        )}px, 0) rotate(${(-6 + swayA).toFixed(2)}deg)`;
      }

      // Plane 7: Opening Curtain Foliage (static CSS blur-[5px] so GPU allocates once, zero white flash!)
      const curtainP = isOpenedRef.current ? smoothstep(0.0, 2.2, animSec) : 0;
      const curtainAlpha = Math.max(0, 1 - easeOutCubic((animSec - 0.55) / 1.55));

      if (curtainLeftRef.current) {
        curtainLeftRef.current.style.opacity = isOpenedRef.current ? curtainAlpha.toFixed(3) : '1';
        curtainLeftRef.current.style.transform = `translate3d(${(
          -curtainP * 120 +
          totalYaw * -9
        ).toFixed(1)}%, ${(-curtainP * 22 + totalPitch * 3).toFixed(1)}%, 0) rotate(${(
          -10 -
          curtainP * 18
        ).toFixed(2)}deg) scale(${(1.38 + curtainP * 0.7).toFixed(3)})`;
      }
      if (curtainRightRef.current) {
        curtainRightRef.current.style.opacity = isOpenedRef.current ? curtainAlpha.toFixed(3) : '1';
        curtainRightRef.current.style.transform = `scaleX(-1) translate3d(${(
          -curtainP * 120 -
          totalYaw * -9
        ).toFixed(1)}%, ${(-curtainP * 18 + totalPitch * 3).toFixed(1)}%, 0) rotate(${(
          -8 -
          curtainP * 18
        ).toFixed(2)}deg) scale(${(1.38 + curtainP * 0.7).toFixed(3)})`;
      }
      if (curtainBottomRef.current) {
        curtainBottomRef.current.style.opacity = isOpenedRef.current ? curtainAlpha.toFixed(3) : '1';
        curtainBottomRef.current.style.transform = `translate3d(${(totalYaw * -8).toFixed(
          1
        )}px, ${(curtainP * 120 + totalPitch * 3).toFixed(1)}%, 0) scale(${(
          1.42 +
          curtainP * 0.65
        ).toFixed(3)})`;
      }

      // Plane 8: Curved Bezier Flight Paths for Real-Watercolor 3D Butterflies
      BUTTERFLY_PATHS.forEach((path, i) => {
        const el = butterflyRefs.current[i];
        if (!el) return;
        if (!isOpenedRef.current || animSec < path.delay) {
          el.style.opacity = '0';
          return;
        }
        const elapsed = animSec - path.delay;
        const u = (elapsed % path.duration) / path.duration;
        const nextU = Math.min(1, u + 0.02);

        const x = evalQuadBezier(path.startX, path.ctrlX, path.endX, u);
        const y = evalQuadBezier(path.startY, path.ctrlY, path.endY, u);
        const nx = evalQuadBezier(path.startX, path.ctrlX, path.endX, nextU);
        const ny = evalQuadBezier(path.startY, path.ctrlY, path.endY, nextU);

        const headingDeg = (Math.atan2(ny - y, nx - x) * 180) / Math.PI + 90;
        const fadeEdge = Math.min(1, u * 6) * Math.min(1, (1 - u) * 5);
        const depthScale = path.baseScale * (0.86 + 0.24 * Math.sin(u * Math.PI));

        el.style.opacity = (fadeEdge * 0.95).toFixed(3);
        el.style.left = `${(x + px * -(1.2 + i * 0.3)).toFixed(2)}%`;
        el.style.top = `${(y - py * 0.8).toFixed(2)}%`;
        el.style.transform = `translate(-50%, -50%) rotate(${headingDeg.toFixed(
          1
        )}deg) scale(${depthScale.toFixed(3)})`;
      });
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="absolute inset-0 overflow-hidden bg-[#f5ede0] select-none"
      aria-hidden="true"
    >
      {/* Static Parent Stage Wrapper (No GPU transform/clipping on parent!) */}
      <div ref={worldRigRef} className="absolute inset-0">
        {/* PLANE 0: Standalone Batik Kawung Cloudy Sky */}
        <div ref={skyRef} className="absolute inset-0 will-change-transform">
          <img
            src={assets.skyBatik}
            alt=""
            className="h-full w-full object-cover object-top"
          />
          <div
            className="pointer-events-none absolute -top-20 left-1/4 w-[140%] h-72 mix-blend-soft-light"
            style={{
              background:
                'linear-gradient(105deg, rgba(255,245,214,0) 20%, rgba(255,238,186,0.58) 48%, rgba(255,245,214,0) 78%)',
              animation: 'sunbeamDrift 9s ease-in-out infinite',
            }}
          />
        </div>

        {/* PLANE 1: Distant Misty Heritage Treeline */}
        <img
          ref={treesRef}
          src={assets.mistyTrees}
          alt=""
          className="pointer-events-none absolute inset-x-[-2%] top-[34%] w-[104%] max-w-none h-auto opacity-75 will-change-transform"
        />

        {/* PLANE 3: Standalone Wooden Bridge & Serene Lotus Pond */}
        <img
          ref={bridgeRef}
          src={assets.bridgePond}
          alt=""
          className="pointer-events-none absolute inset-x-[2%] bottom-[5%] w-[96%] max-w-none h-auto z-[5] will-change-transform drop-shadow-[0_10px_24px_rgba(32,12,8,0.2)]"
        />

        {/* PLANE 2: Standalone Glowing Javanese Joglo Pavilion */}
        <div
          ref={jogloWrapRef}
          className="pointer-events-none absolute inset-x-[8%] bottom-[22%] z-[4] flex justify-center will-change-transform"
        >
          <div className="relative w-full max-w-[440px]">
            {/* Warm Sanctuary Uplight Behind Open Doorway */}
            <div
              ref={glowRef}
              className="pointer-events-none absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 224, 140, 0.55) 0%, rgba(255, 195, 95, 0.18) 48%, rgba(255, 180, 80, 0) 76%)',
              }}
            />
            <img
              src={assets.jogloPavilion}
              alt=""
              className="relative w-full h-auto drop-shadow-[0_12px_26px_rgba(40,14,8,0.28)]"
            />
            {/* Anamorphic Golden Lens Flare Streak */}
            <div
              ref={flareRef}
              className="pointer-events-none absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 w-[120%] h-4 opacity-0"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255,244,205,0.75) 0%, rgba(224,195,135,0.35) 35%, rgba(224,195,135,0) 72%)',
              }}
            />
          </div>
        </div>

        {/* PLANE 4: Standalone Watercolor Javanese Wayang Kulit Figures */}
        <img
          ref={wayangLeftRef}
          src={assets.wayangKulit}
          alt=""
          className="pointer-events-none absolute left-[2%] top-[47%] w-20 sm:w-24 h-auto z-[6] opacity-0 will-change-transform drop-shadow-[0_8px_16px_rgba(42,14,6,0.25)]"
        />
        <img
          ref={wayangRightRef}
          src={assets.wayangKulit}
          alt=""
          className="pointer-events-none absolute right-[2%] top-[47%] w-20 sm:w-24 h-auto z-[6] opacity-0 will-change-transform drop-shadow-[0_8px_16px_rgba(42,14,6,0.25)]"
        />

        {/* PLANE 5: Grounded Flanking Banana Palms + Burgundy Canopies + Gold Leaves */}
        <img
          ref={bananaLeftRef}
          src={assets.bananaPalm}
          alt=""
          className="pointer-events-none absolute -left-16 bottom-[7%] w-52 sm:w-60 h-auto z-[8] opacity-0 will-change-transform drop-shadow-[0_10px_18px_rgba(30,8,10,0.2)]"
        />
        <img
          ref={bananaRightRef}
          src={assets.bananaPalm}
          alt=""
          className="pointer-events-none absolute -right-16 bottom-[7%] w-52 sm:w-60 h-auto z-[8] opacity-0 will-change-transform drop-shadow-[0_10px_18px_rgba(30,8,10,0.2)]"
        />

        <img
          ref={canopyTopLeftRef}
          src={assets.canopyBurgundy}
          alt=""
          className="pointer-events-none absolute -left-14 -top-6 w-40 sm:w-44 h-auto z-[12] opacity-0 will-change-transform drop-shadow-[0_8px_16px_rgba(48,4,10,0.24)]"
        />
        <img
          ref={canopyTopRightRef}
          src={assets.canopyBurgundy}
          alt=""
          className="pointer-events-none absolute -right-14 -top-6 w-40 sm:w-44 h-auto z-[12] opacity-0 will-change-transform drop-shadow-[0_8px_16px_rgba(48,4,10,0.24)]"
        />
        <img
          ref={canopyMidLeftRef}
          src={assets.canopyBurgundy}
          alt=""
          className="pointer-events-none absolute -left-12 top-[35%] w-36 sm:w-40 h-auto z-[10] opacity-0 will-change-transform drop-shadow-[0_8px_16px_rgba(48,4,10,0.22)]"
        />
        <img
          ref={canopyMidRightRef}
          src={assets.canopyBurgundy}
          alt=""
          className="pointer-events-none absolute -right-12 top-[35%] w-36 sm:w-40 h-auto z-[10] opacity-0 will-change-transform drop-shadow-[0_8px_16px_rgba(48,4,10,0.22)]"
        />

        <img
          ref={goldLeftRef}
          src={assets.goldLeaves}
          alt=""
          className="pointer-events-none absolute left-[4%] top-[15%] w-14 sm:w-16 h-auto z-[11] opacity-0 will-change-transform"
          style={{ transformOrigin: '20% 0%' }}
        />
        <img
          ref={goldRightRef}
          src={assets.goldLeaves}
          alt=""
          className="pointer-events-none absolute right-[4%] top-[15%] w-14 sm:w-16 h-auto z-[11] opacity-0 will-change-transform"
          style={{ transformOrigin: '20% 0%' }}
        />

        {/* PLANE 6: Foreground Blooming Floral Bouquet & Corner Accents */}
        <img
          ref={accentLeftRef}
          src={assets.flowerAccent}
          alt=""
          className="pointer-events-none absolute -left-4 bottom-[12%] w-36 sm:w-40 h-auto z-[15] opacity-0 will-change-transform drop-shadow-[0_8px_16px_rgba(40,4,8,0.25)]"
        />
        <img
          ref={accentRightRef}
          src={assets.flowerAccent}
          alt=""
          className="pointer-events-none absolute -right-4 bottom-[12%] w-36 sm:w-40 h-auto z-[15] opacity-0 will-change-transform drop-shadow-[0_8px_16px_rgba(40,4,8,0.25)]"
        />
        <img
          ref={floralBouquetRef}
          src={assets.floralBouquet}
          alt=""
          className="pointer-events-none absolute inset-x-[-2%] bottom-[1%] w-[104%] max-w-none h-auto z-[16] opacity-0 will-change-transform drop-shadow-[0_-6px_20px_rgba(40,4,8,0.28)]"
        />

        {/* PLANE 8: Real-Watercolor 3D Flapping Butterflies + Sun-Motes */}
        <div className="pointer-events-none absolute inset-0 z-[20]">
          {BUTTERFLY_PATHS.map((_, idx) => (
            <div
              key={idx}
              ref={(el) => {
                butterflyRefs.current[idx] = el;
              }}
              className="absolute opacity-0 will-change-transform"
            >
              <Butterfly3D size={36} flapSpeedMs={235 + idx * 24} />
            </div>
          ))}
        </div>

        <LivingAtmosphereOverlay moteCount={24} className="absolute inset-0 z-[20] pointer-events-none" />
      </div>

      {/* PLANE 7: Optical-DOF Blurred Opening Curtain Foliage (Outside worldRig, static blur) */}
      <img
        ref={curtainLeftRef}
        src={assets.bananaPalm}
        alt=""
        className="pointer-events-none absolute -left-12 top-[6%] w-[82%] h-auto z-[30] blur-[5px] will-change-transform drop-shadow-2xl"
      />
      <img
        ref={curtainRightRef}
        src={assets.bananaPalm}
        alt=""
        className="pointer-events-none absolute -right-12 top-[13%] w-[82%] h-auto z-[30] blur-[5px] will-change-transform drop-shadow-2xl"
      />
      <img
        ref={curtainBottomRef}
        src={assets.floralBouquet}
        alt=""
        className="pointer-events-none absolute left-[-14%] bottom-[-4%] w-[128%] max-w-none h-auto z-[30] blur-[5px] will-change-transform drop-shadow-2xl"
      />

      {/* Subtle Cinema Vignette */}
      <div className="pointer-events-none absolute inset-0 z-[32] cinema-vignette" />

      {/* Opening Film Credit ("A ROYAL HERITAGE FILM", 0.35s -> 2.55s) */}
      <div
        ref={filmCreditRef}
        className="pointer-events-none absolute inset-x-0 bottom-20 z-[36] text-center opacity-0"
      >
        <p className="inline-block rounded-full bg-[#240307]/65 border border-[#D7BB83]/45 px-5 py-1.5 backdrop-blur-sm font-display text-[11px] sm:text-xs font-semibold tracking-[0.38em] uppercase text-[#FFF3D8] shadow-lg">
          A Royal Heritage Film
        </p>
      </div>

    </div>
  );
};
