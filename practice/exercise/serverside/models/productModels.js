
import mongoose from "mongoose";

const productSchema=new mongoose.Schema({
  
    name:{type:String,required:true,trim:true},
    description:{type:String,required:true,trim:true},
    inStock:{type:Number,required:true},
    price:{type:Number,required:true},
    image:{type:String,required:true},
    userId:{type:mongoose.Schema.Types.ObjectId, ref:User,required:true}
    
},{timestamps:true})


const Products=mongoose.model("Products",productSchema)

export default Products
