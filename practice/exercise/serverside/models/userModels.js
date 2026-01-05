
import mongoose from "mongoose";


const userSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true,trim:true},
    password:{type:String,required:true,select:false,trim:true},
    verified:{type:Boolean,default:false},
    verificationCode:{type:String,select:false},
    verificationCodeValidation:{type:Number,select:false},
    forgotPasswordCode:{type:String,select:false},
    forgotPasswordCodeValidation:{type:Number,select:false},

},{timestamps:true})



const USER=mongoose.model("User",userSchema)

export default USER



