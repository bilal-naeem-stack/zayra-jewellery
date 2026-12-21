'use client';
import Link from 'next/link';
import { Search, Heart, User, ShoppingBag } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-[#0A2424] text-[#F5F2EB] border-b border-[#183D3D]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Left: Brand Name */}
        <div>
          <Link
            href="/"
            className="font-serif text-2xl tracking-[0.25em] hover:text-[#D6CFC2] transition"
          >
            ZAYRA
          </Link>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 text-xs tracking-widest uppercase">
            <li>
              <Link href="/" className="hover:text-[#D6CFC2] transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-[#D6CFC2] transition">
                Products
              </Link>
            </li>
            <li>
              <Link href="/#our-story" className="hover:text-[#D6CFC2] transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/#footer" className="hover:text-[#D6CFC2] transition">
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>

        {/* Right: Icons */}
        <div className="flex items-center gap-5">
          <button
            aria-label="Search"
            className="hover:text-[#D6CFC2] transition cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>

          <Link href="/wishlist" className="hover:text-[#D6CFC2] transition">
            <Heart className="w-5 h-5" />
          </Link>

          <Link href="/login" className="hover:text-[#D6CFC2] transition">
            <User className="w-5 h-5" />
          </Link>

          <Link href="/cart" className="hover:text-[#D6CFC2] transition">
            <ShoppingBag className="w-5 h-5" />
          </Link>
        </div>

      </div>
    </header>
  );
};

export default Navbar;