import { useEffect, useRef, useState } from "react";
import { useMode } from "../mode";

/**
 * Visible Field — a slow, seamless WebGL loop behind the introduction hero.
 *
 * Four horizontal ribbons echo the four bands of VisibleMark (widest on top,
 * narrowing toward the bottom, dipping at the centre). Crisp hairline contours
 * sit on their edges; the pointer acts as a soft aperture that bends and
 * lights the ribbons. Motion closes on a 24 s loop built only from integer
 * multiples of the phase; it can be paused, freezes off-screen, renders one
 * still frame for reduced motion and falls back silently when WebGL fails.
 */

const LOOP_SECONDS = 24;
const STATIC_PHASE = 1.15;
const TAU = Math.PI * 2;
const MAX_DPR = 2;

const VERTEX_SHADER = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform vec2 uRes;
uniform float uPhase;
uniform vec2 uPointer;
uniform vec3 uCanvas;
uniform vec3 uInk;
uniform vec3 uAccent;
uniform float uDark;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  // Soft pointer aperture; drifts gently on its own so the loop never looks idle.
  vec2 ptr = (uPointer - 0.5) * vec2(aspect, 1.0);
  ptr += vec2(0.09 * sin(uPhase), 0.045 * cos(uPhase));
  vec2 dp = p - ptr;
  float lens = exp(-(dp.x * dp.x * 0.9 + dp.y * dp.y * 1.8) * 3.8);

  float inkField = 0.0;
  float accentField = 0.0;
  float hairlines = 0.0;

  // A slow light sweep travels across the ribbons once per loop.
  float sweepX = aspect * 0.42 * sin(uPhase - 0.6);
  float sweepDx = (p.x - sweepX) / 0.26;
  float sweep = exp(-sweepDx * sweepDx);

  // Four VisibleMark-inspired ribbons: widest on top, tapering downward.
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float baseY = 0.30 - fi * 0.155;
    float halfW = 0.086 - fi * 0.015;
    float dip = 0.082 * (1.0 - fi * 0.12);

    float wave1 = 0.046 * sin(0.85 * p.x + uPhase + fi * 1.35);
    float wave2 = 0.021 * sin(1.65 * p.x - uPhase * 2.0 + fi * 0.85 + 0.6);
    float wave3 = 0.011 * sin(2.70 * p.x + uPhase * 3.0 - fi * 1.10 + 1.4);

    float center = baseY + wave1 + wave2 + wave3;
    center -= dip * exp(-(p.x * p.x) / 0.55);

    // Ribbons lean toward the pointer near its horizontal position.
    float dx = p.x - ptr.x;
    float nearX = exp(-(dx * dx) / 0.42);
    center += (ptr.y - center) * 0.20 * nearX * (0.45 + 0.55 * lens);

    float w = halfW * (1.0 + 0.16 * sin(uPhase * 2.0 + fi * 1.9 + p.x * 1.4));
    w *= 1.0 + 0.18 * lens * nearX;

    float dy = p.y - center;
    float s = dy / (w * 1.9);
    float soft = exp(-s * s);
    float c = dy / (w * 0.62);
    float core = exp(-c * c);
    float sheen = 0.62 + 0.38 * sin(p.x * 1.35 + uPhase * 2.0 + fi * 1.7);

    float edgeFade = smoothstep(-aspect * 0.5, -aspect * 0.5 + 0.26, p.x)
      * smoothstep(aspect * 0.5, aspect * 0.5 - 0.26, p.x);
    float band = (soft * 0.62 + core * 0.38) * sheen * edgeFade;

    inkField += band * (0.95 - fi * 0.10);

    float glint = (core * (0.12 + 0.72 * lens) + soft * 0.35 * sweep)
      * (0.55 + 0.45 * sin(p.x * 1.70 - uPhase + fi * 2.2));
    accentField += glint * edgeFade * (0.72 + fi * 0.12) * (0.42 + 0.58 * sheen);
    accentField += core * sweep * edgeFade * 0.22 * (0.8 + 0.2 * lens);

    // Crisp 1px-ish contour lines along each ribbon edge (pixel-sized in y)
    // plus a faint inner contour for depth.
    float px = 1.0 / uRes.y;
    float edgeDist = abs(abs(dy) - w * 0.96);
    float line = 1.0 - smoothstep(0.0, px * 1.9, edgeDist);
    float innerDist = abs(abs(dy) - w * 0.48);
    float innerLine = 1.0 - smoothstep(0.0, px * 1.3, innerDist);
    hairlines += (line + innerLine * 0.38) * edgeFade
      * (0.32 + 0.68 * lens) * (0.82 - fi * 0.06);
  }

  accentField += lens * 0.18;

  float vfade = smoothstep(0.0, 0.17, uv.y) * smoothstep(1.0, 0.80, uv.y);
  // Keep the left-hand headline calmer; let the field breathe toward the right.
  float side = mix(0.70, 1.0, smoothstep(0.16, 0.78, uv.x));

  float sideShade = mix(0.76, 1.0, smoothstep(0.12, 0.74, uv.x));
  vec3 col = uCanvas;
  vec3 veil = mix(uInk, uAccent, 0.26);
  col = mix(col, veil, clamp(inkField * vfade * sideShade * mix(0.17, 0.24, uDark), 0.0, 0.62));
  col = mix(col, uAccent, clamp(accentField * vfade * side * mix(0.34, 0.52, uDark), 0.0, 0.65));
  col = mix(col, mix(uInk, uAccent, 0.38), clamp(hairlines * vfade * side * mix(0.26, 0.34, uDark), 0.0, 0.48));

  // 24-step film grain doubles as dither against banding; wraps with the loop.
  float stepIndex = floor(uPhase / 6.28318530718 * 24.0);
  float grain = hash21(frag + vec2(stepIndex * 17.31, stepIndex * 9.73)) - 0.5;
  col += grain * mix(0.014, 0.010, uDark);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

