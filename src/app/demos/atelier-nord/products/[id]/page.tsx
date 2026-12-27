import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/demos/atelier-nord/ProductDetailClient";
import { ATELIER_PRODUCTS } from "@/data/atelier-nord-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = ATELIER_PRODUCTS.find((p) => p.id === id);
  if (!product) return { title: "Piece Not Found | Atelier Nord" };
  return {
    title: `${product.name} | Atelier Nord`,
    description: product.description,
  };
}

export default async function AtelierNordProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = ATELIER_PRODUCTS.find((p) => p.id === id);
  if (!product) notFound();

  return <ProductDetailClient product={product} />;
}
