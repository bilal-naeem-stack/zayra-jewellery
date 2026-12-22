import Link from "next/link";
import { notFound } from "next/navigation";
import products from "@/app/data/product.json";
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
        {/* Back Link */}
        <Link
          href="/shop"
          className="inline-block text-xs uppercase tracking-[0.2em] border-b border-[#0A2424] pb-1 mb-10 hover:text-[#0A2424]/60 transition"
        >
          ← Back to Shop
        </Link>

        {/* Product Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start">
          {/* Left: Product Images */}
          <div className="space-y-4">
            <div className="bg-[#EAE5D9] overflow-hidden">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full aspect-[4/5] object-cover"
              />
            </div>

            {/* Extra Thumbnails (if available) */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, index) => (
                  <div
                    key={index}
                    className="bg-[#EAE5D9] overflow-hidden border border-[#0A2424]/20"
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full aspect-square object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col">
            <p className="text-xs uppercase tracking-[0.25em] text-[#0A2424]/70 mb-2">
              {product.category} / {product.type}
            </p>

            <h1 className="font-serif text-3xl md:text-4xl tracking-wide mb-3">
              {product.name}
            </h1>

            <p className="text-2xl font-medium mb-4">${product.price}</p>

            {/* Stock Badge */}
            <div className="mb-6">
              <span
                className={`inline-block text-[11px] uppercase tracking-widest px-3 py-1 border ${
                  product.inStock
                    ? "border-[#0A2424] text-[#0A2424]"
                    : "border-red-700 text-red-700"
                }`}
              >
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#0A2424]/80 mb-8">
              {product.description}
            </p>

            {/* Specifications */}
            <div className="border-t border-b border-[#0A2424]/20 py-5 mb-8 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="uppercase tracking-widest text-xs text-[#0A2424]/60">
                  Metal
                </span>
                <span>{product.metal}</span>
              </div>
              <div className="flex justify-between">
                <span className="uppercase tracking-widest text-xs text-[#0A2424]/60">
                  Weight
                </span>
                <span>{product.weight}</span>
              </div>
              <div className="flex justify-between">
                <span className="uppercase tracking-widest text-xs text-[#0A2424]/60">
                  Category
                </span>
                <span>{product.category}</span>
              </div>
            </div>

            {/* Action Button (static for now) */}
            <button
              type="button"
              disabled={!product.inStock}
              className="w-full py-4 bg-[#0A2424] text-[#F5F2EB] text-xs uppercase tracking-[0.25em] hover:bg-[#0A2424]/90 transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
