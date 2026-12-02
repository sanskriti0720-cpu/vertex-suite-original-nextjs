/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  turbopack: {
    root: process.cwd(),
  },
  webpack: (config) => {
    // Prevent webpack's CSS loader from resolving url() paths.
    // Public-directory paths like /assets/images/... should be left as-is.
    const cssRules = config.module.rules.find((r) =>
      Array.isArray(r.oneOf)
    );
    if (cssRules) {
      cssRules.oneOf.forEach((rule) => {
        if (rule.use && Array.isArray(rule.use)) {
          rule.use.forEach((loader) => {
            if (
              loader.loader &&
              loader.loader.includes("css-loader") &&
              loader.options
            ) {
              loader.options.url = false;
            }
          });
        }
      });
    }
    return config;
  },
};

export default nextConfig;
