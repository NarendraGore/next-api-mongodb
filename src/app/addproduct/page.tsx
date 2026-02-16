// "use client"

// import  { useState } from 'react'

// function AddProduct() {

//    const[product, setProduct] =useState("");
//    const[brand, setBrand] =useState("");
//    const[price, setPrice] =useState("");

// const adduser = async ()=>{
//     // console.log(product,brand,price);

//     const result = await fetch("http://localhost:3000/api/product",{
//       method:"POST",
//       body:JSON.stringify({
//         product:product,
//         brand:brand,
//         price:price,
//         }
//       )
//     });
//       const res = await result.json();
//       if(res.success){
//         alert("Product addedd successfully!")
//       }
// }

//   return (
//     <div>
//      <h1>Add Product</h1><br/>
//      <input type='text' className='border bg-amber-300 rounded-b-md' onChange={(e)=>setProduct(e.target.value)} placeholder='Enter Product Name'/> <br/>
//      <input type='text' className='border bg-amber-300 rounded-b-md' onChange={(e)=>setBrand(e.target.value)} placeholder='Enter Brand Name'/><br/>
//      <input type='text' className='border bg-amber-300 rounded-b-md' onChange={(e)=>setPrice(e.target.value)} placeholder='Enter Price of Product'/><br/>
//      <button type='button' className='border cursor-pointer bg-blue-400 rounded-b-md' onClick={adduser}>Add Data</button>

//     </div>
//   )
// }

// export default AddProduct

"use client";

import { useState } from "react";

export default function AddProduct() {
  const [product, setProduct] = useState("");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const addProduct = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await fetch("http://localhost:3000/api/product", {
        method: "POST",
        body: JSON.stringify({
          product: product,
          brand: brand,
          price: Number(price),
        }),
      });

      if (!res.ok) {  
        throw new Error("Failed to add product");
      }

      await res.json();

      setMessage("Product added successfully");
      setProduct("");
      setBrand("");
      setPrice("");
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black p-6">
      {/* Card */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          ➕ Add Product
        </h1>

        {/* Message */}
        {message && (
          <p className="text-center text-sm text-white mb-4">{message}</p>
        )}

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

          <button
            onClick={addProduct}
            disabled={loading}
            className="w-full bg-white text-black font-semibold py-3 rounded-lg hover:bg-gray-200 transition disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add Product"}
          </button>
        </div>
      </div>
    </div>
  );
}
