"use client";

import { useCallback, useRef } from "react";
import { sitePath } from "../../utils/sitePath.js";
import VX_HERO_HTML from "./vxHeroHtml.js";
import { withBase } from "./vxHtml.js";
import { useVxSection } from "./VxScripts.jsx";

const HERO_CONTENT = `
  <link rel="stylesheet" data-vx-hero-styles href="${sitePath("/assets/vx/hero-reference.css")}">
  <div data-vx-document>
    <div data-vx-body>
      <div data-vx-main data-vx-hero-root class="overflow-hidden bg-white text-[#071B4D]">
        ${withBase(VX_HERO_HTML)}
      </div>
    </div>
  </div>
`;
const SERVER_HERO = { __html: `<template shadowrootmode="open">${HERO_CONTENT}</template>` };

export default function VxHero() {
  const root = useRef(null);
  const bindHost = useCallback((host) => {
    if (!host) {
      root.current = null;
      return;
    }

    const shadow = host.shadowRoot ?? host.attachShadow({ mode: "open" });
    if (!shadow.querySelector("[data-vx-hero-root]")) {
      shadow.innerHTML = HERO_CONTENT;
    }
    root.current = shadow.querySelector("[data-vx-hero-root]");
  }, []);

  useVxSection(root, "mountHero");
  useVxSection(root, "mountRibbons");

  return (
    <div
      ref={bindHost}
      className="vx-hero-host"
      suppressHydrationWarning
      dangerouslySetInnerHTML={SERVER_HERO}
    />
  );
}
