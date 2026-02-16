"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Product {
  _id: string;
  product: string;
  brand: string;
  price: number;
}

export default function ProductListPage() {
  const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

  // 📦 Fetch Products

  const fetchProducts = async ()=>{
    const products = await fetch ("http://localhost:3000/api/product")
    const result  = await products.json();
    console.log(result.result)
    setProducts(result.result)
  }
useEffect(()=>{
    fetchProducts()
},[])
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* 🔝 Page Title */}
      <h1 className="text-3xl font-bold text-center mb-10">
        📦 Product List
      </h1>

   
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div
            key={p._id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-5"
          >
            {/* Image Placeholder */}
            <div className="h-40 bg-gray-200 rounded mb-4 flex items-center justify-center text-gray-500">
              Product Image
            </div>

            {/* Product Info */}
            <h2 className="text-lg font-bold">{p.product}</h2>

            <p className="text-gray-600 mt-1">
              Brand: <span className="font-medium">{p.brand}</span>
            </p>

            <p className="text-green-600 font-semibold mt-2 text-lg">
              ₹ {p.price}
            </p>

            {/* Buttons */}
           <div className="flex gap-3 mt-4">

  {/* ✏️ Edit */}
  <Link
    href={`/productlist/${p._id}`}
    className="flex-1"
  >
    <button className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition">
      Edit
    </button>
  </Link>

  {/* 🗑️ Delete */}
  <button className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition">
    Delete
  </button>

</div>

          </div>
        ))}
      </div>
    </div>
  );
}