import Link from "next/link";

const Footer = () => {
  return (
    <footer id="footer" className="bg-[#0A2424] text-[#F5F2EB] py-14 px-6 border-t border-[#183D3D]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        
        <div>
          <h1 className="font-serif text-2xl tracking-[0.25em] mb-3">
            ZAYRA
          </h1>
          <p className="text-sm text-[#D6CFC2] leading-relaxed max-w-xs">
            Timeless fine jewellery crafted for everyday elegance.
          </p>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.2em] uppercase text-[#D6CFC2] mb-4">
            Quick Links
          </h3>
          <div className="flex flex-col gap-2.5 text-sm">
            <Link href="/" className="hover:text-[#D6CFC2] transition w-fit">
              Home
            </Link>
            <Link href="/shop" className="hover:text-[#D6CFC2] transition w-fit">
              Shop
            </Link>
            <Link href="/wishlist" className="hover:text-[#D6CFC2] transition w-fit">
              Wishlist
            </Link>
            <Link href="/cart" className="hover:text-[#D6CFC2] transition w-fit">
              Cart
            </Link>
            <Link href="/login" className="hover:text-[#D6CFC2] transition w-fit">
              Login
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.2em] uppercase text-[#D6CFC2] mb-4">
            Contact Us
          </h3>
          <div className="space-y-2 text-sm text-[#D6CFC2]">
            <p>
              Email:{" "}
              <span className="text-[#F5F2EB]">support@zayra.com</span>
            </p>
            <p>
              Location:{" "}
              <span className="text-[#F5F2EB]">Lahore, Pakistan</span>
            </p>
          </div>
          <p className="text-xs text-[#D6CFC2]/70 mt-6">
            © 2026 ZAYRA. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;