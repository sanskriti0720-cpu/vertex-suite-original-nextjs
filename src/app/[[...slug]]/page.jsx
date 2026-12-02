import { notFound } from "next/navigation";
import ClientRoutedPage from "./ClientRoutedPage";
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

export default async function RoutedPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug ?? [];
  const pathname = slug.length ? `/${slug.join("/")}` : "/";

  if (!routePaths.has(pathname)) {
    notFound();
  }

  return <ClientRoutedPage pathname={pathname} />;
}
