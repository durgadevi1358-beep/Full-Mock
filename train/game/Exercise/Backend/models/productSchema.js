import mongoose from "mongoose";


const productSchema=new mongoose.Schema({

title:{type:String,required:true},
description :{type:String,required:true},
price:{type:Number,required:true},
image:{type:Array,required:true},
category:{type:String,required:true},
bestSeller:{type:Boolean},




},{timestamps:true})


const productModel=mongoose.model("product",productSchema)

export default productModel



