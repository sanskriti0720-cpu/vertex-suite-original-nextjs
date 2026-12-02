"use client";

import { useEffect } from "react";
import { sitePath } from "../../utils/sitePath.js";
import { withBase } from "./vxHtml.js";

const scripts = new Map();

function loadScript(path) {
  if (!scripts.has(path)) {
    const ready = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = sitePath(path);
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        scripts.delete(path);
        reject(new Error(`Could not load ${path}`));
      };
      document.head.appendChild(script);
    });
    scripts.set(path, ready);
  }
  return scripts.get(path);
}

function waitForHeroStyles(root, signal) {
  const stylesheet = root.getRootNode().querySelector("link[data-vx-hero-styles]");
  if (!stylesheet || stylesheet.sheet || signal.aborted) return Promise.resolve();

  return new Promise((resolve) => {
    const listeners = new AbortController();
    const timeout = window.setTimeout(finish, 4000);

    function finish() {
      window.clearTimeout(timeout);
      listeners.abort();
      resolve();
    }

    const options = { once: true, signal: listeners.signal };
    stylesheet.addEventListener("load", finish, options);
    stylesheet.addEventListener("error", finish, options);
    signal.addEventListener("abort", finish, options);
  });
}

function mountHeroRibbons(root, signal) {
  const layer = root.querySelector("[data-vx-ribbons]");
  if (!layer || !window.VxRibbons) return;

  const desktop = window.matchMedia("(min-width: 768px)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let ribbons;

  function stop() {
    ribbons?.destroy();
    ribbons = undefined;
    delete layer.dataset.vxRibbonRenderer;
  }

  function start() {
    stop();
    if (reducedMotion.matches) return;

    ribbons = window.VxRibbons.mount(layer, {
      colors: ["#BFDBFE", "#C7D2FE", "#A5F3FC", "#DDD6FE"],
      thickness: desktop.matches ? 34 : 22,
      length: 1.6,
      spread: desktop.matches ? 20 : 14,
      wave: 0.35,
      softness: 0.6,
      opacity: 0.85,
      autoAnimate: true,
    });
    if (ribbons) layer.dataset.vxRibbonRenderer = "webgl";
  }

  layer.addEventListener("webglcontextlost", stop, { capture: true, signal });
  desktop.addEventListener("change", start, { signal });
  reducedMotion.addEventListener("change", start, { signal });
  signal.addEventListener("abort", stop, { once: true });
  start();
}

export function useVxSection(ref, mount) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const controller = new AbortController();
    const { signal } = controller;

    async function initialize() {
      if (mount === "mountHome" || mount === "mountProduct") {
        await Promise.all([
          loadScript("/assets/vx/home.js"),
          mount === "mountProduct" && waitForHeroStyles(root, signal),
        ]);
        if (!signal.aborted) window.VxMountHome(root, signal, withBase);
        return;
      }

      if (mount === "mountRibbons") {
        await Promise.all([
          loadScript("/assets/vx/ribbons.js"),
          waitForHeroStyles(root, signal),
        ]);
        if (!signal.aborted) mountHeroRibbons(root, signal);
        return;
      }

      await Promise.all([
        loadScript("/assets/vx/vx.js"),
        mount === "mountHero" && waitForHeroStyles(root, signal),
      ]);
      if (signal.aborted) return;

      await window.VxSections[mount](root, signal);
    }

    initialize().catch((error) => {
      if (!signal.aborted) console.error(error);
    });

    return () => controller.abort();
  }, [ref, mount]);
}
