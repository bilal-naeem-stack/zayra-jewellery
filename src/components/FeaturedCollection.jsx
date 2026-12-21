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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.slice(0, 4).map((item) => (
            <div key={item.id} className="group">
              <div className="overflow-hidden mb-4 bg-[#EAE5D9]">
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <h3 className="font-serif text-lg">{item.name}</h3>
              <p className="text-sm text-[#0A2424]/70 mt-1">${item.price}</p>
              <p className="text-xs text-[#0A2424]/60 mt-2 line-clamp-2">
                {item.description}
              </p>

              <Link
                href={`/product/${item.id}`}
                className="inline-block mt-3 text-xs uppercase tracking-widest border-b border-[#0A2424] pb-0.5 hover:text-[#0A2424]/60 transition"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;