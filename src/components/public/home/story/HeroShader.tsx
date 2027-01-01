"use client";

import { useEffect, useRef } from "react";

/*
 * The homepage hero's background: a glass-rod refraction shader over a soft
 * blue light that drifts after the pointer (10 Dec 2026).
 *
 * Ported from a react-three-fiber component the owner supplied, to plain
 * WebGL: the shader is one full-screen quad, and three.js plus the fiber
 * renderer would have added about 150 KB to the homepage for it. The fragment
 * shader adapts the supplied lighting for the landing page:
 *
 *   1. The green it was tinted with (#bbffcc) is the Markyos blue, the
 *      `--accent` oklch(0.485 0.291 264.1), and the teal inside its gradient
 *      is the `--accent-edge` blue.
 *   2. Its original dark base sets the zero point for the blue tint
 *      on the white canvas.
 *   3. The rim's hue swept the whole wheel with distance, green included;
 *      it now swings a little either side of the blue.
 *   4. The light's core peaks at 0.62 of the blue, not 0.9: at full strength
 *      the hero's grey second line sat on bright blue and was hard to read.
 *   5. Unused code (a texture sampler, fresnel, specular) is gone, and
 *      `smoothstep(e, e, x)`, which GLSL leaves undefined, is written out.
 *
 * Colours are linear-light values, as three.js passes a THREE.Color: the
 * shader works in linear and lifts the result by 1/1.222 at the end.
 *
 * It pauses off screen and in a hidden tab, draws one still frame under
 * reduced motion, and fades in only once a frame has drawn, so a browser
 * without WebGL keeps the CSS glow underneath it.
 */

/* --accent, oklch(0.485 0.291 264.1), in linear sRGB. */
const BLUE: [number, number, number] = [0.0, 0.0333, 1.0];
/* --accent-edge, oklch(0.6 0.24 264), in linear sRGB, clipped to 1. */
const EDGE: [number, number, number] = [0.0308, 0.1599, 1.0];
/* --canvas, oklch(0.141 0.004 285.8): the sRGB channels raised to 1.222, so
   that the shader's final lift lands exactly on the page colour. */
const BASE: [number, number, number] = [0.0166, 0.0166, 0.0184];

