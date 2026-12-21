import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative w-full h-[420px] md:h-[500px] flex items-center bg-[#0A2424] overflow-hidden">
      <img
        src="/Heropic.jpeg"
        alt="Zayra Fine Jewellery"
        className="w-full h-full object-cover absolute inset-0 object-center"/>

      <div className="absolute inset-0 bg-gradient-to-r from-[#0A2424]/85 via-[#0A2424]/40 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <p className="text-xs tracking-[0.25em] text-[#D6CFC2] uppercase mb-3">
          Fine Jewellery
        </p>
        <h1 className="font-serif text-4xl md:text-6xl text-[#F5F2EB] leading-tight max-w-xl">
          TIMELESS.
          <br />
          EFFORTLESSLY YOURS.
        </h1>
        <p className="text-[#E5E0D5] mt-4 mb-8 max-w-md">
          Elegant pieces for every chapter of your story.
        </p>
        <Link
          href="/shop"
          className="inline-block border border-[#F5F2EB] text-[#F5F2EB] px-6 py-3 text-xs tracking-widest uppercase hover:bg-[#F5F2EB] hover:text-[#0A2424] transition"
        >
          Discover The Collection →
        </Link>
      </div>
    </section>
  );
};

export default Hero;