"use client";

import Link from "next/link";
import { ArrowRight, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, useRef } from "react";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const collectionsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const menProducts = products.filter((p) => p.category === "MEN");
  const womenProducts = products.filter((p) => p.category === "WOMEN");

  const scrollToCollections = () => {
    collectionsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const ProductSection = ({
    title,
    items,
    link,
  }: {
    title: string;
    items: Product[];
    link: string;
  }) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
      if (scrollContainerRef.current) {
        const { current } = scrollContainerRef;
        const scrollAmount = 300;
        if (direction === "left") {
          current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        } else {
          current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
      }
    };

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-end px-4 sm:px-0">
          <h2 className="text-3xl font-bold text-gray-900 font-serif">
            {title}
          </h2>
          <Link
            href={link}
            className="text-primary-600 font-medium hover:text-primary-800 flex items-center"
          >
            View All <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        <div className="relative group">
          {/* Scroll Buttons */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0 hover:bg-white"
          >
            <ChevronLeft className="h-6 w-6 text-gray-800" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0 hover:bg-white"
          >
            <ChevronRight className="h-6 w-6 text-gray-800" />
          </button>

          {/* Carousel */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto space-x-6 pb-4 scrollbar-hide snap-x snap-mandatory px-4 sm:px-0"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {items.length > 0 ? (
              items.map((product) => (
                <div
                  key={product.id}
                  className="flex-none w-72 snap-start bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
                >
                  <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200">
                    <img
                      src={
                        product.image ||
                        "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1000&auto=format&fit=crop"
                      }
                      alt={product.name}
                      className="h-64 w-full object-cover object-center transform hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-primary-600 font-semibold tracking-wide uppercase">
                      {product.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-gray-900 font-serif truncate">
                      <Link href={`/products/${product.id}`}>
                        <span aria-hidden="true" className="absolute inset-0" />
                        {product.name}
                      </Link>
                    </h3>
                    <div className="mt-2 flex items-center justify-between">
                      <p className="text-lg font-bold text-primary-900">
                        Rp {product.price.toLocaleString("id-ID")}
                      </p>
                      <div className="flex text-yellow-400">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="ml-1 text-xs text-gray-500 font-medium">
                          (5.0)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="w-full text-center py-10 text-gray-500 bg-gray-50 rounded-xl">
                Coming Soon
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-primary-900 text-white overflow-hidden rounded-b-3xl shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-800 via-primary-900 to-black opacity-90"></div>
        {/* Abstract background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-blue-400 rounded-full blur-3xl mix-blend-screen animate-blob"></div>
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-purple-400 rounded-full blur-3xl mix-blend-screen animate-blob animation-delay-2000"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-8">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight font-serif bg-clip-text text-transparent bg-gradient-to-r from-white to-primary-200">
            Timeless Elegance
          </h1>
          <p className="text-xl md:text-2xl text-primary-100 font-light max-w-2xl mx-auto leading-relaxed">
            Discover a collection of fragrances that define your presence.
            Crafted for those who leave a mark.
          </p>
          <button
            onClick={scrollToCollections}
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-primary-900 bg-white rounded-full overflow-hidden transition-all duration-300 hover:bg-primary-50 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.5)]"
          >
            <span className="relative z-10">Shop Now</span>
            <div className="absolute inset-0 h-full w-full scale-0 rounded-full transition-all duration-300 group-hover:scale-100 group-hover:bg-primary-100/30"></div>
          </button>
        </div>
      </section>

      {/* Collections Section */}
      <section
        ref={collectionsRef}
        className="space-y-20 container mx-auto px-4 sm:px-6 lg:px-8"
      >
        <ProductSection
          title="Men's Collection"
          items={menProducts}
          link="/products?category=MEN"
        />
        <ProductSection
          title="Women's Collection"
          items={womenProducts}
          link="/products?category=WOMEN"
        />
      </section>
    </div>
  );
}
