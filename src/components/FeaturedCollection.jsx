import Link from "next/link";
import products from "@/app/data/product.json";

const FeaturedCollection = () => {
  return (
    <section className="bg-[#F5F2EB] text-[#0A2424] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs tracking-[0.25em] text-[#0A2424]/70 uppercase text-center mb-2">
          Curated For You
        </p>
        <h2 className="font-serif text-3xl md:text-4xl text-center mb-12 tracking-wider">
          FEATURED COLLECTION
        </h2>
<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
  {products.slice(0, 15).map((item) => (
    <Link
      key={item.id}
      href={`/product/${item.id}`}
      className="group flex flex-col"
    >
      <div className="overflow-hidden mb-3 bg-[#EAE5D9]">
        <img
          src={item.images[0]}
          alt={item.name}
          className="w-full h-44 sm:h-52 object-cover group-hover:scale-105 transition duration-500"
        />
      </div>
      <p className="text-[10px] uppercase tracking-widest text-[#0A2424]/60">
        {item.category} / {item.type}
      </p>
      <h3 className="font-serif text-sm sm:text-base mt-0.5 truncate group-hover:underline">
        {item.name}
      </h3>
      <p className="text-xs sm:text-sm text-[#0A2424]/80 mt-0.5">
        ${item.price}
      </p>
    </Link>
  ))}
</div>
      </div>
    </section>
  );
};

export default FeaturedCollection;