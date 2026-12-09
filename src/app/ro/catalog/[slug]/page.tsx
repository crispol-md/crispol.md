import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPageView } from "@/components/pages/ProductPageView";
import { getAllProducts, getProductBySlug } from "@/data/catalog";
import { buildProductMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Crispol" };
  }
  return buildProductMetadata(product, "ro");
}

export default async function RoProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }
  return <ProductPageView product={product} locale="ro" />;
}
