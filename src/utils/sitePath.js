const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function sitePath(path) {
  return typeof path === "string" && path.startsWith("/") && !path.startsWith("//")
    ? `${basePath}${path}`
    : path;
}

export function siteBackground(value) {
  return value.replace(/(url\(\s*["']?)(\/(?:assets|images|models)\/)/gi, `$1${basePath}$2`);
}
