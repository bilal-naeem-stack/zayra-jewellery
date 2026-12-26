"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/context/StoreContext";

export default function ProductActions({ product }) {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist, user } = useStore();
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleWishlist = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    toggleWishlist(product);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start">
      {/* Left: Interactive Image Switcher with Smooth Cross-Fade */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="space-y-4"
      >
        <div className="bg-[#EAE5D9] overflow-hidden relative aspect-[4/5]">
          <AnimatePresence mode="wait">
            <motion.img
              key={selectedImage}
              src={selectedImage}
              alt={product.name}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
        </div>

        {product.images.length > 1 && (
          <div className="grid grid-cols-4 gap-3">
            {product.images.map((img, index) => (
              <motion.button
                key={index}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setSelectedImage(img)}
                className={`bg-[#EAE5D9] overflow-hidden border-2 transition cursor-pointer ${
                  selectedImage === img
                    ? "border-[#0A2424]"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} view ${index + 1}`}
                  className="w-full aspect-square object-cover"
                />
              </motion.button>
            ))}
          </div>
        )}
      </motion.div>

      {/* Right: Product Details + Actions with Smooth Slide-In */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        className="flex flex-col"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-[#0A2424]/70 mb-2">
          {product.category} / {product.type}
        </p>

        <h1 className="font-serif text-3xl md:text-4xl tracking-wide mb-3">
          {product.name}
        </h1>

        <p className="text-2xl font-medium mb-4">${product.price}</p>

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

        {/* Quantity Selector */}
        <div className="flex items-center gap-4 mb-6">
          <span className="text-xs uppercase tracking-widest text-[#0A2424]/70">
            Quantity
          </span>
          <div className="flex items-center border border-[#0A2424]">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="px-4 py-2 text-base hover:bg-[#0A2424] hover:text-[#F5F2EB] transition cursor-pointer"
            >
              -
            </motion.button>
            <span className="px-5 py-2 text-sm font-medium">{quantity}</span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setQuantity((q) => q + 1)}
              className="px-4 py-2 text-base hover:bg-[#0A2424] hover:text-[#F5F2EB] transition cursor-pointer"
            >
              +
            </motion.button>
          </div>
        </div>

        {/* Add to Cart & Wishlist Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            disabled={!product.inStock}
            onClick={handleAddToCart}
            className="flex-1 py-4 bg-[#0A2424] text-[#F5F2EB] text-xs uppercase tracking-[0.25em] hover:bg-[#0A2424]/90 transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            {!product.inStock
              ? "Out of Stock"
              : added
              ? "Added to Cart ✓"
              : "Add to Cart"}
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={handleWishlist}
            className={`px-6 py-4 border border-[#0A2424] text-xs uppercase tracking-[0.2em] transition cursor-pointer ${
              wishlisted
                ? "bg-[#0A2424] text-[#F5F2EB]"
                : "text-[#0A2424] hover:bg-[#0A2424]/10"
            }`}
          >
            {wishlisted ? "Saved ♥" : "Wishlist ♡"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}