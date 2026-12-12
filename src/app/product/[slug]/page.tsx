import { sampleProducts } from "@/data/mockData";
import { ProductDetailView } from "@/components/ProductDetailView";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return sampleProducts.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = sampleProducts.find((p) => p.slug === slug);
  if (!product) {
    return {
      title: "Product Not Found | Aura Attire",
    };
  }

  return {
    title: `${product.name} | Aura Attire`,
    description: product.description,
    openGraph: {
      title: `${product.name} | Aura Attire`,
      description: product.description,
      images: [{ url: product.images[0] }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = sampleProducts.find((p) => p.slug === slug);

  return <ProductDetailView initialProduct={product} slug={slug} />;
}

