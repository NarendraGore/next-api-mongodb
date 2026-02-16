

"use client";

import { useParams } from "next/navigation";
import React from "react";
import { useEffect, useState } from "react";

export default function AddProduct() {
  const { editproduct } = useParams();

  const [product, setProduct] = useState("");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");

  const getProductDetails = async () => {
    const productData = await fetch(
      `http://localhost:3000/api/product/${editproduct}`,
    );
    const data = await productData.json();
    console.log(data);
    if(data.success){
        const result = data.result;
        setProduct(result.product);
        setPrice(result.price);
        setBrand(result.brand);
        

    }
  };

  useEffect(() => {
    getProductDetails();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black p-6">
      {/* Card */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Update Product
        </h1>

        {/* Form */}
        <div className="space-y-4">
          <input
            type="text"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            placeholder="Product Name"
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
          />

          <input
            type="text"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            placeholder="Brand Name"
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
          />

          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Product Price"
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
          />

          <button className="w-full bg-white text-black font-semibold py-3 rounded-lg hover:bg-gray-200 transition disabled:opacity-50">
            Update product
          </button>
        </div>
      </div>
    </div>
  );
}
