"use client";

import { useRef } from "react";
import VxHero from "./VxHero.jsx";
import { useVxSection } from "./VxScripts.jsx";
import { withBase } from "./vxHtml.js";
import { sitePath } from "../../utils/sitePath.js";
import { homeSections, homeFooter } from "./vxHomeHtml.js";
import ShapeGridTargets from "./ShapeGridTargets.jsx";
import { footerGridTarget } from "./shapeGridTargets.js";
import "./vx-home.css";

const sections = { __html: withBase(homeSections) };
const footer = { __html: withBase(homeFooter) };
const gridTargets = [footerGridTarget];

export default function VxHome() {
  const root = useRef(null);
  useVxSection(root, "mountHome");

  return (
    <div ref={root} className="vx-reference vx-reference-home">
      <link rel="stylesheet" href={sitePath("/assets/vx/footer-grid.css")} />
      <main id="main" tabIndex={-1} className="min-h-screen overflow-hidden bg-white text-[#071B4D]">
        <VxHero />
        <div dangerouslySetInnerHTML={sections} />
      </main>
      <div dangerouslySetInnerHTML={footer} />
      <ShapeGridTargets rootRef={root} targets={gridTargets} version={footer.__html} />
    </div>
  );
}
