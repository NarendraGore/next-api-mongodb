"use client";

import { useEffect, useState } from "react";

export default function Home() {
  interface Product {
    _id: string;
    product: string;
    brand: string;
    price: string;
  }

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 📦 Fetch Products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("/api/product");

      if (!res.ok) {
        throw new Error(`Failed to fetch products: ${res.status}`);
      }

      const data = await res.json();

      if (Array.isArray(data.result)) {
        setProducts(data.result);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      

      {/* 🦸 Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-800 text-white py-20 px-8 text-center">
        <h2 className="text-4xl font-bold mb-4">Welcome to MyStore</h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Discover the best products with top brands at unbeatable prices. Shop
          smart, live better.
        </p>
      </section>

      {/* ⚠️ Error */}
      {error && (
        <p className="text-red-600 text-center mt-6 font-semibold">{error}</p>
      )}

      {/* ⏳ Loading */}
      {loading && (
        <p className="text-center mt-6 font-semibold">Loading products...</p>
      )}

      {/* 📦 Product Section */}
      <section className="p-8 flex-1">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <div
              key={p._id || i}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-5"
            >
              <div className="h-40 bg-gray-200 rounded mb-4 flex items-center justify-center text-gray-500">
                Image
              </div>

              <h3 className="text-lg font-bold">{p.product}</h3>
              <p className="text-gray-600">Brand: {p.brand}</p>
              <p className="text-green-600 font-semibold mt-2">₹ {p.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🔻 Footer */}
      <footer className="bg-black text-white text-center py-4 mt-10">
        <p>© 2026 MyStore. All rights reserved.</p>
      </footer>
    </div>
  );
}
