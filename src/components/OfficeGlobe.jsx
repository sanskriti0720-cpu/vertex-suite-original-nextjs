"use client";

/* ── OfficeGlobe ─────────────────────────────────────────────────
   Half-globe rising from the bottom edge — grey land dots straight
   on the white page, no card behind it. Green is used only as the
   accent: HQ pin, route arcs and their travelling pulses.

   Interactions
   · Drag (mouse or touch) to spin — inertia carries it, then the
     auto-rotation eases back in.
   · Rendering pauses while off-screen (IntersectionObserver), then
     resumes automatically when the globe comes back into view.

   Perf: one rAF loop, one 2D context, devicePixelRatio-aware
   resize via ResizeObserver, no per-frame allocation. Reduced-motion
   systems keep a slower spin while decorative pulses stay subdued. */

import React, { useEffect, useRef } from "react";
import { LAND_DOTS, toVec3 } from "../data/globeDots";

const GREEN = "#9DEBC8";
const DEEP_MINT = "#10b981";

/* HQ + arc destinations (lat, lng). */
const HQ = { name: "Bhilai · HQ", lat: 21.21, lng: 81.38 };
const ROUTES = [
  { lat: 25.2, lng: 55.27 },   // Dubai
  { lat: 1.35, lng: 103.82 },  // Singapore
  { lat: 51.5, lng: -0.12 },   // London
  { lat: 40.71, lng: -74.0 },  // New York
  { lat: 35.68, lng: 139.69 }, // Tokyo
  { lat: -33.87, lng: 151.21 },// Sydney
];

const AUTO_SPEED = 0.24;      // rad/s baseline spin
const DRAG_SENS = 0.005;      // rad per px dragged
const PITCH_LIMIT = 0.55;     // rad, max tilt from dragging
const BASE_PITCH = -0.38;     // resting tilt — keeps HQ on the visible half
const ARC_SEGMENTS = 42;

/* Spherical interpolation with a lift, so arcs bow above the surface. */
function arcPoint(a, b, t, lift) {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  const so = Math.sin(omega) || 1e-6;
  const f0 = Math.sin((1 - t) * omega) / so;
  const f1 = Math.sin(t * omega) / so;
  const r = 1 + lift * Math.sin(Math.PI * t);
  return [
    (a[0] * f0 + b[0] * f1) * r,
    (a[1] * f0 + b[1] * f1) * r,
    (a[2] * f0 + b[2] * f1) * r,
  ];
}

