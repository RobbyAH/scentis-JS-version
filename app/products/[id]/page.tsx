"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
}

export default function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    fetch(`/api/products/${params.id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [params.id]);

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!product)
    return <div className="text-center py-20">Product not found.</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        href="/products"
        className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Shop
      </Link>
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden md:flex">
        <div className="md:w-1/2">
          <div className="h-full bg-gray-200 relative aspect-w-4 aspect-h-5 sm:aspect-w-1 sm:aspect-h-1 lg:aspect-w-1 lg:aspect-h-1">
            <img
              src={
                product.image ||
                "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1000&auto=format&fit=crop"
              }
              alt={product.name}
              className="w-full h-full object-center object-cover"
            />
          </div>
        </div>
        <div className="p-8 md:w-1/2 flex flex-col justify-between">
          <div>
            <h2 className="text-sm text-purple-600 font-bold uppercase tracking-wide">
              {product.category}
            </h2>
            <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
              {product.name}
            </h1>
            <p className="mt-4 text-gray-500 text-lg leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="mt-8 border-t border-gray-200 pt-8">
            <div className="flex items-center justify-between">
              <p className="text-3xl font-bold text-gray-900">
                Rp {product.price.toLocaleString("id-ID")}
              </p>
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${product.stock > 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
              >
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            <button
              onClick={() =>
                addItem({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                })
              }
              disabled={product.stock === 0}
              className="mt-8 w-full bg-purple-600 border border-transparent rounded-xl py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              {product.stock > 0 ? "Add to Cart" : "Sold Out"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
