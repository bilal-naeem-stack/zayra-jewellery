import Image from "next/image";
import Hero from "@/components/Hero";
import FeaturedCollection from "@/components/FeaturedCollection";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCollection />
      <Footer />
    </>
  );
}
