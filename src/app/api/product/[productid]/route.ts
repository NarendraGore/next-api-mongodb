import { Product } from "@/lib/model/product";
import { connectionSrt } from "@/utils/DB";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function PUT(
  request: Request,
  context: { params: Promise<{ productid: string }> },
) {
  const payload = await request.json();

  const { productid } = await context.params;
  const filter = { _id: productid };
    await mongoose.connect(connectionSrt);
    const data = await Product.findOneAndUpdate(filter,payload);


  console.log(productid);
  console.log(filter);
  console.log("Product ID:", productid);
  console.log(payload);
  return NextResponse.json({ Result: "result",data });
}


export async function GET(request:Request, context:{params:Promise<{productid:string}>}){
   const {productid} = await context.params;
    await mongoose.connect(connectionSrt);
const result = await Product.findById(productid)
   console.log(productid)

return NextResponse.json({result:result, success:true})
}