"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import ShapeGrid from "../ShapeGrid/ShapeGrid.jsx";

// Mounts a ShapeGrid canvas inside every element that matches a target selector.
// The canvas is an absolutely positioned layer at z-index -1 inside an isolated
// stacking context, so it sits behind the element's content. Elements that already
// draw their own grid are marked with `vx-shape-grid-on` (see footer-grid.css).
export default function ShapeGridTargets({ rootRef, targets, version }) {
  const [mounts, setMounts] = useState([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const created = [];

    targets.forEach(({ selector, props }) => {
      root.querySelectorAll(selector).forEach((el) => {
        const saved = { position: el.style.position, isolation: el.style.isolation };
        if (getComputedStyle(el).position === "static") el.style.position = "relative";
        el.style.isolation = "isolate";
        el.classList.add("vx-shape-grid-on");

        const host = document.createElement("div");
        host.className = "vx-shape-grid-host";
        Object.assign(host.style, {
          position: "absolute",
          inset: "0",
          zIndex: "-1",
          pointerEvents: "none",
          overflow: "hidden",
        });
        el.prepend(host);
        created.push({ el, host, props, saved });
      });
    });

    setMounts(created.map(({ host, props }, index) => ({ host, props, index })));

    return () => {
      created.forEach(({ el, host, saved }) => {
        host.remove();
        el.classList.remove("vx-shape-grid-on");
        el.style.position = saved.position;
        el.style.isolation = saved.isolation;
      });
      setMounts([]);
    };
  }, [rootRef, targets, version]);

  return mounts.map(({ host, props, index }) =>
    createPortal(<ShapeGrid key={index} {...props} />, host, String(index))
  );
}
