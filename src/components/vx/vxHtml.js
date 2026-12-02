import { siteBackground, sitePath } from "../../utils/sitePath.js";

// The generated markup uses root-relative URLs (/assets/..., /products/...).
// When the site is served under a base path, prefix them so they still resolve.
export function withBase(html) {
  const markup = html.replace(
    /\b(src|href|poster|data-src|data-vx-channel-data|data-vx-growth-data)="(\/(?!\/)[^"]*)"/g,
    (_, name, path) => `${name}="${sitePath(path)}"`
  );
  return siteBackground(markup);
}
