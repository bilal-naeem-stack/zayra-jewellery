import Link from "next/link";
import { notFound } from "next/navigation";
import products from "@/app/data/product.json";
import ProductActions from "@/components/ProductActions";

export function generateStaticParams() {
  return products.map((item) => ({
    id: item.id,
  }));
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F5F2EB] text-[#0A2424] px-6 py-12 md:py-16">
      <div className="max-w-6xl mx-auto">
        {/* Yahan add kiya hai (← Home aur ← Back to Shop) */}
        <div className="flex items-center gap-6 mb-10">
         
          <Link
            href="/shop"
            className="inline-block text-xs uppercase tracking-[0.2em] border-b border-[#0A2424] pb-1 hover:text-[#0A2424]/60 transition"
          >
            ← Back to Shop
          </Link>
        </div>

        <ProductActions product={product} />
      </div>
    </main>
  );
}