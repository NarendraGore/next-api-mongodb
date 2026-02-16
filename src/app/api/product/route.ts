import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectionSrt } from "@/utils/DB";
import { Product } from "@/lib/model/product";


export async function GET() {
    try{
    await mongoose.connect(connectionSrt)

    const data = await Product.find()

    return NextResponse.json({
        success:true,
        result :data,
    });

    } catch(error){
        console.error("Get API error",error);
        return NextResponse.json({
            success:false,
            result:"error"  
        })

    }
        

    // return NextResponse.json({result:data})
    
}

export async function POST(request:Request) {

    const payload = await request.json();
    await mongoose.connect(connectionSrt);
    const product =  new Product(payload);
    const data = await product.save()

    return(NextResponse.json({result:data, success:true}))
    
}







//    await mongoose.connect(connectionSrt)
//     const data = await Product.find()
//     return NextResponse.json({result:data})
    