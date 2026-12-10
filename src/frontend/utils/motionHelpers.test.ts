import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSkew,
  computeMarqueeSpeed,
  computeTabSlideDirection,
  computeHorizontalTravel,
  detectMotionCapabilities,
  computeHeroPortalTransform,
  computeStackingCardTransform,
  computeWebGLPixelRatio,
  computeHeroMouseTilt,
  computeChevronTunnelZ,
} from './motionHelpers';

test('clamps velocity-based image skew within safe degrees', () => {
  assert.equal(clampSkew(0, 2.4), 0);
  assert.equal(clampSkew(5000, 2.4), 2.4);
  assert.equal(clampSkew(-5000, 2.4), -2.4);
  assert.equal(clampSkew(Number.NaN, 2.4), 0);
});

test('computes velocity-reactive marquee speed boost', () => {
  assert.equal(computeMarqueeSpeed(1, 0), 1);
  assert.ok(computeMarqueeSpeed(1, 800) > 2);
  assert.equal(computeMarqueeSpeed(1, 100000, 4.5), 5.5);
});

test('computes tab slide direction based on tab index order', () => {
  assert.equal(computeTabSlideDirection(0, 2), 1);
  assert.equal(computeTabSlideDirection(3, 1), -1);
});

test('computes horizontal scroll travel without negative distance', () => {
  assert.equal(computeHorizontalTravel(2400, 1200), 1200);
  assert.equal(computeHorizontalTravel(900, 1200), 0);
});

test('detects device motion capabilities cleanly for reduced-motion, touch, and desktop', () => {
  assert.deepEqual(
    detectMotionCapabilities({
      finePointer: true,
      hoverCapable: true,
      hardwareConcurrency: 8,
      prefersReducedMotion: true,
    }),
    {
      enableSmoothScroll: false,
      enableHeavyEffects: false,
      enableCustomCursor: false,
      enableTouchRipple: false,
      enablePinnedDesktopScroll: false,
      enableTilt: false,
      shaderResolutionScale: 0.55,
    },
  );

  assert.deepEqual(
    detectMotionCapabilities({
      finePointer: false,
      hoverCapable: false,
      hardwareConcurrency: 4,
      prefersReducedMotion: false,
    }),
    {
      enableSmoothScroll: false,
      enableHeavyEffects: false,
      enableCustomCursor: false,
      enableTouchRipple: true,
      enablePinnedDesktopScroll: false,
      enableTilt: false,
      shaderResolutionScale: 0.55,
    },
  );

  assert.deepEqual(
    detectMotionCapabilities({
      finePointer: true,
      hoverCapable: true,
      hardwareConcurrency: 8,
      prefersReducedMotion: false,
    }),
    {
      enableSmoothScroll: true,
      enableHeavyEffects: true,
      enableCustomCursor: true,
      enableTouchRipple: false,
      enablePinnedDesktopScroll: true,
      enableTilt: true,
      shaderResolutionScale: 1,
    },
  );
});

test('computes hero portal zoom and stacking card cover transforms within bounds', () => {
  assert.deepEqual(computeHeroPortalTransform(0), { scale: 1, opacity: 1 });
  assert.deepEqual(computeHeroPortalTransform(1), { scale: 5.5, opacity: 0 });
  assert.deepEqual(computeStackingCardTransform(0, true), {
    scale: 1,
    rotateZ: 0,
    opacity: 1,
  });
  assert.deepEqual(computeStackingCardTransform(1, true), {
    scale: 0.935,
    rotateZ: -1.4,
    opacity: 0.65,
  });
});

test('computes WebGL 55% touch pixel ratio, 3D mouse tilt, and chevron z-depth formula', () => {
  assert.equal(computeWebGLPixelRatio(0.55, 2), 1.1);
  assert.equal(computeWebGLPixelRatio(1, 3), 2);
  assert.deepEqual(computeHeroMouseTilt(0, 0, 7), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(computeHeroMouseTilt(1, -1, 7), { rotateX: 7, rotateY: 7 });
  const c0 = computeChevronTunnelZ(0, 10, 0);
  assert.equal(c0.z, 0);
  assert.equal(c0.size, 0);
  const cMid = computeChevronTunnelZ(0, 10, 0.2);
  assert.equal(cMid.z, 0.6);
  assert.equal(cMid.size, Number(Math.pow(0.6, 2.2).toFixed(4)));
});
