"use client";
import { useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import Link from "next/link";
import products from "@/app/data/product.json";
import { useStore } from "@/context/StoreContext";

export default function ShopPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist, user } = useStore();

  const handleAddToCart = (item) => {
    if (!user) {
      router.push("/login");
      return;
    }
    addToCart(item, 1);
  };

  const handleWishlist = (item) => {
    if (!user) {
      router.push("/login");
      return;
    }
    toggleWishlist(item);
  };

  const categories = ["All", "Diamond", "Gold", "Silver"];

  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Category filter
    if (selectedCategory !== "All") {
      list = list.filter((item) => item.category === selectedCategory);
    }

    // Search filter
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }

    // Price sorting
    if (sortBy === "low-to-high") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-to-low") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <main className="min-h-screen bg-[#F5F2EB] text-[#0A2424] px-5 py-10 md:py-14">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-[#0A2424]/60 mb-2">
            Zayra Jewellery
          </p>
          <h1 className="font-serif text-3xl md:text-4xl tracking-wide">
            Shop Collection
          </h1>
        </div>

        {/* Search, Filter & Sort Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-y border-[#0A2424]/15 py-4 mb-8">
          {/* Category Buttons */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 text-[11px] uppercase tracking-widest border transition cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#0A2424] text-[#F5F2EB] border-[#0A2424]"
                    : "border-[#0A2424]/30 text-[#0A2424] hover:border-[#0A2424]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search jewellery..."
              className="bg-transparent border border-[#0A2424]/30 px-3 py-1.5 text-xs tracking-wide focus:outline-none focus:border-[#0A2424] sm:w-52"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#F5F2EB] border border-[#0A2424]/30 px-3 py-1.5 text-[11px] uppercase tracking-wider focus:outline-none focus:border-[#0A2424] cursor-pointer"
            >
              <option value="default">Sort: Featured</option>
              <option value="low-to-high">Price: Low to High</option>
              <option value="high-to-low">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <p className="text-[11px] uppercase tracking-widest text-[#0A2424]/60 mb-6">
          Showing {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "piece" : "pieces"}
        </p>

        {/* Compact Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 border border-[#0A2424]/15 bg-[#EAE5D9]/40">
            <p className="font-serif text-2xl mb-3">No pieces found</p>
            <p className="text-xs text-[#0A2424]/70 mb-6">
              Try clearing your search or choosing another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSortBy("default");
              }}
              className="px-6 py-2 bg-[#0A2424] text-[#F5F2EB] text-xs uppercase tracking-widest cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {filteredProducts.map((item) => {
              const wishlisted = isInWishlist(item.id);
              return (
                <div key={item.id} className="group flex flex-col">
                  <div className="relative overflow-hidden mb-3 bg-[#EAE5D9]">
                    <Link href={`/product/${item.id}`}>
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-full h-44 sm:h-52 object-cover group-hover:scale-105 transition duration-500"
                      />
                    </Link>

                    {/* Quick Wishlist Button */}
                    <button
                      type="button"
                      onClick={() => handleWishlist(item)}
                      aria-label="Toggle Wishlist"
                      className={`absolute top-2.5 right-2.5 w-7 h-7 flex items-center justify-center text-xs border transition cursor-pointer ${
                        wishlisted
                          ? "bg-[#0A2424] text-[#F5F2EB] border-[#0A2424]"
                          : "bg-[#F5F2EB]/90 text-[#0A2424] border-[#0A2424]/20 hover:bg-[#0A2424] hover:text-[#F5F2EB]"
                      }`}
                    >
                      {wishlisted ? "♥" : "♡"}
                    </button>
                  </div>

                  <p className="text-[10px] uppercase tracking-widest text-[#0A2424]/60">
                    {item.category} / {item.type}
                  </p>
                  <Link
                    href={`/product/${item.id}`}
                    className="font-serif text-sm sm:text-base mt-0.5 leading-snug hover:underline truncate"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs sm:text-sm text-[#0A2424]/80 mt-0.5 mb-3">
                    ${item.price}
                  </p>

                  <div className="mt-auto flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleAddToCart(item)}
                      className="flex-1 py-2 bg-[#0A2424] text-[#F5F2EB] text-[10px] uppercase tracking-widest hover:bg-[#0A2424]/90 transition cursor-pointer"
                    >
                      Add
                    </button>
                    <Link
                      href={`/product/${item.id}`}
                      className="px-3 py-2 border border-[#0A2424]/40 text-[10px] uppercase tracking-widest hover:border-[#0A2424] transition"
                    >
                      View
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}