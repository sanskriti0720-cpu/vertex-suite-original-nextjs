"use client";

import { useCallback, useRef } from "react";
import { sitePath } from "../../utils/sitePath.js";
import { useVxSection } from "./VxScripts.jsx";
import { withBase } from "./vxHtml.js";
import ShapeGridTargets from "./ShapeGridTargets.jsx";
import { footerGridTarget, tintGridTarget } from "./shapeGridTargets.js";

const gridTargets = [footerGridTarget, tintGridTarget];

export default function VxProduct({ content, footer }) {
  const root = useRef(null);
  const productMarkup = withBase(content)
    .replace(/<main\b/, '<div data-vx-main role="main"')
    .replace(/<\/main>\s*$/, "</div>");
  const markup = `
    <link rel="stylesheet" data-vx-hero-styles href="${sitePath("/assets/vx/hero-reference.css")}">
    <link rel="stylesheet" href="${sitePath("/assets/vx/product-footer.css")}">
    <link rel="stylesheet" href="${sitePath("/assets/vx/footer-grid.css")}">
    <link rel="stylesheet" href="${sitePath("/assets/vx/shape-grid.css")}">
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

  return (
    <>
      <div
        id="main"
        tabIndex={-1}
        ref={bindHost}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: `<template shadowrootmode="open">${markup}</template>` }}
      />
      <ShapeGridTargets rootRef={root} targets={gridTargets} version={markup} />
    </>
  );
}