type Rgb = [number, number, number];

interface Palette {
  canvas: Rgb;
  ink: Rgb;
  accent: Rgb;
}

interface GlState {
  gl: WebGLRenderingContext;
  program: WebGLProgram;
  buffer: WebGLBuffer;
  uRes: WebGLUniformLocation | null;
  uPhase: WebGLUniformLocation | null;
  uPointer: WebGLUniformLocation | null;
  uCanvas: WebGLUniformLocation | null;
  uInk: WebGLUniformLocation | null;
  uAccent: WebGLUniformLocation | null;
  uDark: WebGLUniformLocation | null;
}

type FieldStatus = "running" | "paused" | "static" | "unavailable";

const TOKENS = {
  canvas: "--vis-color-bg-canvas",
  ink: "--vis-color-fg-primary",
  accent: "--vis-color-accent-default",
} as const;

function parseColor(raw: string): Rgb | null {
  const value = raw.trim();
  const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    const digits =
      hex[1].length === 3
        ? hex[1]
            .split("")
            .map((char) => char + char)
            .join("")
        : hex[1];
    return [
      parseInt(digits.slice(0, 2), 16) / 255,
      parseInt(digits.slice(2, 4), 16) / 255,
      parseInt(digits.slice(4, 6), 16) / 255,
    ];
  }
  const rgb = value.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (rgb) {
    return [Number(rgb[1]) / 255, Number(rgb[2]) / 255, Number(rgb[3]) / 255];
  }
  return null;
}

function readPalette(element: HTMLElement): Palette | null {
  const style = getComputedStyle(element);
  const canvas = parseColor(style.getPropertyValue(TOKENS.canvas));
  const ink = parseColor(style.getPropertyValue(TOKENS.ink));
  const accent = parseColor(style.getPropertyValue(TOKENS.accent));
  if (!canvas || !ink || !accent) return null;
  return { canvas, ink, accent };
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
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

function createGl(canvas: HTMLCanvasElement): GlState | null {
  let gl: WebGLRenderingContext | null = null;
  try {
    gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false,
    });
  } catch {
    gl = null;
  }
  if (!gl) return null;

  const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    if (program) gl.deleteProgram(program);
    return null;
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const buffer = gl.createBuffer();
  if (!buffer) {
    gl.deleteProgram(program);
    return null;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );
  const position = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  return {
    gl,
    program,
    buffer,
    uRes: gl.getUniformLocation(program, "uRes"),
    uPhase: gl.getUniformLocation(program, "uPhase"),
    uPointer: gl.getUniformLocation(program, "uPointer"),
    uCanvas: gl.getUniformLocation(program, "uCanvas"),
    uInk: gl.getUniformLocation(program, "uInk"),
    uAccent: gl.getUniformLocation(program, "uAccent"),
    uDark: gl.getUniformLocation(program, "uDark"),
  };
}

export interface HeroFieldProps {
  pauseLabel: string;
  playLabel: string;
}

