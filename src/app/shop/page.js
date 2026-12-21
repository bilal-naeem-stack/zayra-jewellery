"use client";
import { useState } from "react";
import Link from "next/link";
import product from "@/app/data/product.json";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = ["All", "Gold", "Silver", "Diamond"];

const ShopPage = () => {
  const [selectCategory, setSelectCategory] = useState("All");

  const filteredProduct =
    selectCategory === "All"
      ? product
      : product.filter((item) => item.category === selectCategory);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EB] text-[#0A2424]">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full py-16 px-6">
        <h1 className="font-serif text-4xl text-center tracking-wider mb-8">
          SHOP ALL
        </h1>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectCategory(cat)}
              className={`px-6 py-2 text-xs uppercase tracking-widest border transition cursor-pointer ${
                selectCategory === cat
                  ? "bg-[#0A2424] text-[#F5F2EB] border-[#0A2424]"
                  : "border-[#0A2424]/40 text-[#0A2424] hover:border-[#0A2424]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProduct.map((item) => (
            <div key={item.id} className="group">
              <div className="overflow-hidden mb-4 bg-[#EAE5D9]">
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <p className="text-xs uppercase tracking-widest text-[#0A2424]/60">
                {item.category}
              </p>
              <h3 className="font-serif text-lg mt-1">{item.name}</h3>
              <p className="text-sm text-[#0A2424]/70 mt-1">${item.price}</p>

              <Link
                href={`/product/${item.id}`}
                className="inline-block mt-3 text-xs uppercase tracking-widest border-b border-[#0A2424] pb-0.5 hover:text-[#0A2424]/60 transition"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ShopPage;