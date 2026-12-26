"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import products from "@/app/data/product.json";
import { useStore } from "@/context/StoreContext";

export default function FeaturedCollection() {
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

  return (
    <section className="bg-[#F5F2EB] text-[#0A2424] px-5 py-14 md:py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-10"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-[#0A2424]/60 mb-2">
            Zayra Jewellery
          </p>
          <h2 className="font-serif text-3xl md:text-4xl tracking-wide">
            Featured Collection
          </h2>
        </motion.div>

        {/* 5 Columns x 3 Rows (15 Products) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {products.slice(0, 15).map((item, idx) => {
            const wishlisted = isInWishlist(item.id);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: (idx % 5) * 0.06,
                  ease: "easeOut",
                }}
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

                  {/* Wishlist Button */}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.85 }}
                    onClick={() => handleWishlist(item)}
                    aria-label="Toggle Wishlist"
                    className={`absolute top-2.5 right-2.5 w-7 h-7 flex items-center justify-center text-xs border transition cursor-pointer ${
                      wishlisted
                        ? "bg-[#0A2424] text-[#F5F2EB] border-[#0A2424]"
                        : "bg-[#F5F2EB]/90 text-[#0A2424] border-[#0A2424]/20 hover:bg-[#0A2424] hover:text-[#F5F2EB]"
                    }`}
                  >
                    {wishlisted ? "♥" : "♡"}
                  </motion.button>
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
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => handleAddToCart(item)}
                    className="flex-1 py-2 bg-[#0A2424] text-[#F5F2EB] text-[10px] uppercase tracking-widest hover:bg-[#0A2424]/90 transition cursor-pointer"
                  >
                    Add
                  </motion.button>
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
      </div>
    </section>
  );
}