"use client";

import React, { useEffect, useRef, memo } from "react";
import { useTheme } from "@/components/ThemeProvider";

/**
 * An animated WebGL aurora/nebula background for dark mode.
 * Uses a plasma-based fragment shader with flowing gradients of
 * teal, cyan, indigo, and magenta — perfect for glassmorphism overlays.
 */
const DarkMeshBackground = memo(function DarkMeshBackground() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDark = theme === "dark";

  const vsSource = `
    attribute vec4 aVertexPosition;
    void main() {
      gl_Position = aVertexPosition;
    }
  `;

  // Aurora / nebula fragment shader
  const fsSource = `
    precision highp float;
    uniform vec2 iResolution;
    uniform float iTime;

    // Simplex-like hash
    vec3 hash33(vec3 p3) {
      p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
      p3 += dot(p3, p3.yxz + 33.33);
      return fract((p3.xxy + p3.yxx) * p3.zyx);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = dot(hash33(vec3(i, 0.0)).xy, vec2(1.0));
      float b = dot(hash33(vec3(i + vec2(1.0, 0.0), 0.0)).xy, vec2(1.0));
      float c = dot(hash33(vec3(i + vec2(0.0, 1.0), 0.0)).xy, vec2(1.0));
      float d = dot(hash33(vec3(i + vec2(1.0, 1.0), 0.0)).xy, vec2(1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 5; i++) {
        v += a * noise(p);
        p *= 2.0;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / iResolution.xy;
      float t = iTime * 0.06;

      // Multi-octave warped coordinates for richer organic movement
      vec2 q = vec2(
        fbm(uv * 2.5 + vec2(0.0, t * 0.6)),
        fbm(uv * 2.5 + vec2(5.2, t * 0.4))
      );

      vec2 r = vec2(
        fbm(uv * 3.5 + q * 3.5 + vec2(1.7, t * 0.25)),
        fbm(uv * 3.5 + q * 3.5 + vec2(8.3, t * 0.35))
      );

      // Second warp layer for more depth
      vec2 s = vec2(
        fbm(uv * 2.0 + r * 2.0 + vec2(3.1, t * 0.2)),
        fbm(uv * 2.0 + r * 2.0 + vec2(6.7, t * 0.15))
      );

      float f = fbm(uv * 1.8 + s * 1.2);

      // Richer color palette: midnight + aurora + nebula tones
      vec3 deepSpace  = vec3(0.024, 0.035, 0.094);     // Deep midnight blue-black
      vec3 navy       = vec3(0.04, 0.06, 0.16);         // Dark navy
      vec3 indigo     = vec3(0.18, 0.10, 0.45);          // Deep indigo
      vec3 violet     = vec3(0.35, 0.15, 0.55);          // Rich violet
      vec3 cyan       = vec3(0.08, 0.55, 0.72);          // Vibrant cyan
      vec3 teal       = vec3(0.0, 0.45, 0.50);           // Deep teal
      vec3 rose       = vec3(0.50, 0.08, 0.35);          // Dark rose
      vec3 electric   = vec3(0.25, 0.40, 1.0);           // Electric blue

      // Build layered aurora/nebula color
      vec3 col = deepSpace;
      col = mix(col, navy,     smoothstep(0.0, 0.4, f) * 0.6);
      col = mix(col, indigo,   smoothstep(0.15, 0.65, f) * 0.35);
      col = mix(col, violet,   smoothstep(0.3, 0.8, q.x) * 0.2);
      col = mix(col, teal,     smoothstep(0.25, 0.75, q.y) * 0.25);
      col = mix(col, cyan,     smoothstep(0.4, 0.9, r.x) * 0.18);
      col = mix(col, electric, smoothstep(0.5, 0.95, s.x) * 0.12);
      col = mix(col, rose,     smoothstep(0.55, 1.0, r.y) * 0.1);

      // Soft radial glow from center-left (simulates ambient light source)
      vec2 glowCenter = vec2(0.3, 0.6);
      float glowDist = length(uv - glowCenter);
      vec3 glowColor = mix(vec3(0.15, 0.12, 0.40), vec3(0.05, 0.30, 0.50), uv.y);
      col += glowColor * smoothstep(0.8, 0.0, glowDist) * 0.12;

      // Deeper vignette for cinematic feel
      float vig = 1.0 - 0.45 * pow(length((uv - 0.5) * 1.5), 1.5);
      col *= vig;

      // Controlled brightness — keep it dark and premium
      col *= 0.65;

      // Slight contrast boost
      col = pow(col, vec3(0.95));

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  useEffect(() => {
    if (!isDark) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return;

    // Compile shaders
    function loadShader(type: number, source: string) {
      const shader = gl!.createShader(type);
      if (!shader) return null;
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        console.error("Shader compile error:", gl!.getShaderInfoLog(shader));
        gl!.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = loadShader(gl.VERTEX_SHADER, vsSource);
    const fs = loadShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Shader link error:", gl.getProgramInfoLog(program));
      return;
    }

    // Full-screen quad
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "aVertexPosition");
    const resLoc = gl.getUniformLocation(program, "iResolution");
    const timeLoc = gl.getUniformLocation(program, "iTime");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    window.addEventListener("resize", resize);
    resize();

    const start = performance.now();
    let raf: number;

    const render = () => {
      const t = (performance.now() - start) / 1000;
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, t);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.enableVertexAttribArray(posLoc);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, [isDark]);

  if (!isDark) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
});

export default DarkMeshBackground;
