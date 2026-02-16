import mongoose from "mongoose";

const ProductModel = new mongoose.Schema({
    
product:String,
brand:String,
price:String

})

export  const Product = mongoose.models.products ||  mongoose.model("products", ProductModel);