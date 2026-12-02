"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { sitePath } from "../../utils/sitePath.js";
import LiquidEther from "../LiquidEther/LiquidEther.jsx";
import { useVxSection } from "./VxScripts.jsx";
import { withBase } from "./vxHtml.js";

export default function VxProduct({ content, footer, fluid }) {
  const root = useRef(null);
  const [fluidHost, setFluidHost] = useState(null);
  const productMarkup = withBase(content)
    .replace(/<main\b/, '<div data-vx-main role="main"')
    .replace(/<\/main>\s*$/, "</div>");
  const markup = `
    <link rel="stylesheet" data-vx-hero-styles href="${sitePath("/assets/vx/hero-reference.css")}">
    <link rel="stylesheet" href="${sitePath("/assets/vx/product-footer.css")}">
    ${fluid ? `<link rel="stylesheet" href="${sitePath("/assets/vx/liquid-ether.css")}">` : ""}
    <div data-vx-document><div data-vx-body data-vx-product-root>
      ${productMarkup}
      ${withBase(footer)}
    </div></div>`;

  const bindHost = useCallback((host) => {
    if (!host) {
      root.current = null;
      return;
    }

    const shadow = host.shadowRoot ?? host.attachShadow({ mode: "open" });
    if (!shadow.querySelector("[data-vx-product-root]")) {
      shadow.innerHTML = markup;
    }
    root.current = shadow.querySelector("[data-vx-product-root]");
  }, [markup]);

  useVxSection(root, "mountProduct");

  // Create a host inside the hero (within the shadow root) for the LiquidEther canvas.
  useEffect(() => {
    const hero = fluid ? root.current?.querySelector(".vx-hero--product") : null;
    if (!hero) return undefined;
    const host = document.createElement("div");
    host.className = "vx-fluid-host";
    hero.append(host);
    setFluidHost(host);
    return () => {
      setFluidHost(null);
      host.remove();
    };
  }, [fluid, markup]);

  return (
    <>
      <div
        id="main"
        tabIndex={-1}
        ref={bindHost}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: `<template shadowrootmode="open">${markup}</template>` }}
      />
      {fluid && fluidHost
        ? createPortal(<LiquidEther {...fluid} />, fluidHost)
        : null}
    </>
  );
}
