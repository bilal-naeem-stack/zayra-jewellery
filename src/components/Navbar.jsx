"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import products from "@/app/data/product.json";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const { cartCount, wishlist, user, logout } = useStore();

  // Live filter products directly in Navbar
  const searchResults = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) return [];
    return products.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query)
    );
  }, [searchText]);

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchText("");
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F5F2EB]/95 backdrop-blur-sm border-b border-[#0A2424]/15 text-[#0A2424]">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="font-serif text-2xl tracking-[0.25em] uppercase hover:opacity-80 transition"
          onClick={() => {
            setMenuOpen(false);
            closeSearch();
          }}
        >
          Zayra
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.2em]">
          <Link href="/shop" className="hover:opacity-60 transition">
            Shop
          </Link>
          <Link href="/wishlist" className="hover:opacity-60 transition">
            Wishlist {wishlist.length > 0 && `(${wishlist.length})`}
          </Link>

          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#0A2424]/70">
                Hi, {user.name || user.email.split("@")[0]}
              </span>
              <button
                type="button"
                onClick={logout}
                className="hover:opacity-60 transition cursor-pointer underline underline-offset-4"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link href="/login" className="hover:opacity-60 transition">
              Login
            </Link>
          )}

          {/* Desktop Search Icon */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search"
            className="p-1.5 hover:opacity-60 transition cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </motion.button>

          <motion.div whileTap={{ scale: 0.95 }}>
            <Link
              href="/cart"
              className="px-4 py-2 bg-[#0A2424] text-[#F5F2EB] hover:bg-[#0A2424]/90 transition inline-block"
            >
              Cart ({cartCount})
            </Link>
          </motion.div>
        </div>

        {/* Mobile Right Icons (Search + Cart + Hamburger) */}
        <div className="flex md:hidden items-center gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setSearchOpen(!searchOpen);
              setMenuOpen(false);
            }}
            aria-label="Search"
            className="p-1.5 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </motion.button>

          <Link
            href="/cart"
            onClick={() => setMenuOpen(false)}
            className="text-xs uppercase tracking-widest border border-[#0A2424]/30 px-2.5 py-1"
          >
            Cart ({cartCount})
          </Link>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setMenuOpen(!menuOpen);
              closeSearch();
            }}
            aria-label="Toggle Menu"
            className="p-1.5 text-2xl leading-none cursor-pointer"
          >
            {menuOpen ? "✕" : "☰"}
          </motion.button>
        </div>
      </nav>

      {/* Live Inline Search Bar & Results with Smooth Slide Animation */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-[#F5F2EB] border-t border-[#0A2424]/15 px-6 py-4 shadow-md"
          >
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search rings, necklaces, gold, diamond..."
                  autoFocus
                  className="flex-1 bg-transparent border border-[#0A2424]/40 px-4 py-2.5 text-xs tracking-wide focus:outline-none focus:border-[#0A2424]"
                />
                <button
                  type="button"
                  onClick={closeSearch}
                  className="px-4 py-2.5 border border-[#0A2424]/40 text-xs uppercase tracking-widest hover:bg-[#0A2424] hover:text-[#F5F2EB] transition cursor-pointer"
                >
                  Close
                </button>
              </div>

              {/* Live Search Results */}
              {searchText.trim() !== "" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4 max-h-80 overflow-y-auto border border-[#0A2424]/15 bg-[#F5F2EB]"
                >
                  {searchResults.length > 0 ? (
                    searchResults.map((item) => (
                      <Link
                        key={item.id}
                        href={`/product/${item.id}`}
                        onClick={closeSearch}
                        className="flex items-center gap-4 p-3 border-b border-[#0A2424]/10 hover:bg-[#EAE5D9]/60 transition"
                      >
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-12 h-14 object-cover bg-[#EAE5D9] shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-serif text-sm truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] uppercase tracking-widest text-[#0A2424]/60">
                            {item.category} / {item.type}
                          </p>
                        </div>
                        <p className="text-xs font-medium shrink-0">
                          ${item.price}
                        </p>
                      </Link>
                    ))
                  ) : (
                    <div className="p-6 text-center">
                      <p className="font-serif text-lg mb-1">No product found</p>
                      <p className="text-xs text-[#0A2424]/60">
                        Nothing matched &ldquo;{searchText}&rdquo;. Try searching
                        for gold, diamond, or ring.
                      </p>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Dropdown Menu with Smooth Slide Animation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden bg-[#F5F2EB] border-t border-[#0A2424]/15 px-6 py-5 flex flex-col gap-4 text-xs uppercase tracking-[0.2em]"
          >
            <Link
              href="/shop"
              onClick={() => setMenuOpen(false)}
              className="py-1 border-b border-[#0A2424]/10"
            >
              Shop
            </Link>
            <Link
              href="/wishlist"
              onClick={() => setMenuOpen(false)}
              className="py-1 border-b border-[#0A2424]/10"
            >
              Wishlist {wishlist.length > 0 && `(${wishlist.length})`}
            </Link>

            {user ? (
              <div className="py-1 flex items-center justify-between">
                <span className="text-[#0A2424]/70">
                  Hi, {user.name || user.email.split("@")[0]}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMenuOpen(false);
                  }}
                  className="underline underline-offset-4 uppercase tracking-[0.2em] cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="py-1"
              >
                Login
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}