export default function OfficeGlobe({ className = "" }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;

    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* Precompute arcs once — each destination gets its own pulse offset. */
    const hqVec = toVec3(HQ.lat, HQ.lng);
    const arcs = ROUTES.map((city, index) => {
      const end = toVec3(city.lat, city.lng);
      const dot = hqVec[0] * end[0] + hqVec[1] * end[1] + hqVec[2] * end[2];
      const lift = 0.06 + 0.1 * (Math.acos(Math.min(1, Math.max(-1, dot))) / Math.PI);
      const pts = [];
      for (let i = 0; i <= ARC_SEGMENTS; i++) {
        pts.push(arcPoint(hqVec, end, i / ARC_SEGMENTS, lift));
      }
      return {
        pts,
        end,
        offset: index / ROUTES.length,
        speed: 0.14 + (index % 3) * 0.03,
        side: index % 2 === 0 ? 1 : -1,
      };
    });

    /* Mutable render state. */
    let yaw = ((HQ.lng - 90) * Math.PI) / 180; // start with India facing front
    let pitch = BASE_PITCH;
    let yawVel = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = true;
    let raf = 0;
    let last = performance.now();

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      if (!width || !height) return false; // hidden / not laid out yet
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      return true;
    };

    /* Rotate a world vector by yaw (Y axis) then pitch (X axis). */
    const project = (v, out) => {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const x = v[0] * cy + v[2] * sy;
      const z0 = -v[0] * sy + v[2] * cy;
      out[0] = x;
      out[1] = v[1] * cp - z0 * sp;
      out[2] = v[1] * sp + z0 * cp; // depth: +z faces the viewer
    };

    const p = [0, 0, 0];
    const q = [0, 0, 0];

    const draw = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!dragging) {
        /* Inertia decays toward the baseline auto-spin. */
        yawVel += (AUTO_SPEED - yawVel) * Math.min(1, dt * 1.4);
        yaw += yawVel * dt;
        pitch += (BASE_PITCH - pitch) * Math.min(1, dt * 0.8);
      }

      /* Sphere centre sits just below the bottom edge, so only the
         top half shows — like a sunrise. */
      const cx = width / 2;
      const cy = height * 1.04;
      const R = Math.min(width * 0.48, height * 1.02);
      const t = now / 1000;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      /* Barely-there grey disc + rim so the sphere reads on white. */
      const disc = ctx.createRadialGradient(
        cx - R * 0.25, cy - R * 0.4, R * 0.15, cx, cy, R
      );
      disc.addColorStop(0, "rgba(255,255,255,0.96)");
      disc.addColorStop(0.55, "rgba(235,253,244,0.72)");
      disc.addColorStop(1, "rgba(210,246,228,0.42)");
      ctx.fillStyle = disc;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(179,232,208,0.42)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      /* Land dots — grey; back hemisphere ghosted, front on top. */
      const dotR = Math.max(0.9, R * 0.0082);
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < LAND_DOTS.length; i++) {
          const d = LAND_DOTS[i];
          project(d, p);
          const front = p[2] > 0;
          if ((pass === 0) === front) continue;

          const sx = cx + p[0] * R;
          const sy = cy - p[1] * R;
          if (sy > height + 4) continue; // below the clip — skip

          /* Home region keeps a soft green tint so India still reads. */
          const home = d[3] > 6 && d[3] < 36 && d[4] > 67 && d[4] < 98;

          if (!front) {
            ctx.fillStyle = "rgba(188,238,216,0.15)";
          } else {
            const a = 0.18 + p[2] * 0.32;
            ctx.fillStyle = home
              ? `rgba(16,185,129,${Math.min(0.58, a + 0.12)})`
              : `rgba(122,174,151,${a})`;
          }
          ctx.beginPath();
          ctx.arc(sx, sy, front ? dotR : dotR * 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      /* Arcs + travelling pulses — green accent over the grey globe. */
      if (false) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (const arc of arcs) {
        project(hqVec, p);
        const startX = Math.max(10, Math.min(width - 10, cx + p[0] * R));
        const startY = Math.max(18, Math.min(height - 10, cy - p[1] * R));
        project(arc.end, p);
        const endX = Math.max(6, Math.min(width - 6, cx + p[0] * R));
        const endY = Math.max(10, Math.min(height - 8, cy - p[1] * R));
        const dx = endX - startX;
        const dy = endY - startY;
        const distance = Math.max(1, Math.hypot(dx, dy));
        const controlX = Math.max(
          18,
          Math.min(
            width - 18,
            startX + dx * 0.52 + arc.side * Math.min(46, distance * 0.12)
          )
        );
        const controlY = Math.max(
          18,
          startY + dy * 0.52 - Math.min(92, Math.max(26, distance * 0.2))
        );

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(controlX, controlY, endX, endY);
        ctx.strokeStyle = "rgba(16,185,87,0.62)";
        ctx.lineWidth = 1.55;
        ctx.stroke();

        ctx.beginPath();
        let open = false;
        for (let i = 0; i < arc.pts.length; i++) {
          project(arc.pts[i], p);
          const sy = cy - p[1] * R;
          const sx = cx + p[0] * R;
          if (open) ctx.lineTo(sx, sy);
          else { ctx.moveTo(sx, sy); open = true; }
        }
        ctx.strokeStyle = "rgba(16,185,87,0)";
        ctx.lineWidth = 0;
        ctx.stroke();

        /* Pulse dot riding the arc. */
        const tt = reduceMotion ? 0.5 : (t * arc.speed + arc.offset) % 1;
        const omt = 1 - tt;
        const pulseX = omt * omt * startX + 2 * omt * tt * controlX + tt * tt * endX;
        const pulseY = omt * omt * startY + 2 * omt * tt * controlY + tt * tt * endY;
        const screenGlow = ctx.createRadialGradient(pulseX, pulseY, 0, pulseX, pulseY, 7);
        screenGlow.addColorStop(0, "rgba(16,185,87,0.55)");
        screenGlow.addColorStop(1, "rgba(16,185,87,0)");
        ctx.fillStyle = screenGlow;
        ctx.beginPath();
        ctx.arc(pulseX, pulseY, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = GREEN;
        ctx.beginPath();
        ctx.arc(pulseX, pulseY, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(16,185,87,0.78)";
        ctx.beginPath();
        ctx.arc(endX, endY, 2, 0, Math.PI * 2);
        ctx.fill();
        const idx = tt * ARC_SEGMENTS;
        const i0 = Math.floor(idx);
        const frac = idx - i0;
        const a0 = arc.pts[i0];
        const a1 = arc.pts[Math.min(i0 + 1, ARC_SEGMENTS)];
        q[0] = a0[0] + (a1[0] - a0[0]) * frac;
        q[1] = a0[1] + (a1[1] - a0[1]) * frac;
        q[2] = a0[2] + (a1[2] - a0[2]) * frac;
        project(q, p);
        if (false && p[2] > -0.05) {
          const sx = cx + p[0] * R;
          const sy = cy - p[1] * R;
          if (sy <= height + 4) {
            const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 7);
            glow.addColorStop(0, "rgba(16,185,87,0.55)");
            glow.addColorStop(1, "rgba(16,185,87,0)");
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(sx, sy, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = GREEN;
            ctx.beginPath();
            ctx.arc(sx, sy, 1.7, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        /* Destination tick. */
        project(arc.pts[ARC_SEGMENTS], p);
        if (false && p[2] > 0 && cy - p[1] * R <= height + 4) {
          ctx.fillStyle = "rgba(16,185,87,0.7)";
          ctx.beginPath();
          ctx.arc(cx + p[0] * R, cy - p[1] * R, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      /* HQ pin — breathing double ring + label. */
      }

      project(hqVec, p);
      if (p[2] > -0.02) {
        const sx = cx + p[0] * R;
        const sy = cy - p[1] * R;
        if (sy <= height + 4) {
          const pulse = reduceMotion ? 0.5 : (t % 2.2) / 2.2;

          ctx.strokeStyle = `rgba(16,185,129,${0.32 * (1 - pulse)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(sx, sy, 5 + pulse * 15, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = "rgba(157,235,200,0.34)";
          ctx.beginPath();
          ctx.arc(sx, sy, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = DEEP_MINT;
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(sx, sy, 3.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          /* Label chip — white on white page, only while HQ faces front. */
          if (p[2] > 0.35) {
            const label = HQ.name;
            ctx.font =
              "600 10.5px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
            const w = ctx.measureText(label).width + 16;
            const lx = sx + 12;
            const ly = sy - 24;
            ctx.fillStyle = "rgba(255,255,255,0.92)";
            ctx.strokeStyle = "rgba(148,161,184,0.5)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(lx, ly, w, 20, 10);
            else ctx.rect(lx, ly, w, 20); // Safari ≤15 fallback
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#071B4D";
            ctx.textBaseline = "middle";
            ctx.fillText(label, lx + 8, ly + 10.5);
            ctx.strokeStyle = "rgba(148,161,184,0.55)";
            ctx.beginPath();
            ctx.moveTo(sx + 3, sy - 4);
            ctx.lineTo(lx + 4, ly + 18);
            ctx.stroke();
          }
        }
      }

      if (visible) raf = requestAnimationFrame(draw);
    };

    /* ── pointer interaction ── */
    const onDown = (event) => {
      dragging = true;
      yawVel = 0;
      lastX = event.clientX;
      lastY = event.clientY;
      canvas.setPointerCapture?.(event.pointerId);
    };
    const onMove = (event) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      yaw += dx * DRAG_SENS;
      pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, pitch - dy * DRAG_SENS));
      yawVel = (dx * DRAG_SENS) * 60; // px/frame → rad/s for release inertia
      if (reduceMotion) draw(performance.now()); // no rAF loop in that mode
    };
    const onUp = () => { dragging = false; };

    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    const ro = new ResizeObserver(() => {
      if (!resize()) return;
      draw(performance.now()); // paint straight away on any size change
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      visible = entry.isIntersecting;
      if (visible && !wasVisible) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    });
    io.observe(wrap);

    /* Boot: wait until the wrapper actually has a size (it can be 0 for
       a few frames while entrance animations / layout settle), then start. */
    const boot = () => {
      if (!resize()) {
        raf = requestAnimationFrame(boot);
        return;
      }
      last = performance.now();
      draw(performance.now()); // paint the first frame immediately
    };
    boot();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`relative mt-6 hidden h-[280px] w-full cursor-grab touch-none select-none overflow-hidden active:cursor-grabbing lg:block xl:h-[320px] ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Soft dissolve where the sphere meets the bottom edge. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent"
      />
    </div>
  );
}
