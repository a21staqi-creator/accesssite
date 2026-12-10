import React, { useEffect, useRef, useState } from 'react';
import { computeWebGLPixelRatio } from '../../utils/motionHelpers';
import { useNavigationTransition } from '../../context/NavigationContext';

interface WebGLChevronTunnelProps {
  progressRef: React.MutableRefObject<number>;
  activeRef: React.MutableRefObject<boolean>;
}

const VERTEX_SHADER_SRC = `
  attribute vec2 aPosition;
  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_SRC = `
  precision highp float;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uProgress;
  uniform vec2 uMouse;
  uniform float uOpacity;

  float sdSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h);
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
    vec2 mouseShift = uMouse * 0.11;

    vec3 col = vec3(0.015, 0.018, 0.016);
    float centerGlow = exp(-length(uv - mouseShift) * 3.1);
    col += vec3(0.11, 0.22, 0.02) * centerGlow;

    const int RING_COUNT = 12;
    for (int i = 0; i < RING_COUNT; i++) {
      float fi = float(i);
      float z = fract(fi / 12.0 + uProgress * 3.0);
      float size = pow(z, 2.2);
      float invSize = 1.0 / max(size * 1.48, 0.002);

      vec2 parallax = mouseShift * (1.0 - z) * 0.9;
      vec2 p = (uv - parallax) * invSize;
      vec2 q = vec2(abs(p.x), p.y);

      float dOuter = sdSegment(q, vec2(0.0, 0.44), vec2(0.78, -0.38));
      float dInner = sdSegment(q, vec2(0.0, 0.22), vec2(0.62, -0.38));

      float depthFade = smoothstep(0.03, 0.20, z) * smoothstep(1.0, 0.84, z);
      float isLime = step(0.5, mod(fi, 2.0));

      float glowOuter = exp(-dOuter * 24.0);
      float coreOuter = exp(-dOuter * 92.0);
      float glowInner = exp(-dInner * 28.0);

      vec3 limeColor = vec3(0.639, 1.0, 0.0);
      vec3 silverColor = vec3(0.82, 0.86, 0.93);

      vec3 ringCol = mix(
        silverColor * (glowOuter * 0.72 + coreOuter * 0.55) + limeColor * (glowInner * 0.38),
        limeColor * (glowOuter * 0.95 + coreOuter * 0.50) + vec3(1.0) * (coreOuter * 0.28),
        isLime
      );

      col += ringCol * depthFade * (0.35 + 0.65 * z);
    }

    float vig = smoothstep(1.42, 0.24, length(uv));
    float noise = fract(sin(dot(gl_FragCoord.xy + uTime * 17.0, vec2(12.9898, 78.233))) * 43758.5453);
    col = col * vig + (noise - 0.5) * 0.028;

    gl_FragColor = vec4(col, clamp(uOpacity, 0.0, 1.0));
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function WebGLChevronTunnel({
  progressRef,
  activeRef,
}: WebGLChevronTunnelProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);
  const { capabilities, prefersReducedMotion } = useNavigationTransition();

  useEffect(() => {
    if (prefersReducedMotion) {
      setFallbackMode(true);
      return;
    }

    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setFallbackMode(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      setFallbackMode(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallbackMode(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      setFallbackMode(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const aPos = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uProgress = gl.getUniformLocation(program, 'uProgress');
    const uMouse = gl.getUniformLocation(program, 'uMouse');
    const uOpacity = gl.getUniformLocation(program, 'uOpacity');

    let isVisible = true;
    let rafId = 0;
    let mouseTargetX = 0;
    let mouseTargetY = 0;
    let mouseCurrX = 0;
    let mouseCurrY = 0;
    const startMs = performance.now();

    const syncSize = () => {
      if (!canvas || !wrap) return;
      const ratio = computeWebGLPixelRatio(
        capabilities.shaderResolutionScale,
        window.devicePixelRatio || 1,
      );
      const w = Math.max(240, Math.round(wrap.clientWidth * ratio));
      const h = Math.max(240, Math.round(wrap.clientHeight * ratio));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    syncSize();
    window.addEventListener('resize', syncSize);

    const onPointerMove = (e: MouseEvent) => {
      if (!capabilities.enableTilt) return;
      mouseTargetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseTargetY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    if (capabilities.enableTilt) {
      window.addEventListener('mousemove', onPointerMove, { passive: true });
    }

    const render = (now: number) => {
      rafId = 0;
      if (!isVisible) return;

      if (activeRef.current) {
        mouseCurrX += (mouseTargetX - mouseCurrX) * 0.08;
        mouseCurrY += (mouseTargetY - mouseCurrY) * 0.08;

        const elapsed = (now - startMs) * 0.001;
        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform1f(uTime, elapsed);
        gl.uniform1f(uProgress, progressRef.current);
        gl.uniform2f(uMouse, mouseCurrX, mouseCurrY);
        gl.uniform1f(uOpacity, 1.0);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      rafId = window.requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !rafId) {
          rafId = window.requestAnimationFrame(render);
        } else if (!isVisible && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 },
    );
    observer.observe(wrap);

    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', syncSize);
      window.removeEventListener('mousemove', onPointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [
    activeRef,
    capabilities.enableTilt,
    capabilities.shaderResolutionScale,
    prefersReducedMotion,
    progressRef,
  ]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    >
      {fallbackMode ? (
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(163,255,0,0.22) 0%, rgba(10,14,9,0.92) 48%, #050505 85%)',
          }}
        />
      ) : (
        <canvas ref={canvasRef} className="w-full h-full block" />
      )}
    </div>
  );
}