const VERTEX = `
attribute vec2 a_position;
varying vec2 vUv;
void main() {
  vUv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

varying vec2 vUv;
uniform float u_time;
uniform vec3 u_resolution;
uniform vec4 u_mouse;
uniform vec3 u_color;
uniform vec3 u_edge;
uniform vec3 u_base;

const float CIRCLE_SCALE = 1.0;
const float PI = 3.141528;
const float refractIndex = 0.3;

vec3 hsv(float h, float s, float v) {
  return ((clamp(abs(fract(h + vec3(0.0, 0.666, 0.333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0) - 1.0) * s + 1.0) * v;
}
vec3 rgb2hsv(vec3 c) {
  vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  float e = 1.0e-10;
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}

float lambertTerm(vec3 normal, vec3 lightPos) {
  return max(dot(normal, lightPos), 0.05);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 globalPos(vec2 pos) {
  vec2 mover = u_mouse.xy * 0.25;
  return pos - mover + hash12(gl_FragCoord.xy + u_time * 0.1) * 0.0125;
}

float circle(vec2 pos, float lo, float hi) {
  return smoothstep(lo, hi, length(globalPos(pos)));
}

vec3 gradient(float d) {
  float a = smoothstep(0.0, 1.0, d);
  vec3 colA = mix(u_base, u_edge * 0.55, d);
  vec3 colB = mix(u_color * 0.06, u_color * 0.62, a);
  return mix(colA, colB, d);
}

vec3 coloredRim(vec2 pos, float lamVal) {
  float rimRadius = 0.035 * CIRCLE_SCALE + lamVal * 0.05 * CIRCLE_SCALE;
  float innerRadius = 0.03 * CIRCLE_SCALE + lamVal * 0.025 * CIRCLE_SCALE;
  float dist = length(globalPos(pos));
  float rimMask = smoothstep(innerRadius, rimRadius, dist) * (1.0 - smoothstep(rimRadius, rimRadius + 0.05, dist));
  vec3 hsvColor = rgb2hsv(u_color);
  float hue = hsvColor.x + sin(dist * 12.0) * 0.05;
  return hsv(hue, hsvColor.y, 1.0) * rimMask;
}

float sdfCircle(vec2 pos, float r) {
  return length(globalPos(pos)) - r;
}
vec2 sdfNormal(vec2 pos, float r) {
  vec2 e = vec2(1.0 / u_resolution.x, 1.0 / u_resolution.y) * 1.5;
  float dx = sdfCircle(pos + vec2(e.x, 0.0), r) - sdfCircle(pos - vec2(e.x, 0.0), r);
  float dy = sdfCircle(pos + vec2(0.0, e.y), r) - sdfCircle(pos - vec2(0.0, e.y), r);
  return normalize(vec2(dx, dy));
}
vec3 shadeAt(vec2 pos, float lamVal) {
  float dLocal = 1.0 - circle(pos, 0.05 * CIRCLE_SCALE, 0.3 * CIRCLE_SCALE + lamVal * 0.025 * CIRCLE_SCALE);
  return gradient(dLocal);
}
vec3 refractSDFColor(vec2 pos, float lamVal) {
  float r = 0.175 * CIRCLE_SCALE + lamVal * 0.6125 * CIRCLE_SCALE;
  vec2 n2 = normalize(sdfNormal(pos, r));
  vec2 px = 1.0 / u_resolution.xy;
  vec3 cR = shadeAt(pos + n2 * px * 2.0, lamVal);
  vec3 cG = shadeAt(pos, lamVal);
  vec3 cB = shadeAt(pos - n2 * px * 2.0, lamVal);
  return vec3(cR.r, cG.g, cB.b);
}

void main() {
  vec2 fragCoord = vUv * u_resolution.xy;
  vec2 p = (fragCoord / u_resolution.xy - 0.5) * vec2(u_resolution.x / u_resolution.y, 1.0) * 2.0;

  float angle = PI / 4.0;
  vec2 rotatedP = vec2(p.x * cos(angle) - p.y * sin(angle), p.x * sin(angle) + p.y * cos(angle));

  vec3 rd = vec3(0.0, 0.0, -1.0);
  float rod_x = fract(rotatedP.x * 2.0) * 2.0 - 1.0;
  float rod_z = sqrt(1.0 - rod_x * rod_x);
  vec3 n = vec3(rod_x, 0.0, -rod_z);

  vec3 refracted_ray = mix(n, rd, refractIndex);
  float z_dist = 0.8 / (refracted_ray.z - 0.8);
  vec3 pos = vec3(p, 0.0) + z_dist * refracted_ray;
  vec2 subPos = vec2(pos.xy * pos.z);

  vec3 lpos = normalize(vec3(0.0, 0.0, -1.0));
  float lam = pow(lambertTerm(n, lpos), 2.0);

  float d = 1.0 - circle(subPos, 0.05 * CIRCLE_SCALE, 0.3 * CIRCLE_SCALE + lam * 0.0125 * CIRCLE_SCALE);
  vec3 color = gradient(d);
  color += coloredRim(subPos, lam) * 0.65;

  float g = 1.0 - abs(n.z);
  g = g * 0.8 / (g * 0.8 - g + 1.0);
  float glass = 1.0 - ((1.0 - 0.3 * g) - g * hash12(gl_FragCoord.xy + d));
  color = mix(color, refractSDFColor(subPos, lam), 0.65);
  color += lam * color * 0.05 * d;
  color += color * glass * d * 0.05;
  color = clamp(color, 0.0, 1.0);
  color = pow(color, vec3(1.0 / 1.222));

  // Preserve the refracted bands on white and cap the tint under the copy.
  float light = clamp(color.b - 0.04, 0.0, 1.0);
  gl_FragColor = vec4(mix(vec3(1.0), vec3(0.76, 0.85, 1.0), light), 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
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

export function HeroShader({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    if (!vs || !fs) return;
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    /* One triangle that covers the viewport. */
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uTime = u("u_time");
    const uRes = u("u_resolution");
    const uMouse = u("u_mouse");
    gl.uniform3fv(u("u_color"), BLUE);
    gl.uniform3fv(u("u_edge"), EDGE);
    gl.uniform3fv(u("u_base"), BASE);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const start = performance.now();
    let frame = 0;
    let visible = true;
    let width = 1;
    let height = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      /* Capped at 1.5: the shader is per pixel, and the grain it draws hides
         the difference above that. */
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (now: number) => {
      mouse.x += (target.x - mouse.x) * 0.025;
      mouse.y += (target.y - mouse.y) * 0.025;
      gl.uniform1f(uTime, ((now - start) / 1000) * 0.5);
      gl.uniform3f(uRes, width, height, 1);
      gl.uniform4f(uMouse, mouse.x, mouse.y, 0, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (canvas.dataset.ready !== "true") canvas.dataset.ready = "true";
    };

    const loop = (now: number) => {
      draw(now);
      frame = visible && !document.hidden && !still.matches ? requestAnimationFrame(loop) : 0;
    };
    const run = () => {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const onMove = (event: MouseEvent) => {
      target.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const sizer = new ResizeObserver(() => {
      resize();
      run();
    });
    sizer.observe(canvas);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      run();
    });
    watcher.observe(canvas);
    document.addEventListener("visibilitychange", run);
    still.addEventListener("change", run);
    window.addEventListener("mousemove", onMove, { passive: true });

    resize();
    run();

    return () => {
      cancelAnimationFrame(frame);
      sizer.disconnect();
      watcher.disconnect();
      document.removeEventListener("visibilitychange", run);
      still.removeEventListener("change", run);
      window.removeEventListener("mousemove", onMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
