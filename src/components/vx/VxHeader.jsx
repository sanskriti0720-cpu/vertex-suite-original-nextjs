"use client";

import { useRef } from "react";
import VX_HEADER_HTML from "./vxHeaderHtml.js";
import { withBase } from "./vxHtml.js";
import { useVxSection } from "./VxScripts.jsx";
import "./vx-site.css";

const HEADER_HTML = withBase(VX_HEADER_HTML);

export default function VxHeader() {
  const root = useRef(null);
  useVxSection(root, "mountHeader");

  return (
    <div
      ref={root}
      className="vx-reference vx-site-root"
      dangerouslySetInnerHTML={{ __html: HEADER_HTML }}
    />
  );
}
