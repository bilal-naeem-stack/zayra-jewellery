"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative w-full h-[420px] md:h-[500px] flex items-center bg-[#0A2424] overflow-hidden">
      {/* Subtle Zoom-Out Background Image */}
      <motion.img
        src="/Heropic.jpeg"
        alt="Zayra Fine Jewellery"
        initial={{ scale: 1.08, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="w-full h-full object-cover absolute inset-0 object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#0A2424]/85 via-[#0A2424]/40 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-xs tracking-[0.25em] text-[#D6CFC2] uppercase mb-3"
        >
          Fine Jewellery
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="font-serif text-4xl md:text-6xl text-[#F5F2EB] leading-tight max-w-xl"
        >
          TIMELESS.
          <br />
          EFFORTLESSLY YOURS.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="text-[#E5E0D5] mt-4 mb-8 max-w-md"
        >
          Elegant pieces for every chapter of your story.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          whileTap={{ scale: 0.96 }}
          className="inline-block"
        >
          <Link
            href="/shop"
            className="inline-block border border-[#F5F2EB] text-[#F5F2EB] px-6 py-3 text-xs tracking-widest uppercase hover:bg-[#F5F2EB] hover:text-[#0A2424] transition"
          >
            Discover The Collection →
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;