import mongoose  from "mongoose";


const product=new mongoose.Schema({
    title:{type:String,required:true},
     content:{type:String,required:true}
},{timpstapms:true})


const productSchema=mongoose.model("products",product)

export default productSchema
