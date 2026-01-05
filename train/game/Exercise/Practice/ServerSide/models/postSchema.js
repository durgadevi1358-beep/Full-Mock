
import mongoose from "mongoose"

const postSchema=new mongoose.Schema({

title:{type:String,required:[true,"Title is required"],trim:true},
description:{type:String,required:[true,"Description is required"],trim:true},
userId:{type:mongoose.Schema.ObjectId, ref:"User",required:true}

},{timestamps:true})



const POST=mongoose.model("posts",postSchema)



export default POST







