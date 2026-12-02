import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import VxProduct from "../../components/vx/VxProduct";
import { homeFooter } from "../../components/vx/vxHomeHtml.js";
import ClientRoutedPage from "./ClientRoutedPage";
import { findReferenceProduct } from "../referenceProductPaths.js";
import { liquidEtherPresets } from "../../content/liquidEtherPresets.js";
import { routePaths } from "../routePaths";

export function generateStaticParams() {
  return Array.from(routePaths).map((p) => {
    if (p === "/") {
      return { slug: [] };
    }
    const clean = p.startsWith("/") ? p.slice(1) : p;
    return { slug: clean.split("/") };
  });
}

async function resolvePathname(params) {
  const slug = (await params)?.slug ?? [];
  return slug.length ? `/${slug.join("/")}` : "/";
}

export async function generateMetadata({ params }) {
  const product = findReferenceProduct(await resolvePathname(params));
  if (!product) return {};
  return { title: product.title, description: product.description };
}

export default async function RoutedPage({ params }) {
  const pathname = await resolvePathname(params);

  if (!routePaths.has(pathname)) {
    notFound();
  }

  const product = findReferenceProduct(pathname);
  if (product) {
    const content = await readFile(
      path.join(process.cwd(), "src", "content", "reference-products", `${product.slug}.html`),
      "utf8"
    );
    return (
      <VxProduct
        key={product.slug}
        content={content}
        footer={homeFooter}
        fluid={liquidEtherPresets[product.slug]}
      />
    );
  }

  return <ClientRoutedPage pathname={pathname} />;
}
