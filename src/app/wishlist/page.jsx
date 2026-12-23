"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreContext";

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore();

  if (wishlist.length === 0) {
    return (
      <main className="min-h-screen bg-[#F5F2EB] text-[#0A2424] flex flex-col items-center justify-center px-6 py-20 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-[#0A2424]/60 mb-3">
          Saved Pieces
        </p>
        <h1 className="font-serif text-3xl md:text-4xl mb-4">
          Your Wishlist is Empty
        </h1>
        <p className="text-sm text-[#0A2424]/70 max-w-md mb-8">
          Save your favorite Zayra pieces here to revisit them anytime.
        </p>
        <Link
          href="/shop"
          className="px-8 py-3.5 bg-[#0A2424] text-[#F5F2EB] text-xs uppercase tracking-[0.2em] hover:bg-[#0A2424]/90 transition"
        >
          Explore Collection
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F2EB] text-[#0A2424] px-6 py-12 md:py-16">
      <div className="max-w-7xl mx-auto">
        <div className="border-b border-[#0A2424]/20 pb-6 mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-[#0A2424]/60 mb-1">
            Saved Pieces
          </p>
          <h1 className="font-serif text-3xl md:text-4xl">
            Your Wishlist ({wishlist.length})
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlist.map((item) => (
            <div key={item.id} className="group flex flex-col">
              <Link
                href={`/product/${item.id}`}
                className="overflow-hidden mb-4 bg-[#EAE5D9]"
              >
                <img
                  src={item.images?.[0]}
                  alt={item.name}
                  className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition duration-500"
                />
              </Link>

              <p className="text-[11px] uppercase tracking-widest text-[#0A2424]/60">
                {item.category}
              </p>
              <Link
                href={`/product/${item.id}`}
                className="font-serif text-lg mt-0.5 hover:underline"
              >
                {item.name}
              </Link>
              <p className="text-sm text-[#0A2424]/80 mt-1 mb-4">
                ${item.price}
              </p>

              <div className="mt-auto space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(item, 1);
                    toggleWishlist(item);
                  }}
                  className="w-full py-2.5 bg-[#0A2424] text-[#F5F2EB] text-[11px] uppercase tracking-[0.2em] hover:bg-[#0A2424]/90 transition cursor-pointer"
                >
                  Move to Cart
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(item)}
                  className="w-full py-2 border border-[#0A2424]/40 text-[11px] uppercase tracking-[0.2em] hover:border-red-700 hover:text-red-700 transition cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}