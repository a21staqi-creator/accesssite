export function clampSkew(velocity: number, maxDeg = 2.4): number {
  if (!Number.isFinite(velocity)) return 0;
  const raw = velocity * 0.0022;
  return Math.max(-maxDeg, Math.min(maxDeg, Number(raw.toFixed(3))));
}

export function computeMarqueeSpeed(
  baseSpeed = 1,
  velocity = 0,
  maxBoost = 4.5,
): number {
  if (!Number.isFinite(velocity)) return baseSpeed;
  const boost = Math.min(maxBoost, Math.abs(velocity) * 0.0028);
  return Number((baseSpeed + boost).toFixed(3));
}

export function computeTabSlideDirection(
  prevIndex: number,
  nextIndex: number,
): 1 | -1 {
  return nextIndex >= prevIndex ? 1 : -1;
}

export function computeHorizontalTravel(
  trackWidth: number,
  viewportWidth: number,
): number {
  if (!Number.isFinite(trackWidth) || !Number.isFinite(viewportWidth)) return 0;
  return Math.max(0, Math.round(trackWidth - viewportWidth));
}

export interface MotionCapabilitiesInput {
  finePointer: boolean;
  hoverCapable: boolean;
  hardwareConcurrency: number;
  prefersReducedMotion: boolean;
}

export interface MotionCapabilities {
  enableSmoothScroll: boolean;
  enableHeavyEffects: boolean;
  enableCustomCursor: boolean;
  enableTouchRipple: boolean;
  enablePinnedDesktopScroll: boolean;
  enableTilt: boolean;
  shaderResolutionScale: number;
}

export function detectMotionCapabilities(
  input: MotionCapabilitiesInput,
): MotionCapabilities {
  const {
    finePointer,
    hoverCapable,
    hardwareConcurrency,
    prefersReducedMotion,
  } = input;

  if (prefersReducedMotion) {
    return {
      enableSmoothScroll: false,
      enableHeavyEffects: false,
      enableCustomCursor: false,
      enableTouchRipple: false,
      enablePinnedDesktopScroll: false,
      enableTilt: false,
      shaderResolutionScale: 0.55,
    };
  }

  const isDesktopPointer = finePointer && hoverCapable;
  const hasAdequateCpu = hardwareConcurrency > 4;

  return {
    enableSmoothScroll: isDesktopPointer,
    enableHeavyEffects: isDesktopPointer && hasAdequateCpu,
    enableCustomCursor: isDesktopPointer,
    enableTouchRipple: !isDesktopPointer,
    enablePinnedDesktopScroll: isDesktopPointer,
    enableTilt: isDesktopPointer,
    shaderResolutionScale: isDesktopPointer ? 1 : 0.55,
  };
}

export function computeWebGLPixelRatio(
  shaderResolutionScale: number,
  devicePixelRatio: number,
): number {
  const safeDpr =
    Number.isFinite(devicePixelRatio) && devicePixelRatio > 0
      ? Math.min(2, devicePixelRatio)
      : 1;
  const safeScale =
    Number.isFinite(shaderResolutionScale) && shaderResolutionScale > 0
      ? Math.min(1, Math.max(0.4, shaderResolutionScale))
      : 0.55;
  return Number((safeDpr * safeScale).toFixed(3));
}

export function computeHeroMouseTilt(
  normX: number,
  normY: number,
  maxDeg = 7,
): { rotateX: number; rotateY: number } {
  const clamp = (v: number) =>
    Math.max(-1, Math.min(1, Number.isFinite(v) ? v : 0));
  const nx = clamp(normX);
  const ny = clamp(normY);
  const rx = Number((-ny * maxDeg).toFixed(2));
  const ry = Number((nx * maxDeg).toFixed(2));
  return {
    rotateX: Object.is(rx, -0) ? 0 : rx,
    rotateY: Object.is(ry, -0) ? 0 : ry,
  };
}

export function computeChevronTunnelZ(
  index: number,
  count: number,
  progress: number,
): { z: number; size: number } {
  const safeCount = Math.max(1, count);
  const raw = index / safeCount + (Number.isFinite(progress) ? progress : 0) * 3;
  const z = raw - Math.floor(raw);
  const size = Math.pow(z, 2.2);
  return {
    z: Number(z.toFixed(4)),
    size: Number(size.toFixed(4)),
  };
}

export function computeHeroPortalTransform(progress: number): {
  scale: number;
  opacity: number;
} {
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const scale = Number((1 + p * 4.5).toFixed(3));
  const opacity = Number(Math.max(0, 1 - p * 1.35).toFixed(3));
  return { scale, opacity };
}

export function computeStackingCardTransform(
  coverProgress: number,
  allowTilt = true,
): {
  scale: number;
  rotateZ: number;
  opacity: number;
} {
  const p = Math.max(
    0,
    Math.min(1, Number.isFinite(coverProgress) ? coverProgress : 0),
  );
  return {
    scale: Number((1 - p * 0.065).toFixed(3)),
    rotateZ: allowTilt && p > 0 ? Number((-p * 1.4).toFixed(3)) : 0,
    opacity: Number((1 - p * 0.35).toFixed(3)),
  };
}