export function HeroField({ pauseLabel, playLabel }: HeroFieldProps) {
  const mode = useMode();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [ready, setReady] = useState(false);

  const controlsRef = useRef<{ sync: () => void; redraw: () => void } | null>(null);
  const pausedRef = useRef(false);
  const reducedRef = useRef(false);
  const modeRef = useRef(mode);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (connection?.saveData) setPaused(true);
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
    controlsRef.current?.sync();
  }, [paused]);

  useEffect(() => {
    reducedRef.current = reduced;
    controlsRef.current?.sync();
  }, [reduced]);

  useEffect(() => {
    modeRef.current = mode;
    const frame = requestAnimationFrame(() => controlsRef.current?.redraw());
    return () => cancelAnimationFrame(frame);
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let destroyed = false;
    let glState: GlState | null = null;
    let raf = 0;
    let lastTime = 0;
    let hasDrawn = false;
    let phase = STATIC_PHASE;
    let palette: Palette | null = null;
    let paletteMode: string | null = null;
    const pointer = { x: 0.5, y: 0.46 };
    const target = { x: 0.5, y: 0.46 };
    let visible = true;

    const shouldAnimate = () =>
      visible &&
      !document.hidden &&
      !pausedRef.current &&
      !reducedRef.current &&
      !destroyed &&
      Boolean(glState);

    const draw = () => {
      if (!glState || destroyed) return;
      const width = canvas.width;
      const height = canvas.height;
      if (width < 2 || height < 2) return;
      const { gl, program } = glState;

      if (!palette || paletteMode !== modeRef.current) {
        palette = readPalette(canvas);
        paletteMode = modeRef.current;
      }
      if (!palette) {
        setUnavailable(true);
        return;
      }

      gl.viewport(0, 0, width, height);
      gl.useProgram(program);
      gl.uniform2f(glState.uRes, width, height);
      gl.uniform1f(glState.uPhase, phase);
      gl.uniform2f(glState.uPointer, pointer.x, pointer.y);
      gl.uniform3fv(glState.uCanvas, palette.canvas);
      gl.uniform3fv(glState.uInk, palette.ink);
      gl.uniform3fv(glState.uAccent, palette.accent);
      gl.uniform1f(glState.uDark, modeRef.current === "dark" ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!hasDrawn) {
        hasDrawn = true;
        setReady(true);
      }
    };

    const stopLoop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const frame = (time: number) => {
      raf = 0;
      if (destroyed || !shouldAnimate()) return;
      if (lastTime === 0) lastTime = time;
      const dt = Math.min(Math.max((time - lastTime) / 1000, 0), 0.1);
      lastTime = time;
      phase = (phase + (dt * TAU) / LOOP_SECONDS) % TAU;
      const ease = 1 - Math.exp(-dt * 3.6);
      pointer.x += (target.x - pointer.x) * ease;
      pointer.y += (target.y - pointer.y) * ease;
      draw();
      raf = requestAnimationFrame(frame);
    };

    const sync = () => {
      if (destroyed || !glState) return;
      if (shouldAnimate()) {
        if (!raf) {
          lastTime = 0;
          raf = requestAnimationFrame(frame);
        }
        return;
      }
      stopLoop();
      if (!visible || document.hidden) return;
      if (reducedRef.current) {
        phase = STATIC_PHASE;
        pointer.x = 0.5;
        pointer.y = 0.46;
        draw();
      } else if (pausedRef.current) {
        draw();
      }
    };

    const resize = () => {
      if (!canvas || destroyed) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      if (!shouldAnimate()) {
        if (reducedRef.current) {
          phase = STATIC_PHASE;
          pointer.x = 0.5;
          pointer.y = 0.46;
        }
        draw();
      }
    };

    const initGl = () => {
      glState = createGl(canvas);
      if (!glState) {
        setUnavailable(true);
        return false;
      }
      setUnavailable(false);
      resize();
      return true;
    };

    if (!initGl()) return;

    controlsRef.current = { sync, redraw: draw };

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      target.x = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
      target.y = Math.min(
        Math.max(1 - (event.clientY - rect.top) / rect.height, 0),
        1
      );
    };
    const onPointerLeave = () => {
      target.x = 0.5;
      target.y = 0.46;
    };
    const host = (canvas.closest(".docs-hero") ?? canvas.parentElement ?? canvas) as HTMLElement;
    host.addEventListener("pointermove", onPointer, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave, { passive: true });

    const onVisibility = () => sync();
    document.addEventListener("visibilitychange", onVisibility);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            if (destroyed) return;
            resize();
            sync();
          })
        : null;
    resizeObserver?.observe(canvas);

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              visible = entries[0]?.isIntersecting ?? true;
              sync();
            },
            { rootMargin: "80px" }
          )
        : null;
    intersectionObserver?.observe(canvas);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      stopLoop();
      glState = null;
      setReady(false);
    };
    const onContextRestored = () => {
      if (destroyed) return;
      if (initGl()) setUnavailable(false);
      sync();
    };
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    pointer.x = target.x;
    pointer.y = target.y;
    sync();

    return () => {
      destroyed = true;
      stopLoop();
      controlsRef.current = null;
      host.removeEventListener("pointermove", onPointer);
      host.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      if (glState) {
        const { gl, program, buffer } = glState;
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
      }
      glState = null;
    };
  }, []);

  const status: FieldStatus = unavailable
    ? "unavailable"
    : reduced
      ? "static"
      : paused
        ? "paused"
        : "running";

  return (
    <div
      className="docs-hero__field"
      data-hero-field={status}
      data-ready={ready ? "true" : undefined}
    >
      <canvas ref={canvasRef} aria-hidden="true" />
      {status === "running" || status === "paused" ? (
        <button
          type="button"
          className="docs-hero__motion-toggle"
          aria-label={paused ? playLabel : pauseLabel}
          onClick={() => setPaused((value) => !value)}
        >
          <span
            className="docs-hero__motion-icon"
            data-paused={paused ? "true" : undefined}
            aria-hidden="true"
          />
        </button>
      ) : null}
    </div>
  );
}
