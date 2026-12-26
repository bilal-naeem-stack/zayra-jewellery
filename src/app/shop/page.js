"use client";

import { useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import products from "@/app/data/product.json";
import { useStore } from "@/context/StoreContext";

export default function ShopPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [maxPrice, setMaxPrice] = useState(2500);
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
  const types = ["All", "Rings", "Necklaces", "Earrings", "Bracelets"];

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== "All") {
      list = list.filter((item) => item.category === selectedCategory);
    }

    if (selectedType !== "All") {
      list = list.filter((item) => item.type === selectedType);
    }

    list = list.filter((item) => item.price <= maxPrice);

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }

    if (sortBy === "low-to-high") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-to-low") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [searchQuery, selectedCategory, selectedType, maxPrice, sortBy]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedType("All");
    setMaxPrice(2500);
    setSortBy("default");
  };

  return (
    <main className="min-h-screen bg-[#F5F2EB] text-[#0A2424] px-5 py-10 md:py-14">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-[#0A2424]/60 mb-2">
            Zayra Jewellery
          </p>
          <h1 className="font-serif text-3xl md:text-4xl tracking-wide">
            Shop Collection
          </h1>
        </motion.div>

        {/* Search, Category, Type, Price & Sort Bar */}
        <div className="space-y-4 border-y border-[#0A2424]/15 py-5 mb-8">
          {/* Row 1: Category Buttons + Search/Sort */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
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

          {/* Row 2: Type Filter + Max Price Range */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-3 border-t border-[#0A2424]/10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest text-[#0A2424]/60 mr-1">
                Type:
              </span>
              {types.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedType(t)}
                  className={`px-3 py-1 text-[10px] uppercase tracking-widest border transition cursor-pointer ${
                    selectedType === t
                      ? "bg-[#0A2424] text-[#F5F2EB] border-[#0A2424]"
                      : "border-[#0A2424]/25 text-[#0A2424] hover:border-[#0A2424]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-widest text-[#0A2424]/70 whitespace-nowrap">
                Max: ${maxPrice.toLocaleString()}
              </span>
              <input
                type="range"
                min="100"
                max="2500"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-36 sm:w-44 accent-[#0A2424] cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-[11px] uppercase tracking-widest text-[#0A2424]/60">
            Showing {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "piece" : "pieces"}
          </p>
          {(selectedCategory !== "All" ||
            selectedType !== "All" ||
            maxPrice < 2500 ||
            searchQuery !== "") && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-[10px] uppercase tracking-widest underline underline-offset-4 hover:opacity-60 cursor-pointer"
            >
              Clear All Filters
            </button>
          )}
        </div>

        {/* Compact Animated Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 border border-[#0A2424]/15 bg-[#EAE5D9]/40">
            <p className="font-serif text-2xl mb-3">No pieces found</p>
            <p className="text-xs text-[#0A2424]/70 mb-6">
              Try clearing your search or adjusting your filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-2 bg-[#0A2424] text-[#F5F2EB] text-xs uppercase tracking-widest cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {filteredProducts.map((item, idx) => {
              const wishlisted = isInWishlist(item.id);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="group flex flex-col"
                >
                  <div className="relative overflow-hidden mb-3 bg-[#EAE5D9]">
                    <Link href={`/product/${item.id}`}>
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-full h-44 sm:h-52 object-cover group-hover:scale-105 transition duration-500"
                      />
                    </Link>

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
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}