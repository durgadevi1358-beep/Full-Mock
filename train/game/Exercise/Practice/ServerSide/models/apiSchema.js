import mongoose from "mongoose"

const ApiSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    title:{type:String,required:true},
    price:{type:Number,required:true}
},{timestamps:true});

const Api=mongoose.model("ApiSchema",ApiSchema);

export default Api






